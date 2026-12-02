/**
 * Public
 *   GET  /api/reviews                 -> { reviews: { [slug]: Review[] } }   published only
 *   POST /api/reviews                 -> 202 { ok, pending: true }           body: {slug,name,rating,text}
 *   POST /api/reviews  {action:'report', slug, id}  -> { ok }
 *
 * Moderator (Authorization: Bearer $REVIEWS_ADMIN_TOKEN)
 *   GET  /api/reviews?queue=1         -> { pending: Pending[], published: { [slug]: Review[] } }
 *   POST /api/reviews  {action:'approve'|'reject', id}
 *   POST /api/reviews  {action:'remove', slug, id}
 *
 * Nothing a visitor writes is shown to anyone until a person has read it.
 * The audience is people with swallowing difficulties and the people who
 * cook for them; a review that says "this was fine for my mother at Level 4"
 * is, to its reader, safety information. So every review waits in a queue,
 * and the moderation page (moderate.html) is where it is approved or not.
 *
 * Once published, a review can still be taken down by readers: enough
 * separate reports send it back to the queue without waiting for anyone.
 *
 * Backed by Vercel KV / Upstash Redis over its REST API, with plain fetch,
 * so the function has no dependencies to install.
 *   reviews:<slug>       list of published reviews (JSON), newest first
 *   reviews:index        set of slugs that have published reviews
 *   reviews:pending      hash  id -> pending review (JSON)
 *   reviews:reports:<id> count of reports against one published review
 */

import { createHash, timingSafeEqual, randomBytes } from 'node:crypto';

// Written by prerender.py from the recipes in index.html. Only these can be
// reviewed: without the check, anyone could post under an invented recipe
// name, and every such name was then read back on every page load.
import SLUGS from './_slugs.js';

// Vercel KV supplies KV_REST_API_*; the Marketplace Upstash Redis integration
// supplies UPSTASH_REDIS_REST_*. Accept either so it works whichever you attach.
const KV_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
// Set in Vercel → Settings → Environment Variables. Under 24 characters is
// treated as unset: a short password on a public endpoint is a guessable one.
const ADMIN_TOKEN = process.env.REVIEWS_ADMIN_TOKEN || '';

const KNOWN = new Set(SLUGS);
const MAX_NAME = 60;
const MAX_TEXT = 1000;
const MAX_PER_RECIPE = 200;        // newest kept; a list cannot grow without limit
const MAX_PENDING = 500;           // a flood fills the queue, then is refused
const RATE_LIMIT = 5;              // posts per window, per IP
const REPORT_LIMIT = 10;           // reports per window, per IP
const ADMIN_FAIL_LIMIT = 10;       // wrong passwords per window, per IP
const RATE_WINDOW_SECONDS = 600;
const REPORTS_TO_HIDE = 3;         // separate reporters needed to pull a review

// Links are what spam is for, so a review that carries one is refused.
const LINK_RE = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|cn|info|biz|xyz|top|io|co)\b)/i;

/* Not grounds for refusal — only for a closer read. A review that talks
   about choking or hospital may be the most important one on the page, or
   it may be advice nobody should follow; a person decides which. */
const FLAGS = {
  safety: /chok|cough|aspirat|pneumonia|hospital|ambulance|\b911\b|\b999\b|went down the wrong|étouff|tousse|toux|hôpital|噎|呛|咳|窒息|吸入|肺炎|医院/i,
  advice: /\b(you should|you can safely|safe for (all|any|every)|doctor said|my (slp|speech therapist|doctor) said|instead of thicken|no need to thicken)\b/i,
  abuse: /\b(fuck|shit|cunt|bitch|bastard|nigg|fag|retard|kill yourself|kys)\w*/i,
  shouting: /^[^a-z]*[A-Z][^a-z]{24,}$/
};

async function kvPost(path, body) {
  const res = await fetch(KV_URL + path, {
    method: 'POST',
    headers: { Authorization: `Bearer ${KV_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`KV ${path || '/'} failed: ${res.status}`);
  return res.json();
}

async function kv(command) {
  return (await kvPost('', command)).result;
}

/* Several commands in one round trip. */
async function kvPipeline(commands) {
  if (!commands.length) return [];
  const rows = await kvPost('/pipeline', commands);
  return rows.map(row => {
    if (row && row.error) throw new Error(`KV pipeline: ${row.error}`);
    return row ? row.result : null;
  });
}

function clientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  return (Array.isArray(fwd) ? fwd[0] : (fwd || '')).split(',')[0].trim() || 'unknown';
}

/* Addresses are only ever stored hashed, and only inside a key that expires. */
function ipKey(prefix, req) {
  return `reviews:${prefix}:${createHash('sha256').update(clientIp(req)).digest('hex').slice(0, 32)}`;
}

/* Counter and expiry in one request: set separately, a failure between the
   two left a counter that never expired and locked that address out. */
async function overLimit(key, limit) {
  const [, count] = await kvPipeline([
    ['SET', key, '0', 'EX', String(RATE_WINDOW_SECONDS), 'NX'],
    ['INCR', key]
  ]);
  return count > limit;
}

function parseRows(rows) {
  const out = [];
  for (const row of rows || []) {
    try { out.push(JSON.parse(row)); } catch { /* skip a corrupt row */ }
  }
  return out;
}

// Reviews published before ids existed are identified by their timestamp.
const idOf = review => review.id || review.date;

/* Only these fields ever leave the server. Flags, reports and anything else
   stored alongside a review stay private. */
function publicReview(r) {
  return { id: idOf(r), name: r.name, text: r.text, rating: r.rating, date: r.date };
}

async function readPublished() {
  const indexed = (await kv(['SMEMBERS', 'reviews:index'])) || [];
  const slugs = indexed.filter(slug => KNOWN.has(slug));
  const lists = await kvPipeline(
    slugs.map(slug => ['LRANGE', `reviews:${slug}`, '0', String(MAX_PER_RECIPE - 1)]));
  const reviews = {};
  slugs.forEach((slug, i) => {
    const parsed = parseRows(lists[i]).map(publicReview);
    if (parsed.length) reviews[slug] = parsed;
  });
  return reviews;
}

/* Find one published review's stored row, so it can be removed exactly. */
async function findPublished(slug, id) {
  const rows = (await kv(['LRANGE', `reviews:${slug}`, '0', '-1'])) || [];
  for (const row of rows) {
    try { if (idOf(JSON.parse(row)) === id) return row; } catch { /* corrupt */ }
  }
  return null;
}

function isAdmin(req) {
  if (ADMIN_TOKEN.length < 24) return false;
  const header = String(req.headers.authorization || '');
  const given = Buffer.from(header.startsWith('Bearer ') ? header.slice(7) : '');
  const want = Buffer.from(ADMIN_TOKEN);
  return given.length === want.length && timingSafeEqual(given, want);
}

function readBody(req) {
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return req.body || {};
}

async function handleSubmit(req, res, body) {
  const slug = String(body.slug || '').trim();
  const name = String(body.name || '').trim();
  const text = String(body.text || '').trim();
  const rating = Number(body.rating);

  // A field no person can see. Whatever fills it in is not a person; it is
  // told the review went through, so it has no reason to try another way.
  if (String(body.website || '').trim()) {
    return res.status(202).json({ ok: true, pending: true });
  }

  if (!KNOWN.has(slug)) return res.status(400).json({ error: 'Unknown recipe.' });
  if (!name || name.length > MAX_NAME) return res.status(400).json({ error: 'Please give a name under 60 characters.' });
  if (!text || text.length > MAX_TEXT) return res.status(400).json({ error: 'Please keep the review under 1000 characters.' });
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) return res.status(400).json({ error: 'Rating must be between 1 and 5.' });
  if (LINK_RE.test(name) || LINK_RE.test(text)) {
    return res.status(400).json({ error: 'Reviews cannot contain links or web addresses.' });
  }

  if (await overLimit(ipKey('rate', req), RATE_LIMIT)) {
    return res.status(429).json({ error: 'That is a lot of reviews at once. Please try again a little later.' });
  }
  if (((await kv(['HLEN', 'reviews:pending'])) || 0) >= MAX_PENDING) {
    return res.status(503).json({ error: 'Reviews are paused for a little while. Please try again later.' });
  }

  const flags = Object.keys(FLAGS).filter(k => FLAGS[k].test(name + '\n' + text));
  const review = {
    id: Date.now().toString(36) + randomBytes(4).toString('hex'),
    slug, name, text, rating,
    date: new Date().toISOString(),
    flags
  };
  await kv(['HSET', 'reviews:pending', review.id, JSON.stringify(review)]);
  return res.status(202).json({ ok: true, pending: true });
}

async function handleReport(req, res, body) {
  const slug = String(body.slug || '');
  const id = String(body.id || '');
  if (!KNOWN.has(slug) || !id || id.length > 64) return res.status(400).json({ error: 'Unknown review.' });

  // Whatever happens next, the reporter is thanked the same way: telling them
  // how close a review is to coming down would only show how to finish the job.
  if (await overLimit(ipKey('report-rate', req), REPORT_LIMIT)) return res.status(200).json({ ok: true });

  // One vote per address per review, counted only once.
  const voter = ipKey(`reported:${id}`, req);
  const first = await kv(['SET', voter, '1', 'EX', String(60 * 60 * 24 * 30), 'NX']);
  if (first !== 'OK') return res.status(200).json({ ok: true });

  const [reports] = await kvPipeline([
    ['INCR', `reviews:reports:${id}`],
    ['EXPIRE', `reviews:reports:${id}`, String(60 * 60 * 24 * 90)]
  ]);

  if (reports >= REPORTS_TO_HIDE) {
    const row = await findPublished(slug, id);
    if (row) {
      const review = JSON.parse(row);
      review.id = idOf(review);
      review.slug = slug;
      review.flags = Array.from(new Set([...(review.flags || []), 'reported']));
      review.reports = reports;
      await kvPipeline([
        ['LREM', `reviews:${slug}`, '1', row],
        ['HSET', 'reviews:pending', review.id, JSON.stringify(review)]
      ]);
    }
  }
  return res.status(200).json({ ok: true });
}

async function handleModeration(req, res, body) {
  const action = body.action;
  const id = String(body.id || '');

  if (action === 'approve' || action === 'reject') {
    const row = await kv(['HGET', 'reviews:pending', id]);
    if (!row) return res.status(404).json({ error: 'That review is no longer in the queue.' });
    if (action === 'reject') {
      await kvPipeline([['HDEL', 'reviews:pending', id], ['DEL', `reviews:reports:${id}`]]);
      return res.status(200).json({ ok: true });
    }
    const review = JSON.parse(row);
    if (!KNOWN.has(review.slug)) return res.status(400).json({ error: 'That recipe no longer exists.' });
    const stored = { id: review.id, name: review.name, text: review.text, rating: review.rating, date: review.date };
    await kvPipeline([
      ['LPUSH', `reviews:${review.slug}`, JSON.stringify(stored)],
      ['LTRIM', `reviews:${review.slug}`, '0', String(MAX_PER_RECIPE - 1)],
      ['SADD', 'reviews:index', review.slug],
      ['HDEL', 'reviews:pending', id],
      ['DEL', `reviews:reports:${id}`]
    ]);
    return res.status(200).json({ ok: true });
  }

  if (action === 'remove') {
    const slug = String(body.slug || '');
    if (!KNOWN.has(slug)) return res.status(400).json({ error: 'Unknown recipe.' });
    const row = await findPublished(slug, id);
    if (!row) return res.status(404).json({ error: 'That review is not published.' });
    await kv(['LREM', `reviews:${slug}`, '1', row]);
    return res.status(200).json({ ok: true });
  }

  return res.status(400).json({ error: 'Unknown action.' });
}

export default async function handler(req, res) {
  res.setHeader('X-Robots-Tag', 'noindex');
  if (!KV_URL || !KV_TOKEN) {
    return res.status(503).json({
      error: 'Review storage is not configured.',
      hint: 'Attach a KV / Upstash Redis store in Vercel, then redeploy. Expected KV_REST_API_URL + KV_REST_API_TOKEN, or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN.'
    });
  }

  try {
    const wantsAdmin = 'authorization' in req.headers;
    if (wantsAdmin) {
      if (await overLimit(ipKey('admin-fail', req), ADMIN_FAIL_LIMIT) && !isAdmin(req)) {
        return res.status(429).json({ error: 'Too many attempts. Wait ten minutes.' });
      }
      if (!isAdmin(req)) {
        return res.status(ADMIN_TOKEN.length < 24 ? 503 : 401).json({
          error: ADMIN_TOKEN.length < 24
            ? 'Moderation is not set up: add REVIEWS_ADMIN_TOKEN (24+ characters) in Vercel and redeploy.'
            : 'Wrong password.'
        });
      }
      // A correct password does not use up the attempts allowance.
      await kv(['DEL', ipKey('admin-fail', req)]);
      res.setHeader('Cache-Control', 'no-store');

      if (req.method === 'GET') {
        const all = (await kv(['HGETALL', 'reviews:pending'])) || [];
        const pending = [];
        for (let i = 1; i < all.length; i += 2) {
          try { pending.push(JSON.parse(all[i])); } catch { /* corrupt */ }
        }
        pending.sort((a, b) => String(a.date).localeCompare(String(b.date)));
        return res.status(200).json({ pending, published: await readPublished() });
      }
      if (req.method === 'POST') return handleModeration(req, res, readBody(req));
    }

    if (req.method === 'GET') {
      res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=120');
      return res.status(200).json({ reviews: await readPublished() });
    }

    if (req.method === 'POST') {
      const body = readBody(req);
      if (body.action === 'report') return handleReport(req, res, body);
      if (body.action) return res.status(401).json({ error: 'Not allowed.' });
      return handleSubmit(req, res, body);
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  } catch (err) {
    console.error('reviews api:', err);
    return res.status(500).json({ error: 'Could not reach review storage.' });
  }
}
