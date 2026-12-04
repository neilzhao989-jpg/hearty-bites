/* Amazing Recipes — French and Simplified Chinese.
   English lives in index.html; this file supplies the replacements, the same
   way Auric Aura does it. Anything missing here falls back to English rather
   than rendering blank, which matters on a site where a missing line could be
   the one saying a dish is unsafe at a given level.

   Three shapes live in here:
     ui      — the chrome: nav, headings, buttons, labels.
     levels  — IDDSI level names and descriptions. Safety-critical.
     recipes — per slug, the translatable fields of a recipe.
     units   — measurement words, so batch scaling keeps working. See the note
               on AR_UNITS at the bottom.                                    */

window.AR_I18N = {

  /* ------------------------------------------------------------------ fr */
  fr: {
    ui: {
      'skip': 'Aller au contenu principal',
      'tagline': 'Chaque recette classée selon un niveau de texture IDDSI',
      'brand': 'Amazing Recipes',
      'brand.sub': 'Des recettes réconfortantes, faciles à manger',
      'nav.recipes': 'Recettes',
      'nav.guide': 'Guide des textures',
      'nav.reviews': 'Avis',
      'nav.about': 'À propos',
      'about.eyebrow': 'À propos',
      'about.h1': 'Pourquoi j’ai créé ce site',
      'about.alt': 'Neil, qui a créé ce site.',
      'about.p1': 'Je m’appelle Neil, et je suis élève de 10e année en Ontario, au Canada — promotion 2029.',
      'about.p2': 'Il y a une différence que l’on remarque à table lorsque quelqu’un ne peut pas manger la même chose que les autres. On lui sert peut-être quelque chose de mou ou de facile à avaler, cette personne termine rapidement, puis elle reste assise pendant que les autres continuent de manger. Ce n’est pas qu’elle n’a pas faim : elle n’a pas beaucoup d’options qu’elle puisse avaler sans risque, et souvent, les gens autour d’elle ne savent pas trop quoi lui proposer.',
      'about.p3': 'Ma grand-mère préparait un repas magnifique pour tout le monde chaque fois que je lui rendais visite ; tout le monde mangeait bien, passait un bon moment et complimentait les plats ensuite. Et pourtant, c’était elle qui s’asseyait seule devant un repas tout simple, chaque fois, après avoir passé des heures à cuisiner pour les autres. Elle ne pouvait pas profiter des plats qu’elle avait mis des heures à préparer, simplement à cause de la dysphagie orale.',
      'about.p4': 'Je n’arrête pas de penser à quel point c’est étrange. Manger devrait être l’un des moments simples et agréables de la journée, mais pour beaucoup de gens, cela devient discrètement une source d’inquiétude.',
      'about.p5': 'C’est pour cela que j’ai créé ce site. Chaque recette indique le niveau de texture auquel elle convient, pour que vous sachiez ce qui fonctionne avant même de commencer à cuisiner. Mais je voulais aussi que ces recettes soient plus que des plats conformes à une exigence. Ce devrait être des repas que l’on a vraiment envie de manger. Un congee qui a encore le goût du congee. Une bisque que l’on attend avec plaisir.',
      'about.p6': 'Si vous vivez avec une dysphagie orale, ou si vous cuisinez pour quelqu’un qui en souffre, j’espère que vous trouverez ici quelque chose que vous aurez vraiment plaisir à préparer et à manger.',
      'nav.open': 'Ouvrir le menu',
      'nav.close': 'Fermer le menu',
      'home.h1': 'Amazing Recipes — chaque recette classée selon un niveau de texture IDDSI',
      'home.lede': 'Une cuisine tendre, facile à mâcher et à avaler. Chaque recette indique le niveau de texture IDDSI auquel elle convient.',
      'hero.eyebrow': 'Niveaux IDDSI 2 à 7',
      'hero.title': 'Chaque recette classée pour sa texture',
      'hero.lede': 'Des boissons épaissies au facile à mâcher — vous savez toujours à quel point un plat est tendre avant de le cuisiner.',
      'back': 'Retour à toutes les recettes',
      'fact.time': 'Durée',
      'fact.serves': 'Portions',
      'fact.effort': 'Difficulté',
      'texture.label': 'Niveau de texture',
      'texture.all': 'Voir tous les niveaux de texture',
      'sec.ingredients': 'Ingrédients',
      'sec.instructions': 'Préparation',
      'sec.tips': 'Conseils de service',
      'sec.tips.head': 'Conseils importants',
      'sec.nutrition': 'Valeurs nutritionnelles',
      'sec.dietary': 'Notes diététiques',
      'sec.reviews': 'Avis',
      'batch.label': 'Quantité',
      'batch.aria': 'fois la recette',
      'nut.calories': 'Calories',
      'nut.protein': 'Protéines',
      'nut.fat': 'Lipides',
      'nut.carbs': 'Glucides',
      'nut.sodium': 'Sodium',
      'nut.cholesterol': 'Cholestérol',
      'mixed.warn': 'Les solides et le liquide se séparent dans ce plat.',
      'mixed.note': 'Tel quel, ce n’est pas sûr aux niveaux 4 à 6. Le niveau indiqué ici suppose que vous suiviez la consigne suivante.',
      'guide.h1': 'Comprendre les niveaux de texture IDDSI',
      'guide.lede': 'Le cadre IDDSI classe les aliments et les boissons du niveau 0 au niveau 7. Voici les niveaux utilisés sur ce site.',
      'reviews.h1': 'Avis',
      'reviews.lede': 'Les retours de personnes ayant cuisiné ces recettes classées par texture. Ouvrez une recette et descendez en bas de page pour en laisser un.',
      'review.name': 'Votre nom',
      'review.text': 'Votre avis',
      'review.rating': 'Note',
      'review.post': 'Publier l’avis',
      'review.empty': 'Aucun avis pour l’instant. Ouvrez une recette et descendez en bas de page pour écrire le premier.',
      'review.public': 'Les avis sont publics : toute personne visitant ce site les verra.',
      'review.count': 'avis',
      'review.count.n': '{n} avis',
      'review.count.one': '{n} avis',
      'review.none': 'Aucun avis pour cette recette pour l’instant. Si vous l’avez cuisinée, vos remarques aideront la prochaine personne.',
      'review.placeholder': 'Comment est-ce sorti ? Quelque chose à signaler sur la texture ?',
      'review.local': 'Les avis partagés sont indisponibles pour le moment ; celui-ci n’a été enregistré que dans ce navigateur.',
      'review.loading': 'Chargement…',
      'review.needboth': 'Merci d’indiquer votre nom et quelques mots sur la recette.',
      'review.stars': '{n} étoiles',
      'nut.sodium.flag': 'À propos du sodium :',
      'review.loadingList': 'Chargement des avis…',
      'time.freezing': '(congélation)',
      'hero.count': 'recettes réparties sur {n} niveaux de texture. Choisissez un niveau pour affiner.',
      'ladder.title': 'De quel niveau de texture avez-vous besoin ?',
      'ladder.all': 'Tous les niveaux',
      'card.mixed': 'À mixer ou à épaissir',
      'card.level': 'Niveau {n} &middot; {name}',
      'home.whatlevels': 'Que signifient les niveaux de texture ?',
      'guide.disclaimer': 'Les niveaux de texture indiqués ici sont un point de départ, non une évaluation clinique. Un orthophoniste ou un diététicien doit confirmer le niveau qui convient à la personne pour qui vous cuisinez.',
      'reviews.eyebrow': 'De celles et ceux qui les ont cuisinées',
      'reviews.intro': 'Les remarques laissées par les personnes ayant cuisiné ces recettes — comment le plat est sorti, et comment il s’est comporté au niveau de texture indiqué.',
      'guide.intro': 'Chaque recette de ce site est classée selon le cadre IDDSI — l’échelle commune utilisée par les cliniciens pour décrire le degré de tendreté requis. Servez-vous-en pour faire correspondre une recette à la texture dont vous ou l’un de vos proches avez besoin.',
      'foot.browse': 'Parcourir',
      'foot.all': 'Toutes les recettes',
      'foot.levels': 'Recettes par niveau',
      'foot.blurb': 'Une cuisine réconfortante et facile à manger. Chaque plat repose sur des textures tendres et des saveurs douces, et porte une note de texture afin que vous sachiez toujours ce que vous obtenez.',
      'foot.rights': 'Tous droits réservés.',
      'serves': 'portions',
      'lang.label': 'Langue',
      'foot.levels.item': 'Niveau {n} &mdash; {name}',
      'filter.level': '{n} recettes au niveau {level}, {name}',
      'filter.all': 'Affichage des {n} recettes',
      'filter.search': '{n} recettes correspondent à « {q} »',
      'filter.count': '{n} recettes affichées',
      'slides.pause': 'Mettre le diaporama en pause',
      'slides.play': 'Lancer le diaporama',
      "nav.learn": "Dysphagie",
      "learn.eyebrow": "L’essentiel",
      "learn.h1": "Ce qu’est la dysphagie, et ce que signifient les niveaux IDDSI",
      "learn.lede": "Une courte introduction en langage courant. Chaque fait de cette page provient de l’IDDSI, l’organisme qui publie la norme ; les sources figurent en bas de page.",
      "learn.d.h": "Qu’est-ce que la dysphagie ?",
      "learn.d.p1": "La dysphagie est le terme médical qui désigne la difficulté à avaler. L’IDDSI la décrit comme une difficulté à manger et à boire.",
      "learn.d.p2": "Elle est bien plus répandue qu’on ne le pense. L’IDDSI estime à plus de 590 millions le nombre de personnes vivant avec une dysphagie dans le monde.",
      "learn.d.p3": "Pour une personne dysphagique, la texture des aliments et l’épaisseur des boissons sont une question de sécurité. L’IDDSI avertit que des erreurs dans le choix de la texture ou de l’épaisseur ont été associées à des étouffements et à des décès.",
      "learn.i.h": "Qu’est-ce que l’IDDSI ?",
      "learn.i.p1": "IDDSI signifie International Dysphagia Diet Standardisation Initiative. C’est un organisme de normalisation à but non lucratif. Sa norme, le cadre IDDSI, décrit les aliments et les boissons du point de vue d’une personne qui a du mal à avaler, afin que tout le monde emploie les mêmes noms pour les mêmes textures. Le cadre et ses documents sont en accès libre.",
      "learn.i.p2": "La norme décrit les aliments et les boissons. Elle ne décrit pas les personnes : elle ne peut donc pas indiquer le niveau dont quelqu’un a besoin. L’IDDSI recommande de s’adresser à un professionnel de santé formé à l’IDDSI et à la dysphagie pour le déterminer.",
      "learn.l.h": "Comment les niveaux sont organisés",
      "learn.l.p1": "Le cadre est un continuum de huit niveaux, numérotés de 0 à 7. Les boissons se mesurent du niveau 0 au niveau 4, et les aliments du niveau 3 au niveau 7. Chaque niveau a un numéro, un nom et une couleur.",
      "learn.l.drinks": "Boissons",
      "learn.l.foods": "Aliments",
      "learn.l.d0": "Liquide",
      "learn.l.d1": "Très légèrement épais",
      "learn.l.d2": "Légèrement épais",
      "learn.l.d3": "Modérément épais",
      "learn.l.d4": "Très épais",
      "learn.l.f3": "Purée fluide",
      "learn.l.f4": "Purée lisse",
      "learn.l.f5": "Haché lubrifié",
      "learn.l.f6": "Petits morceaux tendres",
      "learn.l.f7": "Facile à mastiquer, et Normal",
      "learn.l.p2": "Les niveaux 3 et 4 figurent des deux côtés : le diagramme associe « purée fluide » à « modérément épais », et « purée lisse » à « très épais ». Le cadre comprend aussi une catégorie appelée textures changeantes.",
      "learn.l.site": "Les recettes de ce site sont classées du niveau 2 au niveau 7.",
      "learn.l.link": "Voir le diagramme officiel et les recettes de chaque niveau",
      "learn.t.h": "Comment on vérifie un niveau",
      "learn.t.p1": "L’IDDSI publie des méthodes de test pour que l’on puisse vérifier un aliment ou une boisson plutôt que de deviner. Les tests se font dans les conditions de service, en particulier à la même température.",
      "learn.t.p2": "Les boissons se vérifient avec le test d’écoulement IDDSI, qui mesure la vitesse à laquelle un liquide s’écoule d’une seringue de 10 ml.",
      "learn.t.p3": "Les aliments se vérifient avec des fourchettes et des cuillères ordinaires. Les méthodes comprennent le test d’égouttement à la fourchette, le test d’inclinaison de la cuillère, le test de pression à la fourchette ou à la cuillère, le test des baguettes et le test du doigt.",
      "learn.s.h": "Sources",
      "learn.s.note": "Toutes les sources sont des pages du site officiel de l’IDDSI (en anglais), consultées en novembre 2026.",
      "learn.s.1": "IDDSI : présentation, « What is IDDSI? »",
      "learn.s.2": "IDDSI : page d’accueil",
      "learn.s.3": "IDDSI : le cadre IDDSI (la norme)",
      "learn.s.4": "IDDSI : méthodes de test",
      "learn.s.5": "IDDSI : documents du cadre, dont les descriptions détaillées en français",
      'course.title': 'Quel type de plat ?',
      'course.all': 'Tous les plats',
      'course.main': 'Plats principaux',
      'course.soup': 'Soupes',
      'course.light': 'Petit-déjeuner et repas légers',
      'course.dessert': 'Desserts',
      'course.drink': 'Boissons',
      'guide.diagram.alt': 'Le diagramme de l’IDDSI. Les aliments vont du niveau 7, normal et facile à mastiquer, au niveau 3, purée fluide. Les boissons vont du niveau 4, très épais, au niveau 0, liquide.',
      'guide.diagram.cap': 'Le diagramme officiel de l’IDDSI (version anglaise), reproduit sans modification.',
      'search.label': 'Rechercher des recettes',
      'search.placeholder': 'Chercher un plat ou un ingrédient',
      'grid.empty.title': 'Aucune recette ne correspond.',
      'grid.empty.body': 'Essayez un autre niveau ou un autre mot, ou',
      'grid.empty.reset': 'affichez les {n} recettes',
      'card.aria': 'Voir la recette : {title}',
      'guide.empty': 'Aucune recette à ce niveau pour l’instant.',
      'guide.official': 'Les résumés ci-dessus sont rédigés par ce site, en langage courant. Les descripteurs officiels et les méthodes de test sont publiés par l’IDDSI :',
      'foot.independent': 'Ce site est indépendant. Il n’est ni affilié à l’IDDSI ni approuvé par elle.',
      'photo.differs': 'La photo ne montre pas exactement la version classée ici. Lisez les conseils de service avant de cuisiner.',
      'src.adapted': 'Recette adaptée de {source}.',
      'src.photo': 'Photo : {author} sur {site}.',
      'print': 'Imprimer la recette',
      'print.short': 'Imprimer',
      'review.stars.one': '{n} étoile',
      'review.moderated': 'Les avis sont lus avant d’apparaître sur le site ; ensuite, toute personne qui le consulte peut les voir.',
      'review.guide': 'Racontez aux autres comment la recette s’est passée. Les avis ne sont pas des conseils médicaux : pour toute question sur la déglutition, adressez-vous à un orthophoniste.',
      'review.pending': 'Merci. Votre avis apparaîtra une fois qu’il aura été lu.',
      'review.report': 'Signaler',
      'review.reported': 'Signalé — merci',
      'review.reportLabel': 'Signaler l’avis de {name}',
      'nf.recipe.h1': 'Recette introuvable',
      'nf.recipe.p': 'Cette recette n’est pas ici. Elle a peut-être été renommée.',
      'nf.page.h1': 'Page introuvable',
      'nf.page.p': 'Il n’y a rien à cette adresse.',
      'summary': 'Convient à toute personne ayant du mal à mâcher ou à avaler. Classé IDDSI niveau {n} ({name}) — {plain} — la norme de texture utilisée pour la dysphagie et les régimes à texture modifiée.',
      'nav.kitchen': 'Que cuisiner ?',
      'kitchen.eyebrow': 'Dans votre cuisine',
      'kitchen.h1': 'Que puis-je cuisiner avec ce que j’ai ?',
      'kitchen.lede': 'Ajoutez les ingrédients que vous avez sous la main. Les recettes du site qui les utilisent s’affichent aussitôt, chacune déjà classée à un niveau de texture.',
      'kitchen.have': 'Qu’avez-vous ?',
      'kitchen.input.label': 'Ajouter un ingrédient',
      'kitchen.input.placeholder': 'Par exemple : œufs, pommes de terre, lait',
      'kitchen.add': 'Ajouter',
      'kitchen.remove': 'Retirer {item}',
      'kitchen.none': 'Rien d’ajouté pour l’instant. Saisissez un ingrédient ou touchez-en un ci-dessous.',
      'kitchen.quick': 'Ajout rapide :',
      'kitchen.quick.list': 'œufs, pommes de terre, poulet, lait, banane, riz, carotte, tofu, tomate, yaourt',
      'kitchen.clear': 'Vider la liste',
      'kitchen.level': 'Quel niveau de texture ?',
      'kitchen.level.any': 'Tous les niveaux',
      'kitchen.results': 'Recettes que vous pouvez faire',
      'kitchen.results.start': 'Ajoutez un ingrédient pour voir quelles recettes l’utilisent.',
      'kitchen.results.empty': 'Aucune recette du site n’utilise encore ces ingrédients. L’assistant ci-dessous peut en proposer une.',
      'kitchen.match.have': 'Utilise : {list}.',
      'kitchen.match.need': 'Il faut encore {n} ingrédients.',
      'kitchen.match.need.one': 'Il faut encore 1 ingrédient.',
      'kitchen.match.all': 'Vous avez tout le reste.',
      'kitchen.count': '{n} recettes utilisent ce que vous avez',
      'kitchen.count.one': '1 recette utilise ce que vous avez',
      'kitchen.adapt': 'Adapter à ce que j’ai',
      'kitchen.adapt.aria': 'Adapter {title} à ce que j’ai',
      'helper.h': 'Demander à l’assistant culinaire',
      'helper.lede': 'L’assistant utilise l’IA Gemini de Google. Il peut choisir des recettes de ce site, en adapter une à ce que vous avez, ou en écrire une nouvelle au niveau de texture que vous choisissez.',
      'helper.note.label': 'Autre chose à savoir ? (facultatif)',
      'helper.note.placeholder': 'Par exemple : sans produits laitiers, quelque chose de chaud',
      'helper.privacy': 'Ce que vous saisissez ici est envoyé à Google pour rédiger la réponse. Merci de ne pas indiquer de noms ni de données de santé.',
      'helper.find': 'Trouver des recettes avec l’IA',
      'helper.create': 'Écrire une nouvelle recette',
      'helper.need.items': 'Ajoutez d’abord au moins un ingrédient.',
      'helper.need.level': 'Choisissez un niveau de texture ci-dessus pour écrire une nouvelle recette.',
      'helper.working': 'En cours. Cela prend généralement quelques secondes.',
      'helper.picks': 'L’assistant propose',
      'helper.picks.none': 'L’assistant n’a pas trouvé de bonne correspondance parmi les recettes de ce site. Il peut en écrire une nouvelle à la place.',
      'helper.badge': 'Écrit par une IA · vérifié par personne',
      'helper.adapted': 'Adapté de {title}',
      'helper.serves': 'Pour {n} personnes',
      'helper.ingredients': 'Ingrédients',
      'helper.method': 'Préparation',
      'helper.texture': 'Atteindre le niveau {n}',
      'helper.test.h': 'Testez avant de servir',
      'helper.test.2': 'Faites le test d’écoulement IDDSI : remplissez une seringue de 10 ml et laissez-la s’écouler pendant 10 secondes ; il doit rester entre 4 et 8 ml. Testez à la température de service.',
      'helper.test.3': 'La préparation doit se verser d’une cuillère et s’écouler lentement entre les dents d’une fourchette. Elle ne doit contenir ni grumeaux, ni morceaux, ni peaux, ni graines, et ne doit pas garder sa forme.',
      'helper.test.4': 'Elle doit tenir en petit tas sur une fourchette sans couler au travers, et glisser d’une cuillère inclinée d’un seul bloc en laissant très peu de résidu. Sans grumeaux, et pas collante.',
      'helper.test.5': 'Chaque morceau doit mesurer au plus 4 mm, assez petit pour passer entre les dents d’une fourchette, et s’écraser facilement sous une légère pression de la fourchette. Aucun liquide clair ne doit se séparer.',
      'helper.test.6': 'Chaque morceau doit mesurer au plus 1,5 cm, à peu près la taille d’un ongle de pouce, et s’écraser à plat sous la pression d’une fourchette sans reprendre sa forme. Aucun liquide clair ne doit se séparer.',
      'helper.test.7': 'Appuyez avec une fourchette : l’aliment doit s’écraser et ne pas reprendre sa forme. Retirez tout ce qui est dur, coriace, filandreux ou croquant, ainsi que les os, cartilages, pépins et peaux.',
      'helper.warn': 'Un ordinateur a écrit cette recette et personne ne l’a cuisinée ni testée. Vérifiez vous-même la texture à chaque fois, et suivez les conseils de l’orthophoniste ou du diététicien qui connaît la personne pour qui vous cuisinez.',
      'helper.mixed': 'Dans ce plat, les solides et le liquide peuvent se séparer. Aux niveaux 4 à 6, mixez-le ou épaississez le liquide jusqu’à ce qu’il nappe les aliments au lieu de s’en écouler.',
      'helper.suggest': 'Proposer cette recette pour le site',
      'helper.suggest.note': 'Les recettes proposées sont lues et cuisinées avant que quoi que ce soit ne soit ajouté au site.',
      'helper.suggested': 'Merci. Elle sera lue et testée avant que quoi que ce soit ne soit ajouté au site.',
      'helper.again': 'Réessayer',
      'helper.refused': 'L’assistant a refusé d’écrire celle-ci.',
      'helper.err.off': 'L’assistant culinaire n’est pas disponible pour le moment. La liste des recettes ci-dessus fonctionne toujours.',
      'helper.err.limit': 'Vous avez beaucoup sollicité l’assistant en peu de temps. Merci d’attendre dix minutes avant de réessayer.',
      'helper.err.busy': 'L’assistant a eu une journée chargée et se repose jusqu’à demain. La liste des recettes ci-dessus fonctionne toujours.',
      'helper.err.unsafe': 'L’assistant a proposé quelque chose qui n’est pas sûr à ce niveau ; cela n’a donc pas été affiché. Réessayez ou changez d’ingrédients.',
      'helper.err.invalid': 'Vérifiez les ingrédients et réessayez. Les liens et les entrées très longues ne sont pas acceptés.',
      'helper.err.expired': 'Cette recette date de plus d’un jour. Redemandez-la à l’assistant pour pouvoir la proposer.',
      'helper.err.failed': 'Une erreur s’est produite. Merci de réessayer.'
    },
    levels: {
      2: { name: 'Légèrement épais', plain: 'Boisson épaissie',
           desc: 'Coule de la cuillère, mais nettement plus lentement que l’eau. Se boit à la tasse ou avec une paille large, et laisse un léger film en s’écoulant. Un niveau de boisson plutôt que d’aliment.' },
      3: { name: 'Purée fluide', plain: 'Lisse et buvable',
           desc: 'Se verse comme une soupe épaisse que l’on peut boire. Aucun morceau, aucun fragment, aucune mastication. Se prend à la tasse ou à la cuillère, et ne doit pas garder sa forme dans l’assiette.' },
      4: { name: 'Purée lisse', plain: 'Purée lisse, sans mastication',
           desc: 'Parfaitement lisse et assez épais pour garder sa forme sur une cuillère, mais assez tendre pour ne demander aucune mastication. Ne doit jamais être collant, grumeleux ni filandreux.' },
      5: { name: 'Haché lubrifié', plain: 'Tendre, haché et facile à avaler',
           desc: 'Tendre, humide et finement haché en très petits morceaux qui s’écrasent facilement sous une légère pression de la fourchette. Toute sauce doit adhérer plutôt que se séparer.' },
      6: { name: 'Petits morceaux tendres', plain: 'Tendre, facile à mâcher',
           desc: 'Tendre au point de se détacher à la fourchette, sans couteau. Une mastication reste nécessaire, mais rien ne doit être dur, filandreux ni sec.' },
      7: { name: 'Facile à mastiquer', plain: 'Facile à mâcher',
           desc: 'Aliments ordinaires de texture tendre. Rien de dur, de croquant ni de filandreux, et aucun morceau difficile à mâcher.' }
    },
    mixed: {
      'cherry-tomato-pasta': 'Les tomates éclatées rendent beaucoup de jus fluide. Faites sauter avec l’eau de cuisson jusqu’à ce que cela émulsionne en une sauce qui enrobe les brins, au lieu de les laisser baigner dedans.',
      'spicy-creamy-ditalini': 'La sauce doit enrober chaque tube. Si du liquide s’accumule au fond du plat, faites-la réduire ou ajoutez du parmesan avant de servir.',
      'red-braised-pork-belly': 'Faites réduire le liquide de braisage jusqu’à ce qu’il enrobe la viande hachée. Laissé fluide, il devance les solides.',
      'tomato-egg-stir-fry': 'Faites réduire la sauce jusqu’à ce qu’elle enrobe les œufs au lieu de former une flaque autour. Laissée liquide, elle ne se déplace pas à la même vitesse que les morceaux.',
      'chicken-noodle-soup': 'Mixez toute la soupe, ou épaississez le bouillon jusqu’à ce qu’il ne se sépare plus des nouilles et du poulet.',
      'chinese-egg-drop-soup': 'Les rubans d’œuf flottent dans un bouillon fluide. Mixez le tout, ou épaississez le bouillon pour que les deux se déplacent ensemble.',
      'korean-soft-tofu-soup': 'Le tofu et les légumes baignent dans un bouillon fluide. Mixez le tout, ou épaississez le bouillon avant de servir.',
      'lamb-stew-tomatoes': 'Réduisez ou épaississez la sauce jusqu’à ce qu’elle adhère à la viande et aux légumes au lieu de former une flaque autour.',
      'ground-beef-curry': 'Épaississez la sauce jusqu’à ce qu’elle enrobe la viande hachée et la pomme de terre au lieu de se séparer.',
      'kimchi-ramen': 'Des nouilles dans un bouillon fluide. En dessous du niveau 7, mixez la soupe jusqu’à ce qu’elle soit lisse, ou écartez cette recette.',
      'watermelon-sorbet': 'Le sorbet fond en un liquide fluide dans la bouche. Toute personne sous boissons épaissies ne doit pas en consommer, quel que soit le niveau attribué au solide glacé.',
      'ratatouille': 'Un jus de légumes fluide se forme autour de la ratatouille. Faites-la réduire jusqu’à ce que la sauce enrobe les morceaux au lieu de couler.',
      'pot-roast': 'Le jus de braisage est fluide. Mixez-le et épaississez-le en une sauce qui enrobe le bœuf avant de servir.',
      'poached-salmon': 'Égouttez bien le poisson après le pochage. Servez-le uniquement avec la sauce épaisse, jamais dans son court-bouillon.'
    },
    /* RECIPES:fr */
    recipes: {
      "apple-sauce": {
              "title": "Compote de pommes maison",
              "description": "Une compote simple et délicatement épicée, cuite à partir de pommes fraîches — à rendre parfaitement lisse ou à garder légèrement texturée.",
              "ingredients": [
                      {
                              "amount": "1 moyenne",
                              "item": "Pomme",
                              "note": "155 à 170 g"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Eau"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sucre"
                      },
                      {
                              "amount": "1/8 c. à café",
                              "item": "Cannelle moulue"
                      }
              ],
              "instructions": [
                      "Pelez la pomme, retirez le cœur et coupez-la en morceaux.",
                      "Dans une casserole d’un litre, réunissez la pomme, l’eau, le sucre et la cannelle.",
                      "Portez à frémissement à feu moyen. Baissez à feu doux, couvrez et laissez cuire 20 à 25 minutes, en remuant une ou deux fois pour éviter que cela n’attache. La pomme est prête lorsqu’elle est tendre et s’écrase entièrement à la fourchette.",
                      "Retirez du feu. Pour une compote avec morceaux, écrasez à la fourchette ou au presse-purée. Pour une compote lisse, utilisez un mixeur plongeant ou versez dans un blender.",
                      "Si la compote est trop liquide, poursuivez la cuisson à découvert et à feu doux jusqu’à ce qu’elle épaississe."
              ],
              "servingTips": [
                      "Préparez toujours la version lisse — mixée au mixeur plongeant jusqu’à disparition de tout morceau — pour toute personne suivant un régime à texture modifiée. La version avec morceaux ne convient pas en dessous du niveau 6.",
                      "Pelez soigneusement la pomme ; les morceaux de peau restants sont coriaces et ne se désagrègent pas en si peu de cuisson.",
                      "Cette compote est naturellement souple une fois cuite et se mixe sans peine, ce qui en fait l’un des desserts ou accompagnements de niveau 4 les plus simples du site.",
                      "La compote sert souvent à faire passer plus facilement d’autres aliments ou des médicaments — demandez à un pharmacien ou à l’équipe soignante avant de la mélanger à un traitement."
              ],
              "dietaryNotes": "Naturellement sans gluten, sans produits laitiers et végétalienne. Les valeurs ci-dessus sont estimées à partir des ingrédients, la recette source n’en fournissant pas.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions (une pomme moyenne au total). Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "avgolemono": {
              "title": "Avgolemono",
              "description": "La soupe grecque au poulet et au riz, liée à l’œuf et au citron, mixée pour que le riz et le poulet fassent partie de la soupe au lieu d’y baigner.",
              "ingredients": [
                      {
                              "amount": "1,5 litre",
                              "item": "Bouillon de volaille pauvre en sel"
                      },
                      {
                              "amount": "300 g",
                              "item": "Blanc ou hauts de cuisse de poulet, sans os ni peau"
                      },
                      {
                              "amount": "70 g",
                              "item": "Riz blanc à grain moyen ou long"
                      },
                      {
                              "amount": "2 gros",
                              "item": "Œufs, à température ambiante"
                      },
                      {
                              "amount": "60 ml",
                              "item": "Jus de citron frais",
                              "note": "Environ 2 citrons"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre blanc"
                      }
              ],
              "instructions": [
                      "Portez le bouillon à frémissement. Ajoutez le poulet et pochez-le doucement 15 minutes, jusqu’à ce qu’il soit cuit à cœur. Retirez-le.",
                      "Ajoutez le riz au bouillon et laissez frémir 20 minutes, jusqu’à ce qu’il soit très tendre et commence à se défaire.",
                      "Pendant ce temps, effilochez finement le poulet.",
                      "Retirez la casserole du feu. Fouettez les œufs et le jus de citron dans un bol jusqu’à ce qu’ils moussent. Sans cesser de fouetter, ajoutez très lentement une louche de bouillon chaud, puis une deuxième. Cela réchauffe les œufs sans les brouiller.",
                      "Reversez le mélange aux œufs dans la casserole en remuant. Remettez le poulet effiloché.",
                      "Mixez toute la soupe jusqu’à ce qu’elle soit parfaitement lisse. Remettez-la à feu doux et remuez 2 à 3 minutes, jusqu’à ce qu’elle épaississe légèrement. Ne la laissez pas bouillir, sinon l’œuf tranche.",
                      "Assaisonnez et vérifiez la consistance : elle doit s’écouler d’une cuillère inclinée en un filet lent et lisse. Passez-la au tamis s’il reste des grains de riz ou des fibres de poulet."
              ],
              "servingTips": [
                      "Dans la version traditionnelle, des grains de riz et des morceaux de poulet baignent dans un bouillon citronné fluide. C’est une consistance mixte, parmi les plus difficiles à avaler en sécurité. Tout mixer ensemble est le changement qui en fait une soupe de niveau 3.",
                      "Le poulet mixé peut laisser de fines fibres faciles à manquer. Si la soupe n’est pas parfaitement soyeuse sur la langue, tamisez-la.",
                      "C’est l’œuf qui épaissit la soupe. Si elle est trop fluide après le mixage, réchauffez-la doucement un peu plus longtemps avant de penser à un épaississant.",
                      "Le pain et le romarin de la photo n’ont leur place qu’avec une soupe de niveau 7. Supprimez-les."
              ],
              "dietaryNotes": "Naturellement sans gluten et sans produits laitiers. Contient de l’œuf. Le citron est acide ; un peu moins de jus convient à qui tousse facilement à cause de l’acidité.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "baked-cinnamon-apples": {
              "title": "Pommes au four à la cannelle",
              "description": "Des pommes au four tièdes et fondantes, garnies d’un cœur de sucre et de cannelle — naturellement tendres, parfaites pour un dessert réconfortant et facile à manger.",
              "ingredients": [
                      {
                              "amount": "4 grosses",
                              "item": "Pommes fermes et sucrées",
                              "note": "Honeycrisp, Fuji ou Gala conviennent le mieux"
                      },
                      {
                              "amount": "4 c. à soupe",
                              "item": "Cassonade blonde"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Cannelle moulue"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Noix de muscade moulue"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Beurre doux, ramolli"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Cidre ou jus de pomme"
                      }
              ],
              "instructions": [
                      "Préchauffez le four à 190 °C. Beurrez légèrement un plat de 23 × 33 cm.",
                      "Évidez les pommes en laissant environ 1,2 cm de chair au fond pour retenir la garniture. Utilisez une cuillère parisienne ou une cuillère à café pour retirer le cœur et creuser un puits.",
                      "Dans un petit bol, mélangez la cassonade, la cannelle, la muscade et le beurre ramolli jusqu’à obtenir une texture sableuse.",
                      "Garnissez chaque pomme du mélange en le tassant doucement.",
                      "Disposez les pommes dans le plat. Versez le cidre autour des pommes.",
                      "Couvrez hermétiquement de papier aluminium et enfournez 35 minutes.",
                      "Retirez l’aluminium et poursuivez la cuisson 10 à 15 minutes, jusqu’à ce que les pommes soient parfaitement tendres à la pointe d’une fourchette. La chair doit être translucide et céder sous la pression.",
                      "Laissez tiédir 10 minutes avant de servir. Les pommes doivent être assez tendres pour se manger à la cuillère, sans demander de mastication ou presque.",
                      "Servez arrosées du jus de cuisson, avec une cuillerée de crème fouettée ou de glace vanille si vous le souhaitez."
              ],
              "servingTips": [
                      "Les pommes sont cuites lorsque la fourchette entre sans résistance et que la peau se sépare facilement de la chair.",
                      "Pour les régimes mixés, prélevez la chair cuite et écrasez-la ou mixez-la jusqu’à ce qu’elle soit lisse.",
                      "Choisissez des pommes qui tiennent à la cuisson — évitez les variétés molles qui se transforment en compote.",
                      "Vérifiez à la cuillère avant de servir : la pomme doit se prélever en morceaux souples et faciles à gérer.",
                      "Les noix concassées dont on garnit souvent ce dessert ont été volontairement laissées de côté. Des éclats durs et croquants dans un plat par ailleurs souple constituent un risque de textures mélangées : les deux demandent des degrés de mastication différents, et cette association compte parmi les plus difficiles à gérer en sécurité."
              ],
              "dietaryNotes": "Sans gluten, avec une option sans produits laitiers (utilisez un beurre végétal). Sans fruits à coque tel qu’indiqué — voir les conseils de service pour comprendre pourquoi la garniture habituelle est écartée.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions (une pomme farcie chacune). Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "banana-custard": {
              "title": "Crème dessert à la banane",
              "description": "Une banane bien mûre mixée dans une crème vanille lisse, puis tamisée jusqu’à ce qu’il n’y ait plus rien à mâcher. Trois ingrédients, aucune cuisson.",
              "ingredients": [
                      {
                              "amount": "1/2 moyenne",
                              "item": "Banane bien mûre",
                              "note": "60 g — plus elle est mûre, mieux c’est"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Crème dessert vanille lisse, prête à l’emploi",
                              "note": "180 g"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Extrait de vanille"
                      }
              ],
              "instructions": [
                      "Écrasez soigneusement la banane.",
                      "Mixez la banane, la crème dessert et la vanille jusqu’à obtenir un mélange parfaitement lisse.",
                      "Passez au tamis fin s’il reste des fibres.",
                      "Réfrigérez, ou servez à la température prescrite, et vérifiez la texture avant de passer à table."
              ],
              "servingTips": [
                      "La photographie montre le dessert garni de rondelles de banane et de copeaux de chocolat. Ni l’un ni l’autre n’a sa place au niveau 3, où rien ne doit demander de mastication. Ce qui est classé ici, c’est la crème mixée seule.",
                      "La banane est filandreuse, et le mixage seul n’en vient pas toujours à bout. L’étape 3 est ce qui fait la différence entre « niveau 3 » et « presque niveau 3 » : tamisez même si le mélange paraît lisse.",
                      "Les crèmes du commerce varient beaucoup d’une marque à l’autre. Le niveau 3 doit encore couler de la cuillère : vérifiez la vôtre et détendez-la avec un peu de lait si elle se tient en dôme.",
                      "Elle raffermit au réfrigérateur. Si vous la refroidissez, revérifiez la consistance une fois froide plutôt que tiède."
              ],
              "dietaryNotes": "Contient des produits laitiers et de l’œuf, selon la crème utilisée. Vérifiez la présence de gluten si cela compte : beaucoup de crèmes prêtes à l’emploi sont épaissies à l’amidon de blé.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, avec une crème vanille du commerce standard. Le document source ne fournissait aucune valeur nutritionnelle : il s’agit donc d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "banana-smoothie": {
              "title": "Smoothie banane-orange",
              "description": "Un smoothie simple et crémeux à la banane et à l’orange, avec du yaourt grec — lisse, versable et naturellement sucré.",
              "ingredients": [
                      {
                              "amount": "1",
                              "item": "Banane"
                      },
                      {
                              "amount": "1/2",
                              "item": "Orange, pelée et coupée en quartiers"
                      },
                      {
                              "amount": "1/3 tasse",
                              "item": "Yaourt grec"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Eau ou lait",
                              "note": "Laitier ou végétal"
                      },
                      {
                              "amount": "1-2 c. à café",
                              "item": "Miel ou sirop d’érable",
                              "note": "Facultatif"
                      }
              ],
              "instructions": [
                      "Coupez grossièrement la banane et les quartiers d’orange, puis mettez-les dans un blender avec le yaourt et l’eau (ou le lait).",
                      "Mixez jusqu’à obtenir une texture crémeuse et lisse. Goûtez, puis rectifiez avec du miel si besoin."
              ],
              "servingTips": [
                      "Mixez un peu plus longtemps que nécessaire : mal mixés, les quartiers d’orange laissent de fines fibres filandreuses, le principal risque dans une boisson par ailleurs très lisse.",
                      "Ce smoothie se verse sans retenir sa forme, ce qui en fait naturellement une texture liquidifiée de niveau 3 une fois mixé.",
                      "Pour qui a besoin d’une texture plus épaisse tenant à la cuillère plutôt que d’une boisson, ajoutez du yaourt ou un épaississant jusqu’à une consistance de niveau 4.",
                      "Servez aussitôt après avoir mixé : les smoothies se séparent ou se fluidifient en attendant."
              ],
              "dietaryNotes": "Végétarien. Utilisez un yaourt et un lait végétaux pour une version sans produits laitiers.",
              "nutrition": {
                      "basis": "Par portion ; la recette en donne 2."
              }
      },
      "beef-stroganoff": {
              "title": "Bœuf Stroganoff",
              "description": "Un stroganoff au bœuf haché avec des champignons finement hachés dans une sauce à la crème aigre, sur des nouilles aux œufs coupées court pour que chaque bouchée soit tendre et de la bonne taille.",
              "ingredients": [
                      {
                              "amount": "1 c. à soupe",
                              "item": "Huile"
                      },
                      {
                              "amount": "500 g",
                              "item": "Bœuf haché"
                      },
                      {
                              "amount": "250 g",
                              "item": "Champignons, très finement hachés",
                              "note": "De Paris blonds ou blancs"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon, très finement haché"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Farine"
                      },
                      {
                              "amount": "400 ml",
                              "item": "Bouillon de bœuf pauvre en sel"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce Worcestershire"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Moutarde de Dijon"
                      },
                      {
                              "amount": "150 g",
                              "item": "Crème aigre",
                              "note": "À température ambiante"
                      },
                      {
                              "amount": "250 g",
                              "item": "Larges nouilles aux œufs"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile dans une grande poêle et saisissez le bœuf en l’émiettant en petits morceaux. Retirez-le à l’écumoire.",
                      "Mettez les champignons et l’oignon dans la poêle et faites-les cuire 10 minutes, jusqu’à ce que les champignons aient rendu leur eau, qu’elle se soit évaporée et que le tout soit très tendre.",
                      "Ajoutez la farine et faites cuire 1 minute, puis versez le bouillon, la sauce Worcestershire et la moutarde. Remettez le bœuf et laissez frémir 10 minutes, jusqu’à épaississement.",
                      "Pendant ce temps, faites cuire les nouilles 2 minutes de plus que l’indique le paquet, jusqu’à ce qu’elles soient très tendres. Égouttez-les, puis coupez-les dans la passoire aux ciseaux de cuisine en tronçons de 1,5 cm.",
                      "Mettez la crème aigre dans un bol, incorporez-y une louche de sauce chaude, puis reversez le tout dans la poêle hors du feu. Ne faites plus bouillir.",
                      "Incorporez les nouilles. Vérifiez à la fourchette : tout doit s’écraser facilement, et la sauce doit enrober les nouilles plutôt que couler."
              ],
              "servingTips": [
                      "Le stroganoff classique utilise des lanières de steak saisies rapidement. Même les morceaux tendres restent trop fermes et fibreux pour le niveau 6 ; cette version, comme celle d’America’s Test Kitchen pour les soirs de semaine, utilise donc du bœuf haché, qui cuit tendre.",
                      "Les champignons sont naturellement caoutchouteux. Hachés fin et cuits jusqu’à ce que toute leur eau soit partie, ils ramollissent complètement. Émincés, ils restent caoutchouteux.",
                      "Les nouilles longues ne se coupent pas avec les dents : elles s’avalent entières. Coupez-les après cuisson pour que chaque morceau respecte la limite de 1,5 cm.",
                      "Tempérer la crème aigre l’empêche de trancher. Une sauce tranchée se sépare en liquide fluide et en grumeaux."
              ],
              "dietaryNotes": "Contient du gluten, de l’œuf et des produits laitiers. Utilisez des pâtes sans gluten et de la fécule de maïs pour une version sans gluten.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "black-sesame-tong-sui": {
              "title": "Tong sui au sésame noir",
              "description": "Une soupe sucrée cantonaise de sésame noir torréfié et de riz, mixée puis filtrée jusqu’à tenir davantage de la soie tiède que du pudding.",
              "ingredients": [
                      {
                              "amount": "150 g",
                              "item": "Graines de sésame noir"
                      },
                      {
                              "amount": "60 g",
                              "item": "Riz gluant",
                              "note": "Trempé au moins 2 heures à l’eau froide, puis égoutté. Du riz blanc ordinaire convient, mais donne moins de corps"
                      },
                      {
                              "amount": "1 litre",
                              "item": "Eau",
                              "note": "En deux fois"
                      },
                      {
                              "amount": "80 g",
                              "item": "Sucre candi",
                              "note": "Ou selon le goût ; la cassonade convient aussi"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Sel",
                              "note": "Pas facultative — c’est elle qui empêche le sésame de paraître plat"
                      }
              ],
              "instructions": [
                      "Faites torréfier les graines de sésame à sec, à feu doux, 3 à 5 minutes, en secouant souvent, jusqu’à ce qu’elles embaument et commencent à éclater. Retirez-les du feu dès qu’elles sont parfumées : du sésame brûlé rend toute la casserole amère et rien ne le rattrape. Laissez refroidir.",
                      "Égouttez le riz trempé. Mettez-le dans un blender avec le sésame refroidi et 500 ml d’eau.",
                      "Mixez à pleine vitesse pendant 2 à 3 minutes complètes. Arrêtez, raclez les parois, et mixez de nouveau. C’est bien plus long qu’il n’y paraît nécessaire, et c’est la première des deux étapes qui décident si la soupe finie tient de la soie ou du sable.",
                      "Versez le mélange à travers un tamis fin ou un sac à lait végétal posé sur un saladier, en pressant et en tordant pour tout faire passer. Jetez ce qui reste dans le tamis : ce résidu est l’enveloppe du sésame, et c’est exactement le grain que vous cherchez à retirer.",
                      "Versez le liquide filtré dans une casserole avec les 500 ml d’eau restants, le sucre candi et le sel.",
                      "Chauffez doucement en remuant sans arrêt à la spatule et en raclant le fond. Au bout de 5 à 10 minutes, l’amidon du riz prend et la préparation épaissit d’un coup, en une trentaine de secondes. Continuez de remuer pendant ce moment précis, sinon elle attache et brûle.",
                      "Goûtez pour le sucre. Vérifiez la consistance à la température à laquelle elle sera servie, et non à la sortie du feu, puis servez tiède."
              ],
              "servingTips": [
                      "Les étapes 3 et 4 sont toute la recette. L’enveloppe du sésame ne se défait pas, même dans un blender puissant, et non filtrée elle laisse un grain fin que l’on ne remarque qu’une fois en bouche. Mixez plus longtemps que vous ne le croyez, puis filtrez quand même.",
                      "Dans les boutiques de desserts cantonaises, ce tong sui est servi avec des tang yuan, les boulettes de riz gluant. N’en ajoutez pas. Rondes, collantes et de la taille d’une gorge : c’est la pire combinaison de propriétés qu’un aliment puisse réunir, et elles comptent parmi les causes d’étouffement mortel les plus fréquentes en Asie de l’Est à chaque nouvel an.",
                      "La soupe épaissit nettement en refroidissant, et encore au réfrigérateur. Le niveau 4 doit tenir sur la cuillère sans couler ; si elle est devenue assez ferme pour qu’il faille la travailler, détendez-la avec un peu d’eau tiède ou de lait et revérifiez.",
                      "Pour le niveau 3, allongez-la d’eau tiède, de lait ou de boisson à l’avoine jusqu’à ce qu’elle coule de la cuillère tout en laissant un film. C’est l’un des plats du site les plus faciles à déplacer entre ces deux niveaux.",
                      "Servez tiède plutôt que brûlant. Une soupe épaisse retient longtemps la chaleur et paraît moins chaude qu’elle ne l’est.",
                      "Le sésame noir n’est pas seulement agréable ici : il est exceptionnellement riche en calcium, en fer et en magnésium, trois des éléments qui viennent justement à manquer lorsque les repas deviennent plus petits et plus mous."
              ],
              "dietaryNotes": "Végétalien et sans produits laitiers tel qu’indiqué, et sans gluten — malgré son nom, le riz gluant n’en contient pas. Contient du sésame, allergène à déclaration obligatoire au Canada, aux États-Unis et dans l’Union européenne. Naturellement très pauvre en sodium, et une bonne source de calcium et de fer.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions, en supposant qu’environ un cinquième des solides reste dans le tamis. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "blueberry-smoothie": {
              "title": "Smoothie aux myrtilles",
              "description": "Des myrtilles mixées avec du yaourt et du lait, filtrées pour retirer les peaux, puis épaissies en boisson légèrement épaisse.",
              "ingredients": [
                      {
                              "amount": "1/2 tasse",
                              "item": "Myrtilles",
                              "note": "75 g"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Yaourt nature",
                              "note": "120 ml"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Lait",
                              "note": "120 ml"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sucre",
                              "note": "Facultatif"
                      },
                      {
                              "amount": "Selon les indications",
                              "item": "Épaississant du commerce",
                              "note": "Uniquement si nécessaire pour atteindre le niveau 2 prescrit"
                      }
              ],
              "instructions": [
                      "Mixez les myrtilles, le yaourt, le lait et le sucre jusqu’à obtenir un mélange lisse.",
                      "Passez au tamis fin pour retirer les peaux.",
                      "N’ajoutez de l’épaississant que si c’est nécessaire pour atteindre le niveau 2 prescrit, en suivant les indications du produit.",
                      "Laissez reposer le temps indiqué, remuez, puis vérifiez avant de servir."
              ],
              "servingTips": [
                      "Le niveau 2 désigne l’épaisseur d’une boisson, pas la texture d’un aliment. La quantité d’épaississant dépend du produit utilisé et du niveau réellement prescrit : suivez les indications du fabricant plutôt qu’un nombre de cuillères fixe.",
                      "Laissez reposer le temps indiqué par l’épaississant avant de juger. La plupart continuent d’épaissir pendant plusieurs minutes, et une boisson qui paraît juste après le mélange peut être trop épaisse une fois à table.",
                      "Vérifiez la boisson finie avec le test d’écoulement IDDSI, à la température à laquelle elle sera servie. Réchauffer ou refroidir modifie son écoulement.",
                      "Filtrez avant d’épaissir. Les pépins, les peaux et les fibres de fruit sont la seule chose qu’un épaississant ne peut pas corriger."
              ],
              "dietaryNotes": "Contient des produits laitiers. Naturellement sans gluten. Les peaux de myrtille doivent être filtrées : elles ne se désagrègent pas au mixeur.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, sucre facultatif compris. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "butter-chicken": {
              "title": "Butter chicken",
              "description": "Du poulet mariné au yaourt et aux épices, mijoté jusqu’à être tendre dans une sauce lisse à la tomate, au beurre et à la crème, puis haché pour que chaque cuillerée ait la même texture.",
              "ingredients": [
                      {
                              "amount": "600 g",
                              "item": "Hauts de cuisse de poulet désossés",
                              "note": "Peau et gras visible retirés"
                      },
                      {
                              "amount": "150 g",
                              "item": "Yaourt nature",
                              "note": "Pour la marinade"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Jus de citron",
                              "note": "Pour la marinade"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Garam masala",
                              "note": "1 pour la marinade, 1 pour la sauce"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Piment doux en poudre",
                              "note": "Du Cachemire, pour la couleur plus que pour le piquant"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Cumin moulu"
                      },
                      {
                              "amount": "40 g",
                              "item": "Beurre"
                      },
                      {
                              "amount": "1 moyen",
                              "item": "Oignon, haché"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Ail et gingembre, râpés"
                      },
                      {
                              "amount": "400 g",
                              "item": "Passata"
                      },
                      {
                              "amount": "40 g",
                              "item": "Noix de cajou",
                              "note": "Trempées 15 minutes dans de l’eau chaude"
                      },
                      {
                              "amount": "120 ml",
                              "item": "Crème épaisse"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Feuilles de fenugrec séchées (kasuri methi)",
                              "note": "Réduites en poudre"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sucre"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel"
                      }
              ],
              "instructions": [
                      "Mélangez le yaourt, le jus de citron, 1 c. à café de garam masala, le piment et le cumin. Enrobez-en le poulet et laissez mariner au moins 1 heure, ou une nuit au réfrigérateur.",
                      "Faites fondre le beurre dans une casserole. Faites cuire l’oignon 8 minutes jusqu’à ce qu’il soit tendre, puis l’ail et le gingembre 1 minute.",
                      "Ajoutez la passata, les noix de cajou égouttées et un peu d’eau et laissez frémir 10 minutes. Mixez jusqu’à ce que ce soit parfaitement lisse, puis remettez dans la casserole à travers un tamis.",
                      "Ajoutez le poulet avec sa marinade. Couvrez et laissez mijoter doucement 20 minutes, jusqu’à ce que le poulet soit cuit à cœur et très tendre.",
                      "Retirez le poulet et passez-le au robot par brèves impulsions jusqu’à ce qu’aucun morceau ne dépasse 4 mm.",
                      "Remettez-le dans la sauce avec la crème, le reste du garam masala, le fenugrec moulu, le sucre et le sel. Laissez frémir 5 minutes, jusqu’à ce que la sauce enrobe généreusement le poulet.",
                      "Vérifiez à la fourchette : le poulet doit tenir dans la sauce, et aucune sauce fluide ne doit passer entre les dents de la fourchette."
              ],
              "servingTips": [
                      "Au restaurant, le butter chicken est fait de morceaux de poulet grillé en sauce. Le poulet est fibreux et peut être difficile à mâcher même bien cuit ; au niveau 5, il mijote donc dans la sauce jusqu’à être tendre, puis il est haché.",
                      "Ce sont les noix de cajou qui rendent la sauce épaisse et lisse ; elles sont mixées et tamisées, il ne reste donc rien de dur. Supprimez-les en cas d’allergie aux fruits à coque et ajoutez une cuillerée de crème en plus.",
                      "Les feuilles de fenugrec sont sèches comme du papier. Réduisez-les en poudre avant de les ajouter.",
                      "Le riz nature n’est pas de niveau 5 : il se sépare en grains. Servez avec une purée lisse ou un congee de niveau 5 plutôt qu’avec le naan de la photo, et supprimez les feuilles de menthe."
              ],
              "dietaryNotes": "Contient des produits laitiers et des noix de cajou. Naturellement sans gluten. Le piment du Cachemire est doux, mais supprimez-le pour qui tousse au moindre piquant.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "butternut-squash-bisque": {
              "title": "Velouté de courge butternut",
              "description": "Un velouté de courge butternut d’une douceur naturelle, parfaitement lisse, enrichi de crème et d’épices chaudes — un bol de pur réconfort.",
              "ingredients": [
                      {
                              "amount": "900 g",
                              "item": "Courge butternut, pelée et coupée en cubes",
                              "note": "De la courge prédécoupée convient très bien pour gagner du temps"
                      },
                      {
                              "amount": "1 moyen",
                              "item": "Oignon, en dés"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "4 tasses",
                              "item": "Bouillon de volaille ou de légumes pauvre en sel"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Crème entière",
                              "note": "Ou du lait de coco entier pour une version sans produits laitiers"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Noix de muscade moulue"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Cannelle moulue"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Poivre blanc"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Beurre"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sirop d’érable",
                              "note": "Facultatif, pour un peu plus de douceur"
                      }
              ],
              "instructions": [
                      "Faites fondre le beurre dans une grande casserole à feu moyen. Ajoutez l’oignon et l’ail et faites cuire environ 5 minutes, jusqu’à ce qu’ils soient tendres et parfumés.",
                      "Ajoutez la courge en cubes et remuez pour bien l’enrober de beurre.",
                      "Versez le bouillon et portez à ébullition. Baissez à feu doux et laissez mijoter à couvert 25 à 30 minutes, jusqu’à ce que la courge soit très tendre et se perce sans effort à la fourchette.",
                      "Retirez du feu. Mixez au mixeur plongeant jusqu’à obtenir une texture parfaitement lisse et soyeuse. Vous pouvez aussi mixer par fournées au blender, en faisant attention au liquide chaud.",
                      "Remettez le velouté dans la casserole à feu doux. Incorporez la crème, la muscade, la cannelle, le poivre blanc et le sirop d’érable le cas échéant.",
                      "Réchauffez doucement en remuant souvent, jusqu’à ce que le velouté soit chaud. Ne le laissez pas bouillir après l’ajout de la crème.",
                      "Goûtez et rectifiez l’assaisonnement. Le velouté doit être parfaitement lisse, sans le moindre grumeau. Au besoin, mixez de nouveau pour une onctuosité absolue.",
                      "Servez dans des bols chauds avec un filet de crème en spirale. Sa texture lisse en fait un plat facile en cas de difficultés de déglutition."
              ],
              "servingTips": [
                      "Ce velouté est naturellement lisse, mais peut être passé au tamis fin pour plus de finesse encore si nécessaire.",
                      "Il épaissit en refroidissant. Ajoutez du bouillon au réchauffage pour retrouver la consistance voulue.",
                      "Servez tiède — trop chaud, le velouté peut brûler et compliquer la déglutition.",
                      "Congelez-le en portions individuelles pour le réchauffer facilement plus tard."
              ],
              "dietaryNotes": "Sans gluten, avec une option naturellement sans produits laitiers. Pauvre en sodium avec un bouillon maison. Texture parfaitement lisse, adaptée aux régimes dysphagie.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions, sirop d’érable facultatif compris. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "carrot-ginger-soup": {
              "title": "Soupe carotte-gingembre",
              "description": "Des carottes et du gingembre frais mijotés dans un bouillon jusqu’à être tendres, puis mixés et passés au tamis pour une soupe vive et lisse qui s’écoule de la cuillère.",
              "ingredients": [
                      {
                              "amount": "2 c. à soupe",
                              "item": "Huile d’olive ou beurre"
                      },
                      {
                              "amount": "1 moyen",
                              "item": "Oignon, haché"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Gingembre frais, pelé et râpé",
                              "note": "Pas en poudre : voir les conseils de service"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "700 g",
                              "item": "Carottes, pelées et coupées en fines rondelles"
                      },
                      {
                              "amount": "1 litre",
                              "item": "Bouillon de légumes ou de volaille pauvre en sel"
                      },
                      {
                              "amount": "120 ml",
                              "item": "Lait de coco ou crème liquide"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Vinaigre de cidre",
                              "note": "Ajouté à la fin"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre blanc"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile dans une grande casserole à feu moyen. Ajoutez l’oignon et faites-le cuire 8 minutes, jusqu’à ce qu’il soit tendre et translucide.",
                      "Ajoutez le gingembre et l’ail et laissez cuire 1 minute, jusqu’à ce qu’ils embaument.",
                      "Ajoutez les carottes et le bouillon. Portez à ébullition, puis couvrez et laissez frémir 25 à 30 minutes, jusqu’à ce qu’une rondelle de carotte s’écrase à plat sous la fourchette sans aucune résistance.",
                      "Mixez jusqu’à obtenir une texture parfaitement lisse, en plusieurs fois si vous utilisez un blender. Mixez plus longtemps que nécessaire en apparence : la carotte et le gingembre laissent tous deux des fibres.",
                      "Passez la soupe au tamis fin en la poussant avec le dos d’une louche. Jetez ce qui reste dans le tamis.",
                      "Remettez dans la casserole, incorporez le lait de coco et le vinaigre, et assaisonnez. Réchauffez sans faire bouillir.",
                      "Vérifiez la consistance : au niveau 3, la soupe s’écoule d’une cuillère inclinée en un filet lent et lisse et laisse une pellicule. Allongez avec du bouillon si elle se tient ; laissez frémir quelques minutes de plus si elle coule comme de l’eau."
              ],
              "servingTips": [
                      "La recette d’origine est déjà une soupe mixée. Ce qui en fait une soupe de niveau 3, et non presque de niveau 3, c’est l’étape 5 : le gingembre râpé contient des fibres filandreuses que le blender raccourcit sans les éliminer, et ce sont justement elles que le niveau 3 doit exclure.",
                      "Coupez les carottes finement pour qu’elles cuisent uniformément. Un morceau épais encore ferme au centre laisse une texture granuleuse après le mixage.",
                      "Supprimez la garniture de la photo. Herbes, flocons de piment, graines et croûtons transforment une soupe lisse en consistance mixte.",
                      "La soupe épaissit en reposant, et plus encore au réfrigérateur. Revérifiez-la à chaque réchauffage."
              ],
              "dietaryNotes": "Végétalienne, sans produits laitiers et sans gluten avec de l’huile d’olive, un bouillon de légumes et du lait de coco. Vérifiez l’étiquette du bouillon pour le gluten.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "cherry-tomato-pasta": {
              "title": "Pâtes aux tomates cerises",
              "description": "Des tomates cerises éclatées dans l’huile d’olive et l’ail, mêlées à des pâtes longues avec du basilic et du parmesan. Le tout prend à peu près le temps que met l’eau à bouillir.",
              "ingredients": [
                      {
                              "amount": "500 g",
                              "item": "Tomates cerises",
                              "note": "Laissées entières ; elles éclatent à la cuisson"
                      },
                      {
                              "amount": "400 g",
                              "item": "Spaghettis ou linguine"
                      },
                      {
                              "amount": "4 c. à soupe",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "4 gousses",
                              "item": "Ail, émincé finement"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Flocons de piment",
                              "note": "Facultatif"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sel",
                              "note": "Plus une bonne dose pour l’eau des pâtes"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Sucre",
                              "note": "Seulement si les tomates sont acides"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Eau de cuisson des pâtes",
                              "note": "Prélevée avant d’égoutter"
                      },
                      {
                              "amount": "Une poignée",
                              "item": "Basilic frais, déchiré"
                      },
                      {
                              "amount": "40 g",
                              "item": "Parmesan, en copeaux ou râpé"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Poivre noir"
                      }
              ],
              "instructions": [
                      "Mettez une grande casserole d’eau bien salée à bouillir.",
                      "Faites chauffer l’huile d’olive dans une large poêle à feu doux-moyen avec l’ail émincé et les flocons de piment le cas échéant. Laissez l’ail blondir et embaumer sans brunir, environ 2 minutes.",
                      "Ajoutez les tomates cerises entières, le sel et la pincée de sucre si les tomates en ont besoin. Laissez cuire 12 à 15 minutes, en écrasant au dos d’une cuillère celles qui ramollissent, jusqu’à ce que la plupart aient éclaté et rendu leur jus dans l’huile.",
                      "Pendant ce temps, faites cuire les pâtes al dente et prélevez 150 ml d’eau de cuisson avant d’égoutter.",
                      "Versez les pâtes égouttées dans les tomates avec une bonne louche d’eau de cuisson. Faites sauter vivement une à deux minutes sur le feu : l’amidon de l’eau et l’huile se lient en une sauce qui enrobe les brins au lieu de rester dessous.",
                      "Hors du feu, incorporez le basilic déchiré et la majeure partie du parmesan. Terminez par le poivre noir et le reste du fromage."
              ],
              "servingTips": [
                      "Ce plat est classé niveau 7, et ce classement a un sens précis. Les pâtes longues ne peuvent pas être réduites par la mastication comme la plupart des aliments : elles sont avalées à la longueur où elles entrent. Leur place est avec une mastication et une déglutition normales, pas en dessous.",
                      "La peau des tomates cerises est plus coriace que celle des grosses tomates, et en éclatant elles la laissent derrière en copeaux. Sans problème au niveau 7 ; pas en dessous.",
                      "Pour passer au niveau 6 : coupez les pâtes cuites en tronçons courts aux ciseaux de cuisine directement dans le bol, pelez les tomates avant de les mettre, et supprimez les feuilles de basilic. Râpez le parmesan finement plutôt qu’en copeaux.",
                      "Pour le niveau 5, utilisez plutôt la version aux ditalini de ce site. Couper des pâtes longues donne la bonne longueur mais pas la bonne forme, et elles se séparent toujours de la sauce.",
                      "L’eau de cuisson compte davantage qu’il n’y paraît. Sans elle, l’huile et le jus restent séparés et coulent des pâtes, ce qui est à la fois moins bon et plus difficile à avaler. Faites sauter jusqu’à ce que cela adhère."
              ],
              "dietaryNotes": "Végétarien. Contient du gluten et des produits laitiers. Supprimez les flocons de piment pour qui trouve le piquant irritant.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "chicken-golden-soup": {
              "title": "Soupe dorée au poulet et aux pastina",
              "description": "Une soupe de poulet apaisante à la teinte dorée, avec de minuscules pâtes pastina en forme d’étoile, pensée pour être douce et nourrissante.",
              "ingredients": [
                      {
                              "amount": "450 g",
                              "item": "Blancs de poulet désossés et sans peau"
                      },
                      {
                              "amount": "8 tasses",
                              "item": "Bouillon de volaille pauvre en sel"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Pâtes pastina",
                              "note": "Petites étoiles ou autres petites pâtes à potage"
                      },
                      {
                              "amount": "2 moyennes",
                              "item": "Carottes, en tout petits dés"
                      },
                      {
                              "amount": "2 branches",
                              "item": "Céleri, en tout petits dés"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon, finement émincé"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Persil frais, ciselé"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Curcuma",
                              "note": "Pour la couleur dorée et ses vertus anti-inflammatoires"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Huile d’olive"
                      }
              ],
              "instructions": [
                      "Poivrez les blancs de poulet. Dans une grande casserole, portez le bouillon à frémissement à feu moyen.",
                      "Plongez les blancs entiers dans le bouillon frémissant. Baissez à feu doux, couvrez et laissez cuire 15 à 20 minutes, jusqu’à ce que le poulet soit cuit à cœur et très tendre.",
                      "Retirez le poulet et laissez-le reposer 10 minutes. Effilochez-le en petits morceaux tendres à l’aide de deux fourchettes. Il doit se défaire sans aucune résistance.",
                      "Dans la même casserole, faites chauffer l’huile d’olive à feu moyen. Ajoutez l’oignon, les carottes et le céleri. Laissez cuire environ 8 minutes, jusqu’à ce qu’ils soient très tendres.",
                      "Ajoutez l’ail et le curcuma, et remuez 1 minute jusqu’à ce que le mélange embaume.",
                      "Versez le bouillon et portez à ébullition. Ajoutez les pastina et faites-les cuire selon les indications du paquet, en général 8 à 10 minutes, jusqu’à ce qu’elles soient très tendres.",
                      "Remettez le poulet effiloché dans la casserole. Les pâtes doivent être assez tendres pour s’écraser à la fourchette.",
                      "Incorporez le persil frais. Goûtez et rectifiez l’assaisonnement. La soupe doit être réconfortante et facile à manger.",
                      "En cas de difficultés de déglutition, la soupe peut être servie telle quelle ou légèrement écrasée pour mieux lier les pâtes et le poulet."
              ],
              "servingTips": [
                      "Faites cuire les pâtes un peu plus longtemps que ne l’indique le paquet, pour une texture plus souple.",
                      "Taillez les légumes très finement, afin qu’ils ne demandent aucune mastication.",
                      "Le poulet doit être si tendre qu’il se défait dans le bouillon.",
                      "Pour les régimes mixés, passez toute la soupe au mixeur jusqu’à ce qu’elle soit parfaitement lisse avant de servir."
              ],
              "dietaryNotes": "Option sans gluten possible avec des pâtes de riz, ou en supprimant les pâtes. Version pauvre en sel avec un bouillon maison.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions, avec le bouillon pauvre en sel prévu par la recette. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "chicken-noodle-soup": {
              "title": "Soupe de poulet aux nouilles",
              "description": "Une soupe de poulet aux nouilles entièrement maison, montée sur un bouillon mijoté longuement, avec du poulet effiloché et des nouilles aux œufs fondantes.",
              "ingredients": [
                      {
                              "amount": "2 c. à soupe",
                              "item": "Huile végétale"
                      },
                      {
                              "amount": "4 c. à café",
                              "item": "Sel, en deux fois"
                      },
                      {
                              "amount": "900 g",
                              "item": "Morceaux de poulet avec os et peau",
                              "note": "De préférence un mélange de cuisses et de blancs"
                      },
                      {
                              "amount": "8 tasses",
                              "item": "Bouillon de volaille pauvre en sel"
                      },
                      {
                              "amount": "4 tasses",
                              "item": "Eau froide"
                      },
                      {
                              "amount": "2",
                              "item": "Brins de thym"
                      },
                      {
                              "amount": "1",
                              "item": "Feuille de laurier"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon jaune, grossièrement haché",
                              "note": "Environ 1,25 tasse"
                      },
                      {
                              "amount": "2",
                              "item": "Branches de céleri, émincées à 3 mm",
                              "note": "Environ 1,25 tasse"
                      },
                      {
                              "amount": "1 grosse",
                              "item": "Carotte, pelée et émincée à 3 mm",
                              "note": "Environ 1 tasse"
                      },
                      {
                              "amount": "170 g",
                              "item": "Larges nouilles aux œufs",
                              "note": "Cassez-les court avant de les ajouter, ou remplacez-les par une petite forme comme les pastina — les nouilles longues sont le seul vrai danger de ce bol"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Poivre noir du moulin"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Persil frais, finement ciselé"
                      }
              ],
              "instructions": [
                      "Dans une grande casserole profonde, faites chauffer l’huile à feu moyen-vif. Salez le poulet sur toutes ses faces avec 2 cuillères à café de sel, puis déposez-le peau vers le bas. Laissez cuire sans y toucher jusqu’à ce qu’il soit bien doré d’un côté, environ 5 minutes. Retournez et laissez dorer l’autre face, environ 5 minutes de plus.",
                      "Ajoutez le bouillon, l’eau, le thym et le laurier. Portez à tout petit frémissement à feu moyen-vif, puis baissez à feu doux-moyen et laissez cuire jusqu’à ce qu’un thermomètre planté dans la partie la plus épaisse d’un blanc indique 74 °C, soit 20 à 30 minutes.",
                      "Transférez les blancs sur une planche. Poursuivez la cuisson de la viande brune environ 40 minutes de plus, puis transférez-la également et laissez tout refroidir au moins 10 minutes. Retirez la peau et les os et jetez-les. Effilochez le poulet en morceaux tendres, de la taille d’une bouchée.",
                      "Pendant ce temps, retirez le thym et le laurier. Ajoutez l’oignon, le céleri et la carotte, et faites cuire à feu doux-moyen en ajustant pour maintenir un tout petit frémissement, en remuant de temps en temps, jusqu’à ce qu’ils soient tout juste tendres, environ 5 minutes. Cassez les nouilles en tronçons courts avant de les ajouter, puis laissez-les cuire en remuant de temps en temps jusqu’à ce qu’elles soient souples — une à deux minutes au-delà de l’al dente, et non à l’al dente.",
                      "Incorporez le poulet et le poivre, puis salez avec les 2 cuillères à café de sel restantes selon le goût.",
                      "Répartissez la soupe dans les bols. Parsemez de persil et d’un tour de poivre.",
                      "À préparer à l’avance : la soupe (sans les nouilles) se prépare jusqu’à 5 jours à l’avance. Conservez-la au réfrigérateur dans un récipient hermétique. Pour servir, portez-la à frémissement dans une grande casserole, ajoutez les nouilles et laissez cuire jusqu’à l’al dente, environ 5 minutes."
              ],
              "servingTips": [
                      "Les nouilles aux œufs, dans leur longueur normale, présentent un vrai risque d’étouffement — coupez-les court aux ciseaux de cuisine directement dans le bol, ou remplacez-les par une petite forme de pâtes comme les pastina, pour toute personne en dessous du niveau 6.",
                      "Effilochez le poulet très finement et hachez les légumes très petits pour le niveau 5. Le blanc, surtout, doit se défaire sans presque aucune résistance une fois bien cuit.",
                      "Pour les niveaux 3 à 4, égouttez le bouillon, mixez les légumes et le poulet avec un peu de bouillon jusqu’à obtenir une texture lisse, et supprimez complètement les nouilles.",
                      "Préparer le bouillon (sans nouilles) jusqu’à 5 jours à l’avance est une excellente façon de cuisiner en quantité, puis de finir chaque bol selon la texture requise."
              ],
              "dietaryNotes": "Contient du gluten (nouilles aux œufs) ; remplacez-les par des nouilles sans gluten ou supprimez-les pour une version sans gluten.",
              "nutrition": {
                      "basis": "Par portion ; la recette en donne 8.",
                      "flag": "à 1 140 mg par portion, c’est près de la moitié de la limite quotidienne de sodium d’un adulte. Utilisez un bouillon réellement pauvre en sel ou fait maison, et goûtez avant d’ajouter les 4 cuillères à café de sel complètes."
              }
      },
      "chinese-egg-drop-soup": {
              "title": "Soupe aux œufs à la chinoise",
              "description": "Un bouillon doré et doux, traversé de rubans d’œuf soyeux — monté sur un fond de volaille et de champignons mijoté longuement.",
              "ingredients": [
                      {
                              "amount": "1",
                              "item": "Poulet entier ou morceaux de poulet",
                              "note": "Pour le bouillon ; le poids n’était pas précisé dans la source"
                      },
                      {
                              "amount": "Selon besoin",
                              "item": "Eau, pour blanchir",
                              "note": "Les aromates de blanchiment n’étaient pas précisés dans la source — de l’eau claire suffit"
                      },
                      {
                              "amount": "Une poignée",
                              "item": "Champignons shiitake séchés",
                              "note": "Pour le fond de champignons ; faites tremper 15 à 30 minutes. Quantité non précisée dans la source"
                      },
                      {
                              "amount": "Quelques tranches",
                              "item": "Gingembre frais"
                      },
                      {
                              "amount": "2-3",
                              "item": "Ciboules",
                              "note": "Entières, plus un peu de vert émincé pour la finition"
                      },
                      {
                              "amount": "Quelques tranches",
                              "item": "Radis daikon"
                      },
                      {
                              "amount": "Un trait",
                              "item": "Vin de Shaoxing"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre blanc",
                              "note": "Pour la soupe finie"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Fécule de pomme de terre",
                              "note": "Délayée dans juste assez d’eau pour former une suspension ; ajoutez-en si besoin"
                      },
                      {
                              "amount": "3-4",
                              "item": "Œufs, battus",
                              "note": "Quantité non précisée dans la source — ajustez selon la quantité de rubans souhaitée"
                      }
              ],
              "instructions": [
                      "Mettez le poulet et tous les ingrédients du blanchiment dans une casserole. Laissez frémir 5 à 10 minutes, puis jetez le liquide et rincez l’écume du poulet.",
                      "Pour le fond de champignons, faites tremper les shiitake séchés dans l’eau 15 à 30 minutes.",
                      "Remettez le poulet dans une casserole propre avec le gingembre, les ciboules et le radis. Versez le jus de trempage des champignons, le vin de Shaoxing et assez d’eau pour couvrir. Portez à ébullition, baissez à frémissement doux et laissez cuire 1 à 2 heures, jusqu’à ce que le poulet se défasse entièrement. Filtrez le bouillon une fois prêt.",
                      "Pour la soupe, transvasez le bouillon filtré dans une casserole propre et assaisonnez de sel et de poivre blanc.",
                      "Liez le bouillon avec la fécule délayée, en commençant par environ une demi-tasse et en ajoutant si vous le souhaitez plus épais.",
                      "Versez les œufs battus en un mince filet, en les projetant vers l’avant dans la soupe pour qu’ils prennent en rubans fins et souples.",
                      "Servez chaud, parsemé de vert de ciboule émincé."
              ],
              "servingTips": [
                      "Une fois filtrée, cette recette est réellement douce pour la plupart des niveaux de texture : le bouillon est lisse et les rubans d’œuf sont naturellement tendres.",
                      "La recette source ne précisait ni les quantités d’aromates ni le nombre d’œufs — commencez léger, goûtez et ajustez plutôt que de deviner de grandes quantités.",
                      "Pour le niveau 4 ou en dessous, mixez brièvement la soupe finie afin que les rubans d’œuf et les éclats de champignon soient parfaitement lisses, et supprimez la ciboule de finition.",
                      "Veillez à bien filtrer le bouillon — de petits éclats d’os ou des fibres de gingembre qui passeraient à travers représentent un vrai danger."
              ],
              "dietaryNotes": "Naturellement sans produits laitiers. Contient de l’œuf ; utilisez du tamari à la place de tout assaisonnement à base de soja pour une version sans gluten. Les valeurs ci-dessus sont estimées à partir des ingrédients, la recette source n’en fournissant pas.",
              "nutrition": {
                      "basis": "Estimé pour 6 portions de soupe finie. La recette source laissait plusieurs quantités ouvertes : on suppose ici un poulet de 1,4 kg, 4 œufs, un bouillon filtré et la chair servie à part plutôt que dans la soupe. À considérer comme un ordre de grandeur."
              }
      },
      "chinese-silken-tofu": {
              "title": "Tofu soyeux à la sauce soja tiède",
              "description": "Du tofu soyeux bien frais, nappé d’une sauce tiède parfumée au soja, à l’ail et à la ciboule — il demande à peine une cuillère, et aucune mastication.",
              "ingredients": [
                      {
                              "amount": "300 g",
                              "item": "Tofu soyeux",
                              "note": "Du tofu mou convient aussi"
                      },
                      {
                              "amount": "1,5 c. à soupe",
                              "item": "Huile végétale",
                              "note": "Ou toute huile neutre"
                      },
                      {
                              "amount": "2/3 tasse",
                              "item": "Oignon jaune ou blanc, en petits dés"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Ciboule, finement ciselée"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Sauce soja claire ou ordinaire"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sucre blanc"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Huile de sésame grillé"
                      }
              ],
              "instructions": [
                      "Décollez le film plastique à un coin de la barquette de tofu. En le maintenant en place, retournez la barquette au-dessus de l’évier et laissez s’écouler le liquide. Posez un essuie-tout propre sur l’ouverture, retournez le tout sur une surface plane et laissez le papier absorber l’humidité de surface.",
                      "Entaillez légèrement chaque coin de la barquette pour laisser entrer l’air. Posez une assiette de service à l’envers sur le tofu, puis retournez délicatement l’assiette et la barquette ensemble pour que le tofu se démoule de lui-même. Réfrigérez jusqu’à ce qu’il soit bien froid.",
                      "Faites chauffer l’huile végétale dans une petite casserole à feu moyen. Ajoutez l’oignon, la ciboule et l’ail. Faites revenir 2 à 3 minutes, jusqu’à ce que l’oignon devienne tendre et translucide.",
                      "Baissez à feu doux. Versez la sauce soja, le sucre et l’huile de sésame directement dans la casserole avec l’oignon et l’ail. Mélangez bien et laissez chauffer environ 1 minute. Laissez la sauce tiédir 1 minute.",
                      "Sortez le tofu du réfrigérateur. Versez la sauce tiède uniformément sur le bloc froid — le tofu ne demande aucune cuisson, il est déjà parfaitement fondant à la sortie de la barquette."
              ],
              "servingTips": [
                      "Le tofu soyeux est l’une des sources de protéines les plus tendres qui soient — il s’écrase à plat sous une pression de cuillère quasi nulle, ce qui en fait une base de niveau 4 immédiate.",
                      "Les graines de sésame et la ciboule crue de la garniture ont été laissées de côté : ce plat est classé niveau 4, et ce sont des éléments petits, durs ou fibreux qui n’ont pas leur place dans un régime lisse. La ciboule cuite dans la sauce, elle, ne pose pas de problème : elle s’attendrit complètement à la casserole.",
                      "S’il faut une texture pleinement de niveau 3, écrasez le tofu avec la sauce mélangée jusqu’à ce que l’ensemble se verse, plutôt que de le servir en bloc entier.",
                      "Servez la sauce tiède, non brûlante, directement sur le tofu froid — le contraste fait partie du plat, mais une sauce bouillante présente un vrai risque."
              ],
              "dietaryNotes": "Végétarien, et végétalien possible (vérifiez le sucre). Utilisez du tamari pour une version sans gluten. Très riche en sodium — voir la note ci-dessus avant de servir à une personne suivant un régime pauvre en sel.",
              "nutrition": {
                      "basis": "Par portion ; cette recette en donne 2.",
                      "flag": "à 1 523 mg de sodium par portion, c’est plus de la moitié de la limite quotidienne d’un adulte, presque entièrement dus à la sauce soja — utilisez une sauce soja pauvre en sel et commencez en dessous de la quantité indiquée."
              }
      },
      "chinese-steamed-egg": {
              "title": "Œufs vapeur à la chinoise",
              "description": "Un flan d’œuf vapeur soyeux et salé, nappé d’une sauce brillante au soja et au sésame — si lisse qu’il demande à peine une cuillère, et encore moins de mastication.",
              "ingredients": [
                      {
                              "amount": "2",
                              "item": "Œufs"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Eau"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Bouillon de poule en poudre"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce soja",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Huile de sésame",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sucre",
                              "note": "Pour la sauce"
                      }
              ],
              "instructions": [
                      "Battez les œufs avec l’eau, le bouillon en poudre et le sel.",
                      "Passez le mélange au tamis dans un bol. Assurez-vous qu’il ne reste aucune bulle d’air — s’il en reste, crevez-les avec un briquet ou retirez-les à la cuillère.",
                      "Couvrez de film alimentaire, percez quelques trous et faites cuire 15 minutes à la vapeur. Le flan doit être tout juste pris et trembler légèrement au centre.",
                      "Pendant ce temps, préparez une sauce simple avec la sauce soja, l’huile de sésame et le sucre.",
                      "À l’aide d’un petit couteau, tracez un motif dans le flan, versez la sauce dessus et servez."
              ],
              "servingTips": [
                      "La garniture de ciboule dont on finit habituellement ce plat a été laissée de côté : le flan est classé niveau 4, les lanières de ciboule ne le sont pas. Si vous remettez une garniture pour quelqu’un sans restriction, filtrez d’abord la sauce pour qu’aucun éclat croquant d’huile pimentée ne l’accompagne.",
                      "Le tamisage du mélange cru à l’étape 2 est ce qui rend le flan pris parfaitement lisse. Ne le sautez pas.",
                      "Cuisez doucement. Un flan trop cuit devient caoutchouteux et rend de l’eau, ce qui crée une couche liquide fluide plus risquée à avaler que le flan lui-même.",
                      "Servez tiède plutôt que brûlant — le flan retient bien la chaleur et peut ébouillanter."
              ],
              "dietaryNotes": "Naturellement sans gluten si vous remplacez la sauce soja par du tamari. Très riche en sodium — voir la note nutritionnelle ci-dessous avant de servir à une personne suivant un régime pauvre en sel.",
              "nutrition": {
                      "basis": "Par portion, calculé à partir des ingrédients indiqués (la recette en donne 2). On suppose que la totalité de la sauce est consommée."
              }
      },
      "classic-meatloaf": {
              "title": "Pain de viande classique",
              "description": "Un pain de viande moelleux et tendre, glacé au ketchup acidulé — réconfortant, familier, et facile à attendrir encore pour les régimes plus doux.",
              "ingredients": [
                      {
                              "amount": "2 gros",
                              "item": "Œufs"
                      },
                      {
                              "amount": "1 moyen",
                              "item": "Oignon jaune, coupé en quartiers"
                      },
                      {
                              "amount": "1 moyenne",
                              "item": "Carotte, pelée et coupée en gros morceaux",
                              "note": "Gros uniquement parce qu’ils passent ensuite au robot — ils finissent finement hachés dans le pain de viande"
                      },
                      {
                              "amount": "1",
                              "item": "Branche de céleri, coupée en gros morceaux",
                              "note": "Également hachée fin ; aucune fibre de céleri ne subsiste dans le pain cuit"
                      },
                      {
                              "amount": "1 gousse",
                              "item": "Ail, pelée"
                      },
                      {
                              "amount": "680 g",
                              "item": "Viande hachée",
                              "note": "De préférence un mélange bœuf, porc et veau, ou de la dinde 93/7"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Chapelure"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Persil frais, ciselé",
                              "note": "Un peu plus pour la finition si souhaité"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Lait"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Ketchup"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce Worcestershire"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Poivre noir concassé"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Ketchup",
                              "note": "Pour le glaçage"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Cassonade bien tassée",
                              "note": "Pour le glaçage"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Vinaigre de vin rouge",
                              "note": "Pour le glaçage"
                      }
              ],
              "instructions": [
                      "Préchauffez le four à 175 °C. Graissez un moule à cake de 23 × 13 cm.",
                      "Dans un grand bol, battez légèrement les deux œufs.",
                      "Mettez l’oignon, le céleri, la carotte et l’ail dans un robot et mixez par impulsions jusqu’à obtenir un hachis fin — environ 1 tasse. Ajoutez-le au bol avec les œufs.",
                      "Ajoutez la viande hachée, la chapelure, le persil, le lait, le ketchup, la sauce Worcestershire, le sel et le poivre. Mélangez à la main sans trop travailler la préparation. Tassez légèrement dans le moule.",
                      "Dans un petit bol, mélangez le ketchup, la cassonade et le vinaigre de vin rouge pour le glaçage. Badigeonnez le pain de viande de la moitié du glaçage et enfournez 35 minutes.",
                      "Badigeonnez du reste de glaçage et remettez au four 55 minutes, jusqu’à ce que le cœur atteigne au moins 74 °C au thermomètre et que le pain soit parfaitement tendre de part en part. La température continuera de monter légèrement pendant le repos.",
                      "Laissez reposer 15 minutes avant de démouler ou de trancher."
              ],
              "servingTips": [
                      "Une portion correspond à 2 tranches. Comme il s’agit de viande hachée, ce pain est naturellement tendre, sans fibre musculaire entière à mâcher — écrasez une tranche à la fourchette avec une cuillerée de glaçage pour un niveau 5 immédiat.",
                      "Pour aller plus vite, façonnez la préparation en 6 petits pains sur une plaque à rebord et enfournez à 200 °C environ 25 minutes, en vérifiant les 74 °C à cœur.",
                      "Ne travaillez pas trop la préparation : trop malaxée, elle donne un pain plus dense et plus difficile à défaire, ce qui va à l’encontre de l’objectif de texture souple.",
                      "Servez avec un supplément de glaçage ou une sauce légère sur chaque tranche, pour garder le moelleux et faciliter la déglutition."
              ],
              "dietaryNotes": "Réalisable avec une seule viande hachée ou un mélange — les valeurs ci-dessus sont calculées avec du bœuf haché. Contient du gluten tel qu’indiqué ; utilisez une chapelure sans gluten pour l’adapter.",
              "nutrition": {
                      "basis": "Par portion (2 tranches), calculé avec du bœuf haché. Il s’agit d’une portion sur 5."
              }
      },
      "congee": {
              "title": "Congee (bouillie de riz)",
              "description": "Une bouillie de riz à la saveur neutre, mijotée longuement à feu doux jusqu’à devenir épaisse, crémeuse et soyeuse — l’une des textures les plus douces de toute cette collection.",
              "ingredients": [
                      {
                              "amount": "1 tasse",
                              "item": "Riz blanc",
                              "note": "Tout riz à grain moyen ou long convient — jasmin, à sushi ou ordinaire"
                      },
                      {
                              "amount": "8-10 tasses",
                              "item": "Eau ou bouillon",
                              "note": "Plus d’eau donne un congee plus liquide ; le bouillon apporte goût et valeur nutritive"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Riz cuit de la veille",
                              "note": "Pour un congee plus rapide — voir la méthode express ci-dessous"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Aromates",
                              "note": "Gingembre, ail, extrémités de ciboule"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Légumes racines",
                              "note": "Carotte, céleri, oignon — si vous préparez un bouillon"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Herbes",
                              "note": "Tiges de coriandre, persil, laurier"
                      }
              ],
              "instructions": [
                      "Réunissez 1 tasse de riz blanc cru et 8 à 10 tasses d’eau ou de bouillon maison dans une grande casserole.",
                      "Portez à ébullition, puis baissez le feu pour maintenir un frémissement régulier. Remuez de temps en temps pour éviter que cela n’attache.",
                      "Laissez cuire à découvert 1 à 2 heures, jusqu’à ce que les grains se défassent, libèrent leur amidon et que le congee soit parfaitement fondant et crémeux. Ajoutez de l’eau si le mélange devient trop épais.",
                      "Ajoutez le sel, des tranches de gingembre et les aromates de votre choix durant les 20 à 30 dernières minutes de cuisson.",
                      "Le congee est prêt lorsqu’il est épais, crémeux et soyeux. Servez-le nature ou garni.",
                      "Pour une version express, réunissez 4 tasses de riz cuit et 3 tasses de bouillon de poule dans une casserole moyenne. Portez à ébullition, puis laissez mijoter 15 à 20 minutes en remuant, jusqu’à ce que le riz se défasse en bouillie. Ajoutez du bouillon pour la consistance souhaitée."
              ],
              "servingTips": [
                      "La proportion classique est de 1 volume de riz pour 8 à 10 volumes d’eau ou de bouillon — visez le haut de la fourchette, et cuisez doucement et longuement, pour le résultat le plus soyeux et le plus adapté au niveau 4.",
                      "Remuez régulièrement pendant toute la cuisson : cela empêche le riz d’attacher au fond et accélère la désagrégation des grains.",
                      "Pour une texture de niveau 4 entièrement mixée, passez le congee fini au mixeur. Tel que mijoté, un congee nature se situe plutôt au niveau 5, avec des grains fondus mais encore perceptibles.",
                      "Gardez des garnitures simples et souples pour les régimes à texture modifiée : échalotes frites, ail frit et cacahuètes grillées sont des ajouts classiques, mais ne conviennent pas en dessous du niveau 6. Un filet de sauce soja ou d’huile de sésame, en revanche, ne pose pas de problème."
              ],
              "dietaryNotes": "Naturellement sans gluten et sans produits laitiers tel qu’indiqué. Utiliser du bouillon plutôt que de l’eau, ou ajouter de la viande effilochée, modifiera l’estimation nutritionnelle ci-dessus.",
              "nutrition": {
                      "basis": "Estimé pour la recette de base (1 tasse de riz cuite dans 9 tasses d’eau avec une pincée de sel, sans ajout facultatif), pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "cream-of-mushroom-soup": {
              "title": "Velouté de champignons",
              "description": "Un velouté de champignons d’une onctuosité veloutée, avec de la crème et un bouillon savoureux — chaud, réconfortant et naturellement tendre.",
              "ingredients": [
                      {
                              "amount": "10",
                              "item": "Champignons de Paris bruns",
                              "note": "Nettoyés à l’aide d’un torchon"
                      },
                      {
                              "amount": "100 ml",
                              "item": "Crème entière"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Bouillon",
                              "note": "Tout type convient"
                      },
                      {
                              "amount": "1/2",
                              "item": "Oignon, en dés"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Paprika"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Ail en poudre"
                      },
                      {
                              "amount": "1 brin",
                              "item": "Thym frais"
                      },
                      {
                              "amount": "30 ml",
                              "item": "Vin blanc",
                              "note": "Facultatif"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Fécule de maïs"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Beurre"
                      }
              ],
              "instructions": [
                      "Nettoyez la terre des champignons avec un torchon. Émincez-les et réservez.",
                      "Taillez finement l’oignon et les gousses d’ail.",
                      "Dans une poêle, mettez le beurre et le brin de thym. Laissez chauffer jusqu’à ce que le beurre s’imprègne du thym, puis retirez le brin.",
                      "Ajoutez les champignons, l’oignon et l’ail. Faites cuire en remuant de temps en temps, jusqu’à évaporation complète de l’eau des champignons.",
                      "Déglacez au vin blanc. Laissez cuire jusqu’à évaporation complète.",
                      "Versez le bouillon et portez à ébullition. Incorporez le paprika et l’ail en poudre.",
                      "Délayez la fécule de maïs dans autant d’eau pour former une suspension. Mélangez jusqu’à disparition des grumeaux.",
                      "Ajoutez cette suspension dans la casserole en ébullition. Baissez à feu doux et laissez mijoter jusqu’à épaississement.",
                      "Une fois le velouté épaissi, incorporez la crème. Servez chaud."
              ],
              "servingTips": [
                      "Émincez les champignons finement pour une texture finale plus tendre, qui demande un minimum de mastication.",
                      "Pour une consistance encore plus lisse, mixez la moitié du velouté avant d’ajouter la crème.",
                      "Le velouté épaissit en refroidissant. Ajoutez du bouillon au réchauffage si nécessaire.",
                      "Servez tiède pour éviter les brûlures, ce qui compte d’autant plus en cas de difficultés de déglutition."
              ],
              "dietaryNotes": "Sans gluten avec de la fécule de maïs. Pour une version sans produits laitiers, remplacez la crème par de la crème de coco.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 3 portions, vin blanc facultatif compris. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "creamy-polenta": {
              "title": "Polenta crémeuse",
              "description": "De la semoule de maïs cuite lentement dans du lait et de l’eau jusqu’à ce que chaque grain soit tendre, finie au beurre et au parmesan et gardée assez souple pour glisser de la cuillère.",
              "ingredients": [
                      {
                              "amount": "150 g",
                              "item": "Semoule de maïs fine ou polenta",
                              "note": "Pas instantanée ; voir les conseils de service"
                      },
                      {
                              "amount": "750 ml",
                              "item": "Eau"
                      },
                      {
                              "amount": "500 ml",
                              "item": "Lait",
                              "note": "Et un peu plus pour assouplir"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "30 g",
                              "item": "Beurre"
                      },
                      {
                              "amount": "40 g",
                              "item": "Parmesan, très finement râpé"
                      }
              ],
              "instructions": [
                      "Portez l’eau, le lait et le sel à frémissement dans une casserole à fond épais.",
                      "Versez la semoule en pluie fine en fouettant sans cesse pour éviter les grumeaux.",
                      "Baissez le feu au minimum. Faites cuire 35 à 40 minutes en remuant toutes les quelques minutes avec une cuillère en bois et en raclant le fond, jusqu’à ce qu’un peu de polenta frottée entre les doigts soit parfaitement lisse, sans grain.",
                      "Incorporez le beurre et le parmesan jusqu’à ce qu’ils fondent.",
                      "Mixez 30 secondes au mixeur plongeant pour éliminer le dernier grain.",
                      "Assouplissez avec du lait chaud jusqu’à ce qu’elle garde sa forme sur la cuillère mais glisse facilement quand on l’incline. Servez aussitôt."
              ],
              "servingTips": [
                      "La polenta molle est déjà proche du niveau 4. Deux choses l’en empêchent : le grain et le fait qu’elle durcit. La longue cuisson et le bref mixage règlent le premier ; la servir chaude et souple règle le second.",
                      "La polenta fige en refroidissant et, en dix minutes, peut passer de souple à un bloc ferme. Une polenta ferme n’est pas de niveau 4. Gardez-la au chaud et ajoutez du lait chaud si elle se resserre.",
                      "La polenta instantanée cuit vite mais reste plus granuleuse. Une semoule fine traditionnelle donne un résultat plus lisse.",
                      "La photo montre une polenta molle sous un jarret de veau braisé et sa gremolata. Au niveau 4, toute sauce servie avec doit être mixée à la même texture que la polenta, jamais versée dessus en morceaux."
              ],
              "dietaryNotes": "Végétarienne si le parmesan est fabriqué sans présure animale. Naturellement sans gluten. Contient des produits laitiers.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "creamy-scrambled-eggs": {
              "title": "Œufs brouillés crémeux",
              "description": "Des œufs brouillés remués lentement et délicatement, en tout petits grains souples — l’une des protéines les plus simples et les plus douces à servir.",
              "ingredients": [
                      {
                              "amount": "4 gros",
                              "item": "Œufs"
                      },
                      {
                              "amount": "1/8 c. à café",
                              "item": "Sel",
                              "note": "Ou davantage selon le goût"
                      },
                      {
                              "amount": "1/2 c. à soupe",
                              "item": "Beurre ou huile d’olive"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Poivre noir du moulin et ciboulette ciselée",
                              "note": "Au moment de servir"
                      }
              ],
              "instructions": [
                      "Cassez les œufs dans un bol moyen, salez et fouettez jusqu’à obtenir un mélange lisse et mousseux. Laissez reposer 5 à 10 minutes.",
                      "Faites fondre le beurre dans une poêle antiadhésive moyenne, à feu doux à moyen. Lorsque le beurre commence à grésiller, fouettez les œufs une dernière fois puis versez-les dans la poêle. Aussitôt, à l’aide d’une spatule souple, décrivez sans arrêt de petits cercles dans la poêle, jusqu’à ce que les œufs épaississent légèrement et que de très petits grains commencent à se former, environ 30 secondes.",
                      "Passez des petits cercles à de grands mouvements de balayage dans la poêle, jusqu’à voir apparaître des grains plus gros, crémeux et fondants, environ 20 secondes.",
                      "Lorsque les œufs sont tout juste pris et encore légèrement coulants par endroits, retirez la poêle du feu et laissez quelques secondes pour finir la cuisson. Mélangez une dernière fois et servez aussitôt, avec un peu de sel, un tour de poivre noir et quelques herbes fraîches ciselées si vous le souhaitez."
              ],
              "servingTips": [
                      "La cuisson douce et lente, avec un remuage constant, est ce qui garde les grains petits, souples et moelleux — c’est naturellement l’une des protéines les plus douces de tout le site.",
                      "Écrasez légèrement les œufs à la fourchette directement dans l’assiette pour un niveau 4 immédiat.",
                      "Supprimez la ciboulette et le poivre concassé pour toute personne au niveau 4 ou en dessous — incorporez plutôt un peu de beurre ou de crème supplémentaire pour le moelleux.",
                      "Ne laissez pas les œufs prendre complètement ni colorer : trop cuits, ils deviennent secs et friables, ce qui est plus difficile à gérer, non l’inverse."
              ],
              "dietaryNotes": "Sans gluten. Naturellement pauvre en glucides. Remplacez le beurre par de l’huile d’olive pour une version sans produits laitiers.",
              "nutrition": {
                      "basis": "Par portion (la recette en donne 2)."
              }
      },
      "creamy-tomato-soup": {
              "title": "Velouté de tomate",
              "description": "Une soupe de tomate enrichie de crème et de purée, puis mixée et filtrée jusqu’à ce qu’il ne reste ni pépins ni peaux.",
              "ingredients": [
                      {
                              "amount": "1 tasse",
                              "item": "Soupe de tomate pauvre en sel",
                              "note": "240 ml"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Crème entière",
                              "note": "30 ml"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Purée de tomate lisse",
                              "note": "15 ml"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et assaisonnement"
                      },
                      {
                              "amount": "Selon les indications",
                              "item": "Épaississant du commerce",
                              "note": "Uniquement si nécessaire pour atteindre le niveau 3 prescrit"
                      }
              ],
              "instructions": [
                      "Réchauffez doucement la soupe. Ne la laissez pas bouillir.",
                      "Incorporez la crème et la purée de tomate.",
                      "Mixez jusqu’à obtenir une texture parfaitement lisse si nécessaire, puis filtrez pour retenir pépins et morceaux.",
                      "Si elle reste plus fluide que le niveau 3 prescrit, épaississez-la selon les indications du produit.",
                      "Vérifiez-la à la température à laquelle elle sera servie, et servez-la lisse, sans grumeaux ni fibres."
              ],
              "servingTips": [
                      "Les pépins et la peau de tomate sont toute la raison d’être du filtrage à l’étape 3. Ils survivent au mixage, ils sont assez petits pour passer inaperçus, et ce sont précisément eux que le niveau 3 vise à exclure.",
                      "Le basilic et la spirale de crème sur la photographie relèvent du stylisme. Les herbes ne conviennent pas au niveau 3 ; une spirale de crème mélangée à la soupe, en revanche, ne pose pas de problème.",
                      "L’épaississant est un dernier recours, pas un ingrédient. Mixez et filtrez d’abord, puis n’en ajoutez que si la soupe reste plus fluide que le niveau prescrit, en suivant les indications du produit.",
                      "La soupe de tomate en conserve est généralement riche en sodium, même dans ses versions pauvres en sel. Goûtez avant d’ajouter du sel."
              ],
              "dietaryNotes": "Contient des produits laitiers. Vérifiez la présence de gluten dans la soupe en conserve : il sert souvent d’épaississant.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, avec une soupe en conserve pauvre en sel. Le document source ne fournissait aucune valeur nutritionnelle : il s’agit donc d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "egg-salad": {
              "title": "Salade d’œufs",
              "description": "Une salade d’œufs crémeuse et classique, avec céleri, ciboulette et une pointe de moutarde à l’ancienne — souple, moelleuse et facile à prendre à la cuillère.",
              "ingredients": [
                      {
                              "amount": "8",
                              "item": "Œufs durs, écalés"
                      },
                      {
                              "amount": "1/2",
                              "item": "Branche de céleri, en tout petits dés",
                              "note": "Environ 1/3 de tasse — ou supprimez-la ; ses fibres sont le principal risque de texture ici"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Mayonnaise"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Ciboulette, finement ciselée"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Jus de citron frais"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Moutarde à l’ancienne"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre noir du moulin"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Paprika",
                              "note": "Au moment de servir"
                      }
              ],
              "instructions": [
                      "Hachez grossièrement les œufs et mettez-les dans un bol moyen. Écrasez-les légèrement à la fourchette pour défaire les jaunes et obtenir un mélange fondant et grumeleux. Ajoutez le céleri, la mayonnaise, la ciboulette, le jus de citron et la moutarde, puis mélangez. Salez et poivrez.",
                      "Transvasez dans un bol de service. Saupoudrez de paprika."
              ],
              "servingTips": [
                      "Les crackers qui accompagnent habituellement ce plat ont été laissés de côté : durs et croquants, associés à une salade souple, ils créent exactement la bouchée à textures mélangées la plus difficile à gérer. Servez plutôt à la cuillère.",
                      "Écrasez les œufs plus soigneusement que pour une salade d’œufs ordinaire, à la fourchette ou au plat d’un couteau, jusqu’à ce qu’il ne reste aucun morceau distinct : vous obtenez un niveau 5 immédiat.",
                      "Pour le niveau 4, mixez brièvement la salade finie au robot avec une cuillerée de mayonnaise supplémentaire, jusqu’à ce qu’elle soit lisse.",
                      "Taillez le céleri très finement, ou supprimez-le, car ses fibres comptent parmi les rares textures réellement risquées de ce plat."
              ],
              "dietaryNotes": "Sans gluten tel qu’indiqué. Riche en cholestérol du fait des œufs — à noter pour qui en surveille l’apport.",
              "nutrition": {
                      "basis": "Par portion ; la recette en donne 4."
              }
      },
      "fluffy-pancakes": {
              "title": "Pancakes moelleux",
              "description": "Des pancakes classiques, souples et aériens, à partir d’une pâte maison toute simple — un petit-déjeuner doux, facile à imbiber de sirop pour le moelleux.",
              "ingredients": [
                      {
                              "amount": "2 tasses",
                              "item": "Farine de blé"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Sucre en poudre ou édulcorant"
                      },
                      {
                              "amount": "4 c. à café",
                              "item": "Levure chimique"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Bicarbonate de soude"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "1,75 tasse",
                              "item": "Lait"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Beurre fondu et légèrement refroidi"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Extrait de vanille"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Œuf"
                      }
              ],
              "instructions": [
                      "Réunissez la farine, le sucre (ou l’édulcorant), la levure, le bicarbonate et le sel dans un grand bol. Creusez un puits au centre et ajoutez le lait, le beurre fondu, la vanille et l’œuf.",
                      "Fouettez d’abord les ingrédients liquides entre eux, puis incorporez-les lentement aux ingrédients secs. Mélangez jusqu’à obtenir une pâte lisse (quelques grumeaux ne posent pas de problème). La pâte sera épaisse et crémeuse — si elle est trop épaisse pour se verser aisément, ajoutez un peu de lait, petit à petit.",
                      "Réservez la pâte et laissez-la reposer pendant que vous faites chauffer la poêle.",
                      "Faites chauffer une poêle antiadhésive à feu doux à moyen et graissez-la légèrement au beurre. Versez 1/4 de tasse de pâte et étalez doucement en rond.",
                      "Lorsque le dessous est doré et que des bulles apparaissent en surface, retournez à la spatule et laissez dorer l’autre face. Répétez avec le reste de la pâte.",
                      "Servez avec du miel, du sirop d’érable, des fruits, de la glace ou du yaourt glacé — ou nature."
              ],
              "servingTips": [
                      "Les textures aériennes et spongieuses comme celle des pancakes sont en réalité plus délicates qu’il n’y paraît pour certains troubles de la déglutition : l’éponge absorbe la salive et gonfle. Servez-les bien imbibés de sirop ou d’une sauce fluide, jamais secs.",
                      "Cuisez un peu plus longtemps à feu plus doux pour un pancake plus dense et moins aéré, que certaines personnes trouvent plus facile et plus sûr à gérer.",
                      "Pour une texture plus souple, déchirez le pancake en petits morceaux et laissez-les une minute dans du sirop tiède avant de servir, plutôt que de le servir entier.",
                      "Écartez complètement les pancakes pour toute personne évaluée en dessous du niveau 6 — la mie spongieuse ne convient pas aux régimes hachés, mixés ou liquidifiés."
              ],
              "dietaryNotes": "Végétarien. Contient du gluten tel qu’indiqué ; un mélange de farines sans gluten 1:1 peut généralement être substitué.",
              "nutrition": {
                      "basis": "Par pancake (la recette en donne environ 12 ; une portion correspond généralement à 2)."
              }
      },
      "ground-beef-curry": {
              "title": "Curry de bœuf haché",
              "description": "Un curry japonais riche et rapide, au bœuf haché, à la pomme de terre et à la carotte — lié avec des tablettes de curry et une cuillerée de chocolat noir pour la profondeur.",
              "ingredients": [
                      {
                              "amount": "450 g",
                              "item": "Bœuf haché",
                              "note": "90/10"
                      },
                      {
                              "amount": "5 gousses",
                              "item": "Ail, finement haché"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Gingembre, finement haché"
                      },
                      {
                              "amount": "1/2 gros",
                              "item": "Oignon, en petits dés"
                      },
                      {
                              "amount": "1 moyenne",
                              "item": "Pomme de terre, pelée et coupée en dés de 1,2 cm",
                              "note": "De petits dés cuisent uniformément pendant le court mijotage"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Carottes, en petits dés"
                      },
                      {
                              "amount": "2",
                              "item": "Tablettes de curry japonais",
                              "note": "La recette source utilisait la marque S&B"
                      },
                      {
                              "amount": "1,5 tasse",
                              "item": "Eau"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Chocolat noir"
                      }
              ],
              "instructions": [
                      "Hachez finement l’ail et le gingembre. Coupez l’oignon en dés et la pomme de terre en dés de 1,2 cm. Réservez le tout.",
                      "Versez de l’huile dans une poêle à feu moyen et ajoutez l’ail, le gingembre et l’oignon. Faites cuire deux minutes, jusqu’à ce que le mélange embaume et s’attendrisse un peu.",
                      "Ajoutez le bœuf haché et faites-le cuire en l’émiettant, jusqu’à environ 80 % de cuisson.",
                      "Incorporez les pommes de terre et les carottes et laissez cuire une minute pour les enrober d’aromates.",
                      "Ajoutez les tablettes de curry et l’eau, en remuant brièvement pour aider les tablettes à fondre. Couvrez et laissez mijoter 10 minutes à feu doux.",
                      "Retirez le couvercle, mélangez bien et terminez par le chocolat noir. Mélangez jusqu’à ce qu’il soit entièrement fondu et incorporé. La pomme de terre et la carotte doivent alors être parfaitement fondantes.",
                      "Servez le curry à côté du riz ou dessus, et garnissez éventuellement de ciboule et de furikake."
              ],
              "servingTips": [
                      "Coupez la pomme de terre et la carotte en petits dés dès le départ : plus les morceaux sont petits, plus ils cuiront uniformément jusqu’à être parfaitement fondants pendant les 10 minutes de mijotage.",
                      "Le bœuf haché n’a aucune fibre musculaire à mâcher : une fois les légumes tendres, tout le plat s’écrase facilement à la fourchette pour une texture de niveau 5.",
                      "Pour le niveau 4, écrasez ou mixez le curry fini — la sauce est déjà épaisse et lisse, ce qui facilite le mixage.",
                      "Supprimez le furikake et la ciboule de finition pour les régimes à texture modifiée ; tous deux ajoutent de petits éléments secs ou fibreux."
              ],
              "dietaryNotes": "Contient du gluten (la plupart des tablettes de curry japonais sont à base de roux) et des produits laitiers. Vérifiez les allergènes de votre marque de tablettes ; il existe des versions sans gluten.",
              "nutrition": {
                      "basis": "Par portion."
              }
      },
      "hummus": {
              "title": "Houmous bien lisse",
              "description": "Des pois chiches mijotés jusqu’à être tendres et débarrassés de leur peau, puis fouettés avec tahini, citron et eau glacée en une purée qui se tient sur la cuillère.",
              "ingredients": [
                      {
                              "amount": "2 boîtes de 400 g",
                              "item": "Pois chiches, égouttés et rincés"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Bicarbonate de soude"
                      },
                      {
                              "amount": "120 g",
                              "item": "Tahini clair",
                              "note": "Bien mélangé dans le pot au préalable"
                      },
                      {
                              "amount": "60 ml",
                              "item": "Jus de citron frais"
                      },
                      {
                              "amount": "1 petite gousse",
                              "item": "Ail"
                      },
                      {
                              "amount": "80 à 120 ml",
                              "item": "Eau glacée",
                              "note": "Voir les conseils de service"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Cumin moulu"
                      }
              ],
              "instructions": [
                      "Mettez les pois chiches dans une casserole avec le bicarbonate et couvrez d’eau sur 5 cm. Laissez frémir 20 minutes, jusqu’à ce qu’ils soient très tendres et que les peaux se détachent.",
                      "Égouttez-les dans un grand saladier d’eau froide et frottez-les entre vos mains. Retirez les peaux à mesure qu’elles remontent, jusqu’à ce que presque toutes soient parties.",
                      "Au robot, mixez le jus de citron, l’ail et le sel 30 secondes, puis ajoutez le tahini et mixez jusqu’à obtenir un mélange épais et pâle.",
                      "Ajoutez les pois chiches et le cumin et mixez 3 à 4 minutes, en raclant les parois.",
                      "Moteur en marche, versez l’eau glacée petit à petit, puis l’huile d’olive, jusqu’à ce que le houmous soit léger et très lisse.",
                      "Vérifiez à la cuillère : au niveau 4, il garde sa forme sur la cuillère, glisse facilement quand on l’incline et ne laisse presque rien. S’il colle ou est pâteux, ajoutez de l’eau glacée cuillère par cuillère."
              ],
              "servingTips": [
                      "La plupart des houmous sont plus épais et plus collants que ne le permet le niveau 4. Le tahini est une pâte de graines moulues, et un houmous ferme tapisse la bouche et se dégage mal. L’eau glacée supplémentaire est le principal changement ici, pas une question de goût.",
                      "Ce sont les peaux des pois chiches qui rendent le houmous granuleux. La cuisson au bicarbonate et le frottage sont l’étape qui le rend assez lisse pour le niveau 4.",
                      "Servez-le nature. Le filet d’huile, les pois chiches entiers, le paprika et le persil de la photo sont tous supprimés en dessous du niveau 7. L’huile, en particulier, est fluide et ne se déplace pas à la même vitesse que la purée.",
                      "Pour tremper, proposez autre chose de niveau 4, comme une purée de légumes rôtis. Pain pita, crackers et crudités ne conviennent pas."
              ],
              "dietaryNotes": "Végétalien, sans produits laitiers et sans gluten. Contient du sésame, allergène à déclaration obligatoire dans de nombreux pays.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "joel-robuchon-mashed-potatoes": {
              "title": "Purée de pommes de terre de Joël Robuchon",
              "description": "La légendaire purée ultra-soyeuse, passée au tamis fin jusqu’à devenir du pur velours — plus riche et plus lisse qu’une purée ordinaire.",
              "ingredients": [
                      {
                              "amount": "1 kg",
                              "item": "Pommes de terre"
                      },
                      {
                              "amount": "250 g",
                              "item": "Beurre doux, froid, en dés"
                      },
                      {
                              "amount": "250 ml",
                              "item": "Lait entier, tiédi"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Poivre blanc moulu",
                              "note": "Pour l’assaisonnement"
                      }
              ],
              "instructions": [
                      "Lavez les pommes de terre.",
                      "Mettez-les à cuire dans une casserole d’eau froide salée.",
                      "Dès l’ébullition, baissez à frémissement et poursuivez la cuisson jusqu’à ce qu’elles soient parfaitement fondantes, environ 20 à 30 minutes.",
                      "Égouttez-les et placez-les dans un récipient recouvert d’un torchon pour les garder au chaud.",
                      "Pelez-les encore chaudes et déposez-les dans un second récipient tapissé de film alimentaire fendu au centre, pour y laisser tomber les pommes de terre pelées et les garder au chaud.",
                      "Passez les pommes de terre au presse-purée dans une casserole.",
                      "Chauffez à feu moyen en remuant 3 à 5 minutes pour évaporer l’excès d’humidité.",
                      "Passez au tamis fin à l’aide d’une corne — c’est cette étape qui rend la purée parfaitement lisse.",
                      "Remettez sur feu moyen et incorporez progressivement le beurre froid en dés, au fouet, pour émulsionner la purée.",
                      "Fouettez sans arrêt afin que l’émulsion ne se brise pas.",
                      "Ajoutez le lait tiède petit à petit jusqu’à la consistance crémeuse et aérienne souhaitée.",
                      "Salez à votre goût. Ajoutez éventuellement une pincée de poivre blanc."
              ],
              "servingTips": [
                      "Choisissez une pomme de terre à chair ferme comme la Ratte ou la Yukon Gold — elles tiennent à la cuisson et absorbent bien plus de beurre sans devenir élastiques.",
                      "Le passage au presse-purée puis au tamis fin est ce qui élimine le moindre grumeau — ne sautez pas l’étape du tamis pour une personne suivant un régime mixé.",
                      "Cette purée est très riche en beurre ; détendez-la avec un peu de lait tiède supplémentaire s’il lui faut couler plus facilement de la cuillère pour une texture de niveau 3.",
                      "Servez tiède plutôt que brûlant, et ne gardez la finition classique au dessin de fourchette que pour la présentation — elle ne change rien à l’onctuosité de chaque bouchée."
              ],
              "dietaryNotes": "Sans gluten. Préparation très riche et grasse — pour une version allégée, réduisez le beurre et appuyez-vous davantage sur le lait tiède pour l’onctuosité.",
              "nutrition": {
                      "basis": "Tel qu’indiqué dans la recette source, par portion. Le détail du sodium et du cholestérol n’était pas fourni."
              }
      },
      "kimchi-ramen": {
              "title": "Ramen au kimchi",
              "description": "Un bol de ramen rapide et incendiaire dans un bouillon relevé au kimchi, finis d’un œuf mollet et de ciboule.",
              "ingredients": [
                      {
                              "amount": "100 ml",
                              "item": "Huile de colza"
                      },
                      {
                              "amount": "Une petite poignée",
                              "item": "Ciboulette chinoise, ciselée"
                      },
                      {
                              "amount": "150 g",
                              "item": "Kimchi, haché"
                      },
                      {
                              "amount": "200 ml",
                              "item": "Jus de kimchi (saumure)"
                      },
                      {
                              "amount": "200 ml",
                              "item": "Eau"
                      },
                      {
                              "amount": "20 g",
                              "item": "Piment coréen en poudre (gochugaru)"
                      },
                      {
                              "amount": "1 paquet",
                              "item": "Nouilles ramen"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Ciboule, finement émincée"
                      },
                      {
                              "amount": "1",
                              "item": "Œuf mollet, coupé en deux"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile de colza dans une casserole à feu moyen. Ajoutez la ciboulette et le kimchi haché. Faites sauter 2 minutes.",
                      "Versez le jus de kimchi et l’eau. Incorporez le piment en poudre. Portez à ébullition, puis baissez le feu et laissez frémir 5 minutes.",
                      "Plongez les nouilles dans le bouillon et laissez cuire 58 secondes.",
                      "Versez dans un bol et garnissez de ciboule et de l’œuf mollet."
              ],
              "servingTips": [
                      "Les nouilles longues et les feuilles entières de kimchi présentent un véritable risque d’étouffement — telle qu’écrite, cette recette doit rester réservée au niveau 7 (facile à mâcher) ou à un régime sans restriction.",
                      "Si vous l’adaptez vers le bas, coupez les nouilles cuites en tronçons de 3 à 5 cm avec des ciseaux de cuisine directement dans le bol, et hachez finement le kimchi avant de l’ajouter.",
                      "Faites cuire l’œuf entièrement plutôt que mollet, et coupez-le en petits dés, pour qui a besoin d’une texture plus ferme et moins coulante.",
                      "Le gochugaru pique vraiment — commencez en dessous de la quantité indiquée et ajustez au goût."
              ],
              "dietaryNotes": "Contient du gluten (nouilles ramen) et de l’œuf. Des nouilles ramen sans gluten peuvent être substituées.",
              "nutrition": {
                      "basis": "Selon le tableau nutritionnel de la recette source (le nombre de portions couvertes n’y est pas précisé).",
                      "flag": "le kimchi, sa saumure et le gochugaru sont tous salés — si le sodium est une préoccupation, rincez légèrement le kimchi et utilisez une base d’assaisonnement ramen moins salée."
              }
      },
      "korean-soft-tofu-soup": {
              "title": "Soupe coréenne au tofu soyeux (sundubu-jjigae)",
              "description": "Un ragoût coréen réconfortant et relevé, construit autour d’un tofu très tendre, mijoté avec des légumes fondants et un œuf tout juste pris — modulable et infiniment réconfortant.",
              "ingredients": [
                      {
                              "amount": "Environ 3 tiges",
                              "item": "Ciboules",
                              "note": "Ciselées, blancs et verts séparés"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Gochugaru (piment coréen en poudre)",
                              "note": "Finement moulu"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Huile de sésame"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Eau"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sauce de poisson"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sucre"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Aubergine, pelée et coupée en petits dés",
                              "note": "Le pelage compte — la peau reste coriace et filandreuse quelle que soit la durée de cuisson"
                      },
                      {
                              "amount": "2 pieds",
                              "item": "Pak choï nain, finement ciselé",
                              "note": "Hachez particulièrement fin les côtes blanches fibreuses"
                      },
                      {
                              "amount": "1 barquette",
                              "item": "Tofu mou ou soyeux",
                              "note": "Écrasé à la taille de morceaux souhaitée"
                      },
                      {
                              "amount": "1",
                              "item": "Œuf",
                              "note": "Facultatif — cuisez jusqu’à ce que le jaune soit ferme, non coulant"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile de sésame dans un pot en pierre coréen (ou une casserole) à feu moyen.",
                      "Une fois l’huile chaude, ajoutez l’ail, les blancs de ciboule et le gochugaru. Faites revenir jusqu’à ce que le mélange embaume et que le piment soit torréfié.",
                      "Ajoutez l’eau et portez à ébullition. Ramenez ensuite à frémissement (feu doux à moyen) et incorporez le sucre et la sauce de poisson.",
                      "Ajoutez le pak choï et l’aubergine. Laissez cuire jusqu’à ce qu’ils soient parfaitement fondants, environ 5 minutes — plus que les 2 minutes d’une version classique, car il leur faut céder sous la fourchette plutôt que rester croquants.",
                      "Ajoutez le tofu mou. C’est le moment agréable : écrasez-le à la cuillère à la taille de morceaux souhaitée.",
                      "Si vous utilisez un œuf, cassez-le au centre du pot et couvrez. Laissez cuire 5 à 6 minutes à la vapeur, jusqu’à ce que le blanc et le jaune soient entièrement pris — un jaune coulant fluidifie le bouillon de façon imprévisible pendant le repas, alors cuisez-le à cœur et mélangez-le.",
                      "Parsemez du vert de ciboule restant et dégustez."
              ],
              "servingTips": [
                      "Cette version laisse de côté les champignons enoki d’un sundubu-jjigae traditionnel. Leurs longs filaments ne se défont pas en bouche et ne peuvent pas être raccourcis dans le pot : c’est le seul ingrédient qu’il valait mieux retirer plutôt qu’adapter.",
                      "L’aubergine est pelée et l’œuf cuit à cœur pour la même raison : la peau d’aubergine reste coriace et filandreuse quelle que soit la cuisson, et un jaune coulant fluidifie le bouillon pendant que vous mangez.",
                      "Pour un niveau de texture inférieur, écrasez le tofu jusqu’à le fondre dans le bouillon et hachez le pak choï plus fin encore. Pour une version mixée, passez la soupe finie au mixeur jusqu’à ce qu’elle soit parfaitement lisse.",
                      "Allégez le gochugaru pour les personnes sensibles au piquant — la chaleur monte vite dans ce bouillon."
              ],
              "dietaryNotes": "Contient de la sauce de poisson et de l’œuf. Naturellement sans gluten ; vérifiez la marque de gochugaru si un sans-gluten strict est nécessaire.",
              "nutrition": {
                      "basis": "Selon le calculateur nutritionnel de la recette (2 portions de 1,5 tasse chacune). La recette elle-même en donne environ 4.",
                      "flag": "à 599 mg de sodium, et avec une sauce de poisson et un gochugaru salés par nature, utilisez une sauce de poisson pauvre en sel et goûtez avant d’ajouter du sel."
              }
      },
      "lamb-stew-tomatoes": {
              "title": "Ragoût d’agneau aux tomates",
              "description": "Un ragoût d’agneau généreux et épicé, avec des morceaux fondants dans un bouillon de tomate riche — mijoté longuement jusqu’à ce que la viande se défasse.",
              "ingredients": [
                      {
                              "amount": "900 g",
                              "item": "Gigot d’agneau désossé",
                              "note": "Coupé en cubes de 2,5 cm. Insistez sur le désossé : des éclats d’os sont difficiles à repérer dans une sauce tomate foncée"
                      },
                      {
                              "amount": "1 boîte (800 g)",
                              "item": "Tomates concassées ou entières"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Oignon, émincé en julienne"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail frais, écrasé"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Ail en poudre"
                      },
                      {
                              "amount": "4 c. à soupe",
                              "item": "Piment de Cayenne",
                              "note": "À ajuster selon le goût"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Sel"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Poivre noir"
                      },
                      {
                              "amount": "10 ml",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "200 ml",
                              "item": "Bouillon (tout type)",
                              "note": "De l’eau convient aussi"
                      }
              ],
              "instructions": [
                      "Coupez l’agneau en cubes de 2,5 cm en dégraissant si nécessaire. Des cubes plus petits que pour un ragoût ordinaire : ils braisent plus uniformément jusqu’à être fondants, et chaque morceau est déjà d’une taille gérable une fois cuit.",
                      "Dans un bol, mélangez l’ail en poudre, le poivre, le sel et le piment de Cayenne. Ajoutez l’huile d’olive et remuez jusqu’à obtenir une pâte lisse.",
                      "Enduisez généreusement tous les morceaux d’agneau de cette pâte, en veillant à ce qu’ils soient uniformément couverts. Réservez-en un peu si besoin.",
                      "Écrasez les trois gousses d’ail. Frottez-en la moitié sur les morceaux d’agneau et gardez l’autre moitié pour la cuisson.",
                      "Émincez l’oignon en julienne. Mélangez-le au reste d’ail écrasé et réservez.",
                      "Faites chauffer une grande cocotte à feu vif. Saisissez tous les morceaux d’agneau sur toutes leurs faces jusqu’à ce qu’ils soient bien dorés. Procédez en plusieurs fois pour ne pas surcharger la cocotte. Réservez.",
                      "Dans la même cocotte, ajoutez les oignons et l’ail. Faites revenir environ 5 minutes, jusqu’à ce qu’ils soient tendres et légèrement caramélisés.",
                      "Remettez l’agneau dans la cocotte. Ouvrez la boîte de tomates et ajoutez-les avec le bouillon. Couvrez et laissez cuire à feu doux 3 à 4 heures, ou enfournez à 190 °C pendant 2 à 4 heures.",
                      "L’agneau est prêt lorsqu’il est parfaitement fondant et se défait sans effort. Testez à la fourchette : la viande ne doit opposer aucune résistance.",
                      "Une fois fondant, défaites encore l’agneau à la fourchette directement dans la cocotte — au niveau 6, aucun morceau ne doit dépasser 1,5 cm, et il doit s’effondrer sous une légère pression.",
                      "Montez le feu et laissez réduire le bouillon jusqu’à ce qu’il épaississe et nappe bien la cuillère.",
                      "Servez chaud sur des pâtes ou avec du riz. L’agneau doit être assez tendre pour se manger avec un minimum de mastication."
              ],
              "servingTips": [
                      "L’agneau est prêt lorsqu’une fourchette défait la viande sans aucune résistance — vérifiez plusieurs morceaux pour vous assurer d’une tendreté homogène.",
                      "En cas de difficultés de déglutition, coupez l’agneau cuit en très petits morceaux ou écrasez-le légèrement avec la sauce.",
                      "La sauce doit être assez épaisse pour napper une cuillère — ajustez en laissant réduire plus longtemps ou en ajoutant du liquide.",
                      "Ce ragoût se conserve bien jusqu’à 3 jours au réfrigérateur, et ses saveurs continuent de se développer."
              ],
              "dietaryNotes": "Sans gluten. Réduisez le piment de Cayenne pour atténuer le piquant. Servez avec du riz ou des pâtes pour l’apport en glucides. Extrêmement riche en sodium tel qu’indiqué — voir la note nutritionnelle ci-dessus.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions, en comptant la totalité du mélange d’épices puisqu’il est appliqué directement sur la viande. Il s’agit d’une estimation, non d’une analyse en laboratoire.",
                      "flag": "les 3 cuillères à soupe de sel du mélange d’épices représentent environ 5 300 mg par portion — plus du double de la limite quotidienne d’un adulte. Réduisez le sel à environ 1 cuillère à café au total et assaisonnez plutôt en fin de cuisson ; la recette fonctionne toujours, et c’est le changement le plus important à faire avant de la servir à une personne suivant un régime pauvre en sel."
              }
      },
      "lemon-posset": {
              "title": "Posset au citron",
              "description": "De la crème et du sucre portés brièvement à ébullition, puis pris par le jus de citron en un dessert lisse à la cuillère. Trois ingrédients, ni œufs ni gélatine.",
              "ingredients": [
                      {
                              "amount": "450 ml",
                              "item": "Crème épaisse"
                      },
                      {
                              "amount": "110 g",
                              "item": "Sucre en poudre fin"
                      },
                      {
                              "amount": "75 ml",
                              "item": "Jus de citron frais",
                              "note": "Environ 2 citrons, filtré"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Zeste de citron finement râpé",
                              "note": "Facultatif ; retiré ensuite au tamis"
                      }
              ],
              "instructions": [
                      "Mettez la crème, le sucre et le zeste dans une casserole et portez doucement à ébullition en remuant jusqu’à dissolution du sucre.",
                      "Laissez bouillonner régulièrement 3 minutes. Surveillez : la crème peut monter très vite.",
                      "Retirez du feu et incorporez le jus de citron. Le mélange épaissit légèrement aussitôt.",
                      "Versez-le à travers un tamis fin dans un pichet, pour qu’aucun zeste ne passe dans le dessert.",
                      "Répartissez dans de petits verres ou ramequins et réfrigérez au moins 3 heures, jusqu’à ce qu’il soit pris.",
                      "Vérifiez à la cuillère : il doit garder sa forme, glisser facilement quand on incline la cuillère et laisser peu de traces. Un posset trop ferme s’assouplit avec une cuillerée de crème."
              ],
              "servingTips": [
                      "Un posset prend grâce à l’acidité du citron qui épaissit la crème, pas grâce à la gélatine. Les desserts à la gélatine fondent en bouche en un liquide fluide, ce qui est risqué pour qui boit des liquides épaissis ; le posset, non.",
                      "Filtrer le zeste est le seul vrai changement par rapport au classique. Les lanières de zeste sont des morceaux fermes et fibreux dans un dessert lisse.",
                      "Servez-le nature, comme sur la photo. Les sablés, fruits rouges et fruits secs grillés qui accompagnent habituellement le posset ne conviennent pas au niveau 4.",
                      "Il est très riche. De petites portions, une tasse à expresso par exemple, conviennent mieux à beaucoup de personnes."
              ],
              "dietaryNotes": "Végétarien et sans gluten. Contient des produits laitiers. Riche en matières grasses, ce qui est utile pour qui a besoin de plus de calories en petite quantité.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "lobster-bisque": {
              "title": "Bisque de homard",
              "description": "Une bisque de crustacés classique et crémeuse, montée sur un fumet de homard maison et mixée jusqu’à ce qu’il ne reste plus rien à mâcher.",
              "ingredients": [
                      {
                              "amount": "4 c. à soupe",
                              "item": "Beurre"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Oignon jaune, en dés"
                      },
                      {
                              "amount": "5 branches",
                              "item": "Céleri, en dés"
                      },
                      {
                              "amount": "3 moyennes",
                              "item": "Carottes, en dés"
                      },
                      {
                              "amount": "1 gousse",
                              "item": "Ail, hachée"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre blanc"
                      },
                      {
                              "amount": "1 brin",
                              "item": "Estragon frais",
                              "note": "Ou 3/4 c. à café séché"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Concentré de tomate"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Paprika"
                      },
                      {
                              "amount": "1/8 c. à café",
                              "item": "Piment de Cayenne"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Farine de blé"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Vin blanc sec"
                      },
                      {
                              "amount": "1/3 tasse",
                              "item": "Xérès sec ou crème de xérès"
                      },
                      {
                              "amount": "6 tasses",
                              "item": "Fumet de homard ou de crustacés",
                              "note": "À préparer ci-dessous, ou du commerce"
                      },
                      {
                              "amount": "1 brin",
                              "item": "Thym frais",
                              "note": "Ou 1/4 c. à café séché"
                      },
                      {
                              "amount": "1",
                              "item": "Feuille de laurier"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Crème entière"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Vinaigre de xérès",
                              "note": "Ou vinaigre de vin rouge ou blanc"
                      },
                      {
                              "amount": "300 g",
                              "item": "Chair de homard cuite",
                              "note": "Lisez le premier conseil de service avant de l’ajouter dans le bol"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Ciboulette ciselée",
                              "note": "Garniture — ne convient pas au niveau 3"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Oignon, coupé en deux",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "2 branches",
                              "item": "Céleri, coupées en deux",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "1",
                              "item": "Carotte, coupée en deux",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail, écrasées",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "5",
                              "item": "Grains de poivre",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "4 brins",
                              "item": "Thym",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "2",
                              "item": "Feuilles de laurier",
                              "note": "Pour le fumet"
                      },
                      {
                              "amount": "Autant que possible",
                              "item": "Carapaces de homard, de crevette ou de crabe",
                              "note": "Pour le fumet — plus il y en a, mieux c’est"
                      },
                      {
                              "amount": "Pour couvrir",
                              "item": "Eau",
                              "note": "Pour le fumet"
                      }
              ],
              "instructions": [
                      "Faites fondre le beurre dans une grande cocotte à fond épais, à feu moyen.",
                      "Ajoutez l’oignon, le céleri, les carottes et l’ail. Salez et poivrez au poivre blanc, puis faites cuire en remuant souvent, jusqu’à ce que les légumes soient tendres sans colorer, environ 8 minutes.",
                      "Ajoutez l’estragon, le concentré de tomate, le piment de Cayenne et le paprika, puis mélangez jusqu’à ce que le concentré soit bien dispersé.",
                      "Ajoutez la farine et mélangez jusqu’à incorporation.",
                      "Ajoutez le vin blanc et le xérès, montez à feu moyen-vif et remuez jusqu’à absorption du liquide.",
                      "Ajoutez le fumet, le thym et le laurier. Salez et poivrez, puis couvrez et laissez mijoter jusqu’à ce que les légumes soient parfaitement fondants, environ 20 minutes.",
                      "Retirez le brin de thym et le laurier, puis mixez la soupe jusqu’à ce qu’elle soit totalement lisse, au mixeur plongeant ou par fournées au blender.",
                      "Continuez jusqu’à ce qu’il ne reste plus aucun grumeau ni la moindre granulosité. Cela peut prendre bien plus longtemps que prévu. Si le mixeur n’y parvient pas, passez la soupe au tamis fin.",
                      "Remettez la soupe à feu doux-moyen. Incorporez la crème et le vinaigre de xérès.",
                      "Goûtez et rectifiez l’assaisonnement.",
                      "Servez. Au niveau 3, la bisque va seule dans le bol — lisez le premier conseil de service avant d’ajouter chair de homard ou ciboulette.",
                      "Pour préparer le fumet vous-même, mettez l’oignon, le céleri et la carotte coupés en deux, l’ail écrasé, les grains de poivre, le thym, les feuilles de laurier et les carapaces dans un grand faitout. Tassez pour combler les vides.",
                      "Couvrez d’eau et portez à ébullition, puis baissez à frémissement doux et laissez cuire 20 à 30 minutes.",
                      "Filtrez. Le rendement varie. Le fumet se conserve jusqu’à 6 mois au congélateur."
              ],
              "servingTips": [
                      "La bisque elle-même est de niveau 3 une fois mixée, mais la chair de homard et la ciboulette dont on la finit habituellement ne le sont pas. Des morceaux de chair dans une soupe lisse constituent une consistance mixte, parmi les plus risquées à avaler. Au niveau 3, laissez les deux hors du bol, ou mixez la chair de homard avec la soupe à l’étape 7 pour qu’elle passe au mixeur avec le reste.",
                      "L’étape 8 est celle qui décide si ce plat est de niveau 3 ou non. Les crustacés et le céleri laissent des fibres qu’un mixage rapide ne brise pas. S’il reste la moindre granulosité sur la langue, passez au tamis.",
                      "Filtrez après le mixage même si la soupe paraît lisse. Les éclats de carapace passent facilement inaperçus dans une soupe opaque et ne se détectent qu’une fois en bouche.",
                      "Elle épaissit en refroidissant, puis encore au réfrigérateur. Le niveau 3 doit encore couler de la cuillère : détendez-la avec un peu de fumet ou de lait au réchauffage et revérifiez avant de servir."
              ],
              "dietaryNotes": "Contient des crustacés et des produits laitiers. Contient du gluten tel qu’indiqué ; la farine peut être remplacée par de la fécule de maïs. Les valeurs fournies indiquent également 14 g d’acides gras saturés, 3 g de fibres, 6 g de sucres et 687 mg de potassium.",
              "nutrition": {
                      "basis": "Par portion, telle que fournie avec la recette. Elle en donne 6, et la valeur inclut la chair de homard.",
                      "flag": "à 1 146 mg par portion, c’est environ la moitié de la limite quotidienne d’un adulte, et un fumet de crustacés du commerce fera généralement monter ce chiffre. Utilisez un fumet pauvre en sel ou maison, et assaisonnez en fin de cuisson, une fois la soupe réduite."
              }
      },
      "mango-jam-with-yogurt": {
              "title": "Confiture de mangue au yaourt",
              "description": "Une confiture de mangue lisse et naturellement sucrée, mélangée à un yaourt crémeux — une cuillerée lumineuse, en dessert ou en collation.",
              "ingredients": [
                      {
                              "amount": "2 tasses",
                              "item": "Mangue fraîche, coupée en morceaux"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Sucre"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Jus de citron"
                      },
                      {
                              "amount": "Facultatif",
                              "item": "Une pincée de sel ou 1/4 c. à café d’extrait de vanille",
                              "note": "Pour plus de profondeur"
                      },
                      {
                              "amount": "Pour servir",
                              "item": "Yaourt nature"
                      }
              ],
              "instructions": [
                      "Mettez la mangue dans une casserole à feu moyen. Faites cuire 5 à 7 minutes jusqu’à ce qu’elle soit tendre, en remuant de temps en temps. Écrasez-la à la cuillère ou au presse-purée jusqu’à obtenir une pulpe bien fondante.",
                      "Ajoutez le sucre et le jus de citron (ainsi que le sel ou la vanille, le cas échéant). Mélangez bien.",
                      "Laissez mijoter à feu doux 15 à 20 minutes en remuant souvent, jusqu’à consistance de confiture. Elle est prête lorsqu’elle tient sa forme sur une cuillère ou une assiette froide.",
                      "Laissez refroidir complètement. Transvasez dans un bocal propre et conservez au réfrigérateur.",
                      "Mélangez une cuillerée à un pot de yaourt et dégustez."
              ],
              "servingTips": [
                      "Écrasez soigneusement la mangue à l’étape 1 : les fibres filandreuses près du noyau sont le principal risque de texture ici, vérifiez leur absence avant de servir.",
                      "Pour une texture de niveau 3, parfaitement lisse et versable, mixez la confiture finie avant de l’incorporer au yaourt.",
                      "Pour les régimes à texture modifiée, choisissez un yaourt lisse et non sucré, sans morceaux de fruits ni granola.",
                      "La confiture se conserve environ deux semaines au réfrigérateur — préparez-en une fournée à l’avance et portionnez-la."
              ],
              "dietaryNotes": "Naturellement sans gluten et végétarienne. Choisissez un yaourt végétal pour rendre l’ensemble sans produits laitiers.",
              "nutrition": {
                      "basis": "Par portion de confiture de mangue seule (le yaourt qui l’accompagne n’est pas compté)."
              }
      },
      "mango-lassi": {
              "title": "Lassi à la mangue",
              "description": "De la mangue bien mûre mixée avec du yaourt et une pointe de cardamome, puis filtrée pour ne garder que la boisson. Assez épais pour ralentir, assez fluide pour se boire.",
              "ingredients": [
                      {
                              "amount": "250 g",
                              "item": "Chair de mangue mûre",
                              "note": "Environ 1 grosse mangue, ou de la pulpe d’Alphonso en conserve"
                      },
                      {
                              "amount": "250 g",
                              "item": "Yaourt nature au lait entier",
                              "note": "Pas de yaourt grec ; voir les conseils de service"
                      },
                      {
                              "amount": "80 ml",
                              "item": "Lait froid",
                              "note": "Et un peu plus pour ajuster"
                      },
                      {
                              "amount": "1 à 2 c. à café",
                              "item": "Sucre ou miel",
                              "note": "Selon le goût ; une mangue mûre peut s’en passer"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Cardamome moulue"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Sel"
                      }
              ],
              "instructions": [
                      "Mettez la mangue, le yaourt, le lait, le sucre, la cardamome et le sel dans un blender. Mixez à pleine vitesse pendant une bonne minute, jusqu’à ce qu’il ne reste ni fibre ni morceau de mangue visible.",
                      "Versez à travers une passoire fine en pressant avec une cuillère. Les fibres de mangue s’enroulent autour de la lame au lieu d’être coupées, et c’est la passoire qui les retient.",
                      "Réfrigérez 20 minutes. Le lassi épaissit légèrement en refroidissant.",
                      "Remuez, puis vérifiez avec le test d’écoulement IDDSI à la température de service : au bout de 10 secondes, il doit rester entre 4 et 8 ml dans une seringue de 10 ml. Ajoutez du lait cuillère par cuillère s’il est trop épais ; s’il est trop fluide, suivez le mode d’emploi de l’épaississant prescrit.",
                      "Servez dans un verre, sans glaçons, sans fruits secs ni safran."
              ],
              "servingTips": [
                      "Préparé ainsi, un lassi arrive souvent tout seul près du niveau 2, car le yaourt et la mangue mûre sont naturellement épais. Près n’est pas la même chose que testé : faites le test d’écoulement à chaque fois, car mangues et yaourts varient beaucoup.",
                      "Le yaourt grec et le caillé égoutté rendent la boisson bien plus épaisse et un peu granuleuse. Ils peuvent la faire passer du niveau 2 vers le niveau 3, ce qui ne convient que si c’est le niveau 3 qui a été prescrit.",
                      "La photo le montre avec une paille. Servez-le dans un verre, sauf si une paille a été recommandée pour la personne qui boit : la paille change la vitesse et la quantité de chaque gorgée. Supprimez aussi toute garniture.",
                      "Les glaçons diluent la boisson en fondant et la rendent plus fluide dans le verre qu’au moment du test. Réfrigérez-la plutôt."
              ],
              "dietaryNotes": "Végétarien et naturellement sans gluten. Contient des produits laitiers ; un yaourt végétal épais et du lait d’avoine conviennent, mais testez le résultat, car les yaourts végétaux s’écoulent différemment.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "mapo-tofu": {
              "title": "Mapo tofu",
              "description": "Des cubes de tofu soyeux mijotés dans une sauce relevée avec du porc finement haché — un classique de semaine, naturellement doux en bouche.",
              "ingredients": [
                      {
                              "amount": "90 g",
                              "item": "Porc haché"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "1 barquette",
                              "item": "Tofu mou",
                              "note": "Coupé en petits cubes d’environ 1,2 cm, ou écrasé dans la sauce pour une texture plus souple"
                      },
                      {
                              "amount": "1 sachet",
                              "item": "Sauce mapo tofu du commerce"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Ciboule, finement ciselée"
                      }
              ],
              "instructions": [
                      "Faites chauffer un peu d’huile dans un wok et faites revenir l’ail jusqu’à ce qu’il embaume.",
                      "Ajoutez le porc haché et faites-le cuire en l’émiettant, jusqu’à ce qu’il soit presque cuit.",
                      "Ouvrez la sauce mapo tofu et mélangez-la au porc haché jusqu’à cuisson complète.",
                      "Ajoutez le tofu mou et laissez cuire doucement à feu doux, jusqu’à ce que la sauce épaississe et que le tofu soit chaud et fondant.",
                      "Parsemez de ciboule et servez avec du riz chaud."
              ],
              "servingTips": [
                      "Le porc haché et le tofu mou sont déjà naturellement tendres : tel qu’écrit, c’est l’un des plats salés les plus doux de cette collection.",
                      "Coupez le tofu en cubes plus petits, ou écrasez-le délicatement dans la sauce, pour rapprocher la texture du niveau 4.",
                      "Lisez l’étiquette du sachet de sauce : ces préparations sont souvent riches en sodium, et certaines contiennent une pâte de fèves fermentées qui peut être très relevée.",
                      "Servez sur du riz nature bien cuit, ou sur de la purée de pommes de terre plutôt que du riz pour qui a besoin d’une base encore plus souple."
              ],
              "dietaryNotes": "Contient du soja et du porc. Les valeurs ci-dessus sont estimées à partir des ingrédients, la recette source n’en fournissant pas — elles varieront beaucoup selon la sauce du commerce utilisée.",
              "nutrition": {
                      "basis": "Estimé pour 4 portions, en supposant une barquette de 300 g de tofu mou et un sachet de sauce mapo tofu d’environ 60 g. Le riz d’accompagnement n’est pas compté. Le sachet de sauce est la principale inconnue : lisez son étiquette, les marques varient beaucoup.",
                      "flag": "environ 600 mg par portion, presque entièrement dus au sachet de sauce du commerce. Les marques varient beaucoup — lisez l’étiquette et n’utilisez pas tout le sachet si le sodium est une préoccupation."
              }
      },
      "pasta-bolognese": {
              "title": "Bolognaise aux pâtes à potage",
              "description": "Un ragù mijoté à la façon de Bologne, avec lait, vin et tomate, servi sur de minuscules pâtes étoiles plutôt que des tagliatelles, pour que tout le plat soit haché et moelleux.",
              "ingredients": [
                      {
                              "amount": "1 c. à soupe",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "30 g",
                              "item": "Beurre"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon, très finement haché"
                      },
                      {
                              "amount": "1 branche",
                              "item": "Céleri, épluché et très finement haché"
                      },
                      {
                              "amount": "1 petite",
                              "item": "Carotte, finement râpée"
                      },
                      {
                              "amount": "500 g",
                              "item": "Bœuf haché",
                              "note": "Pas trop maigre"
                      },
                      {
                              "amount": "250 ml",
                              "item": "Lait entier"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Noix de muscade fraîchement râpée"
                      },
                      {
                              "amount": "250 ml",
                              "item": "Vin blanc sec",
                              "note": "Ou davantage de bouillon"
                      },
                      {
                              "amount": "400 g",
                              "item": "Passata",
                              "note": "Coulis de tomates tamisé"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "300 g",
                              "item": "Pastina ou stelline",
                              "note": "Pâtes de 4 mm au plus"
                      },
                      {
                              "amount": "Pour servir",
                              "item": "Parmesan finement râpé"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile et le beurre dans une cocotte. Faites cuire doucement l’oignon, le céleri et la carotte 10 minutes, jusqu’à ce qu’ils soient complètement tendres.",
                      "Ajoutez le bœuf et une pincée de sel et faites cuire en l’émiettant à la cuillère, jusqu’à ce qu’il ait perdu sa couleur crue.",
                      "Ajoutez le lait et la muscade et laissez frémir en remuant de temps en temps, jusqu’à ce que le lait se soit entièrement évaporé.",
                      "Ajoutez le vin et laissez frémir jusqu’à évaporation, puis incorporez la passata.",
                      "Laissez mijoter à feu très doux, à découvert, 2 h 30 à 3 heures, en remuant de temps en temps et en ajoutant un peu d’eau si ça attache. La sauce doit finir épaisse, sans liquide qui se sépare.",
                      "Passez la sauce au robot par brèves impulsions, jusqu’à ce qu’aucun morceau de viande ne dépasse 4 mm.",
                      "Faites cuire la pastina dans de l’eau salée 2 minutes de plus que l’indique le paquet, jusqu’à ce qu’elle soit très tendre. Égouttez en gardant une tasse d’eau de cuisson.",
                      "Mélangez les pâtes à la sauce avec assez d’eau de cuisson pour que ce soit moelleux. Terminez avec un peu de parmesan très finement râpé."
              ],
              "servingTips": [
                      "La photo montre la sauce sur des spaghettis. Les pâtes longues, spaghettis ou tagliatelles classiques, sont classées niveau 7. La pastina mesure déjà moins de 4 mm : elle répond au niveau 5 sans rien couper.",
                      "Le lait figure dans la recette originale de Marcella Hazan comme ici. Il attendrit la viande avant l’ajout de la tomate, et c’est cette longue cuisson douce qui la rend assez tendre pour être hachée.",
                      "La sauce sortie de la cocotte contient encore des amas de plus de 4 mm. L’étape 6 s’en charge.",
                      "Les pâtes boivent la sauce en reposant. Ajoutez de l’eau de cuisson juste avant de servir pour que le plat reste moelleux."
              ],
              "dietaryNotes": "Contient du gluten et des produits laitiers. La pastina sans gluten se trouve facilement. L’alcool du vin s’évapore pendant la longue cuisson.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "peach-smoothie": {
              "title": "Smoothie à la pêche",
              "description": "Des pêches au sirop léger mixées avec du yaourt, du lait et de la vanille en une boisson soyeuse légèrement épaisse.",
              "ingredients": [
                      {
                              "amount": "1/2 tasse",
                              "item": "Pêches en conserve au jus, égouttées",
                              "note": "120 g"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Yaourt nature",
                              "note": "120 ml"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Lait",
                              "note": "120 ml"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Extrait de vanille"
                      },
                      {
                              "amount": "Selon les indications",
                              "item": "Épaississant du commerce",
                              "note": "Uniquement si nécessaire pour atteindre le niveau 2 prescrit"
                      }
              ],
              "instructions": [
                      "Mixez les pêches, le yaourt, le lait et la vanille jusqu’à obtenir une texture soyeuse.",
                      "Filtrez s’il reste des fibres.",
                      "Ajustez au niveau 2 prescrit avec de l’épaississant, en suivant les indications du produit.",
                      "Respectez le temps d’hydratation indiqué, remuez de nouveau et vérifiez la consistance avant de servir."
              ],
              "servingTips": [
                      "Le niveau 2 désigne l’épaisseur d’une boisson, pas la texture d’un aliment. La quantité d’épaississant dépend du produit utilisé et du niveau réellement prescrit : suivez les indications du fabricant plutôt qu’un nombre de cuillères fixe.",
                      "Laissez reposer le temps indiqué par l’épaississant avant de juger. La plupart continuent d’épaissir pendant plusieurs minutes, et une boisson qui paraît juste après le mélange peut être trop épaisse une fois à table.",
                      "Vérifiez la boisson finie avec le test d’écoulement IDDSI, à la température à laquelle elle sera servie. Réchauffer ou refroidir modifie son écoulement.",
                      "Filtrez avant d’épaissir. Les pépins, les peaux et les fibres de fruit sont la seule chose qu’un épaississant ne peut pas corriger."
              ],
              "dietaryNotes": "Contient des produits laitiers. Naturellement sans gluten. Des pêches au sirop augmenteront nettement la teneur en sucre.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, avec des pêches au jus plutôt qu’au sirop. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "poached-salmon": {
              "title": "Saumon poché, sauce à l’aneth",
              "description": "Du saumon poché doucement dans un court-bouillon parfumé pour qu’il reste moelleux et s’effeuille au moindre contact, avec une sauce épaisse et lisse au yaourt et à l’aneth.",
              "ingredients": [
                      {
                              "amount": "4 x 150 g",
                              "item": "Pavés de saumon sans peau",
                              "note": "Pris au centre, arêtes retirées"
                      },
                      {
                              "amount": "500 ml",
                              "item": "Eau"
                      },
                      {
                              "amount": "125 ml",
                              "item": "Vin blanc sec",
                              "note": "Ou davantage d’eau et un peu de citron"
                      },
                      {
                              "amount": "1/2",
                              "item": "Citron, en rondelles"
                      },
                      {
                              "amount": "1 petite",
                              "item": "Échalote, émincée"
                      },
                      {
                              "amount": "Quelques brins",
                              "item": "Aneth",
                              "note": "Pour le court-bouillon"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "200 g",
                              "item": "Yaourt grec",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Mayonnaise",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Aneth très finement haché",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Jus de citron",
                              "note": "Pour la sauce"
                      }
              ],
              "instructions": [
                      "Mettez l’eau, le vin, les rondelles de citron, l’échalote, les brins d’aneth et le sel dans une sauteuse large et peu profonde. Laissez frémir 5 minutes.",
                      "Baissez le feu jusqu’à ce que le liquide bouge à peine. Plongez-y le saumon ; ajoutez un peu d’eau chaude s’il n’est pas couvert.",
                      "Pochez 8 à 10 minutes sans laisser bouillonner, jusqu’à ce que le saumon soit opaque et s’effeuille sous la fourchette.",
                      "Pendant ce temps, mélangez le yaourt, la mayonnaise, l’aneth haché et le jus de citron.",
                      "Retirez le saumon et égouttez-le bien. Passez les doigts sur chaque morceau pour repérer les arêtes.",
                      "Séparez le poisson en morceaux de 1,5 cm au plus et nappez de sauce pour que chacun soit enrobé."
              ],
              "servingTips": [
                      "Le pochage est la cuisson la plus douce pour le poisson, et c’est tout l’intérêt : un saumon cuit fort devient sec et ferme et échoue au test de la fourchette. Si le liquide bouillonne, il est trop chaud.",
                      "La peau du saumon est caoutchouteuse et est supprimée. Les arêtes sont le plus grand danger : même les pavés vendus sans arêtes en ont souvent une ou deux.",
                      "La sauce a deux rôles. Elle apporte de l’humidité et tient les morceaux ensemble pour qu’ils ne s’éparpillent pas en bouche. Gardez-la épaisse : une sauce fluide forme une consistance mixte.",
                      "La pointe d’asperge de la photo est filandreuse et ne convient pas au niveau 6, et la sauce y est plus fluide que celle-ci. Servez avec une purée ou des carottes bien cuites coupées à la bonne taille."
              ],
              "dietaryNotes": "Contient du poisson, des produits laitiers et de l’œuf (mayonnaise). Naturellement sans gluten. Le saumon est une bonne source d’oméga-3 et de vitamine D.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "pot-roast": {
              "title": "Pot roast (bœuf braisé)",
              "description": "Du paleron de bœuf braisé lentement avec carottes et oignon jusqu’à se défaire, puis effiloché, coupé petit et servi dans sa propre sauce épaissie.",
              "ingredients": [
                      {
                              "amount": "1,5 kg",
                              "item": "Paleron de bœuf désossé"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Poivre noir"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Huile"
                      },
                      {
                              "amount": "2 moyens",
                              "item": "Oignons, émincés"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail, écrasées"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Concentré de tomate"
                      },
                      {
                              "amount": "250 ml",
                              "item": "Vin rouge",
                              "note": "Ou davantage de bouillon"
                      },
                      {
                              "amount": "500 ml",
                              "item": "Bouillon de bœuf pauvre en sel"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce Worcestershire"
                      },
                      {
                              "amount": "2 brins",
                              "item": "Thym"
                      },
                      {
                              "amount": "2",
                              "item": "Feuilles de laurier"
                      },
                      {
                              "amount": "4 moyennes",
                              "item": "Carottes, pelées et coupées en rondelles de 1,5 cm"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Fécule de maïs",
                              "note": "Délayée dans 3 c. à soupe d’eau froide"
                      }
              ],
              "instructions": [
                      "Préchauffez le four à 150 °C. Assaisonnez le bœuf de tous côtés avec le sel et le poivre.",
                      "Faites chauffer l’huile dans une cocotte et dorez bien le bœuf sur toutes ses faces, environ 10 minutes. Retirez-le.",
                      "Faites cuire les oignons dans la même cocotte 8 minutes jusqu’à ce qu’ils soient tendres. Ajoutez l’ail et le concentré de tomate 1 minute, puis versez le vin en grattant les sucs.",
                      "Ajoutez le bouillon, la sauce Worcestershire, le thym et le laurier, et remettez le bœuf. Couvrez et laissez braiser au four 2 h 30.",
                      "Disposez les carottes autour du bœuf et poursuivez la cuisson une heure, jusqu’à ce que la viande se défasse sous la fourchette et que les carottes s’écrasent facilement.",
                      "Retirez le bœuf et les carottes. Ôtez les herbes et dégraissez le liquide. Mixez le liquide avec les oignons, puis faites frémir 2 minutes avec la fécule délayée pour obtenir une sauce épaisse.",
                      "Effilochez le bœuf avec deux fourchettes en retirant nerfs et gras, puis coupez en travers des fibres pour qu’aucun filament ne dépasse 1,5 cm. Remettez le bœuf et les carottes dans la sauce.",
                      "Faites le test de la fourchette : bœuf et carotte doivent s’écraser sous la fourchette, et la sauce doit les enrober sans former de flaque."
              ],
              "servingTips": [
                      "Le pot roast convient bien au niveau 6, car le paleron ne devient vraiment tendre qu’après un long braisage lent. Le sortir trop tôt, quand il faut encore le tirer au lieu qu’il se défasse tout seul, le rend difficile à mâcher.",
                      "Les longs filaments de bœuf sont le danger, car les fibres courent sur toute la longueur de la viande. Couper en travers des filaments après les avoir effilochés est l’étape la plus importante.",
                      "Le jus sortant de la cocotte est fluide. Il est mixé avec les oignons et épaissi pour enrober la viande au lieu de couler, ce qui évite une consistance mixte.",
                      "Servez-le sur une purée lisse. Sur la photo, le bœuf est en gros morceaux dans une sauce fluide, avec de la ciboule et des champignons. Au niveau 6, le bœuf est effiloché et coupé à 1,5 cm, la sauce est épaissie, et les champignons et la ciboule sont supprimés."
              ],
              "dietaryNotes": "Sans produits laitiers. Naturellement sans gluten si la sauce Worcestershire l’est. L’alcool du vin s’évapore pendant le long braisage.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "potato-gnocchi": {
              "title": "Gnocchis de pommes de terre, sauce tomate",
              "description": "De légers gnocchis maison, coupés petits et cuits jusqu’à être tendres, puis enrobés d’une sauce lisse à la tomate et au beurre.",
              "ingredients": [
                      {
                              "amount": "900 g",
                              "item": "Pommes de terre farineuses",
                              "note": "Bintje ou russet, entières avec la peau"
                      },
                      {
                              "amount": "1",
                              "item": "Jaune d’œuf"
                      },
                      {
                              "amount": "150 g",
                              "item": "Farine",
                              "note": "Et un peu plus pour fariner ; le moins possible"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "400 g",
                              "item": "Passata",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "50 g",
                              "item": "Beurre",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "1/2",
                              "item": "Oignon, pelé et laissé entier",
                              "note": "Pour la sauce ; retiré avant de servir"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Sel",
                              "note": "Pour la sauce"
                      },
                      {
                              "amount": "Pour servir",
                              "item": "Parmesan finement râpé"
                      }
              ],
              "instructions": [
                      "Pour la sauce, mettez la passata, le beurre, le demi-oignon et le sel dans une casserole. Laissez frémir doucement 45 minutes en remuant de temps en temps, jusqu’à épaississement. Retirez l’oignon.",
                      "Faites bouillir les pommes de terre entières avec leur peau 30 à 40 minutes, jusqu’à ce qu’un couteau s’enfonce au centre sans résistance.",
                      "Pelez-les encore chaudes et passez-les au presse-purée ou au tamis sur un plan fariné. Laissez la vapeur s’échapper 5 minutes.",
                      "Ajoutez le jaune d’œuf, le sel et la plus grande partie de la farine, et rassemblez légèrement à la main, en n’ajoutant de farine que jusqu’à ce que la pâte ne colle plus. Ne la pétrissez pas.",
                      "Roulez en boudins de 1,5 cm d’épaisseur et coupez en morceaux de 1,5 cm. Laissez-les lisses plutôt que de les rayer à la fourchette.",
                      "Faites-les cuire par fournées dans une grande casserole d’eau salée. Quand ils remontent, comptez 1 minute de plus, puis retirez-les à l’écumoire.",
                      "Mettez-les dans la sauce et réchauffez doucement une minute, pour que chaque morceau soit enrobé.",
                      "Faites le test de la fourchette sur l’un d’eux : pressé à la fourchette, il doit s’écraser à plat sans reprendre sa forme."
              ],
              "servingTips": [
                      "Des gnocchis trop farinés deviennent lourds et collants. Une boulette collante colle en bouche et ne s’écrase pas sous la fourchette. N’ajoutez de farine que jusqu’à ce que la pâte se tienne.",
                      "Les gnocchis du commerce sont généralement plus fermes et plus gros, souvent 2,5 cm ou plus. Si vous les utilisez, coupez-les en deux et prolongez la cuisson d’une ou deux minutes.",
                      "La passata est déjà lisse et l’oignon est retiré entier : la sauce ne contient donc aucun morceau. C’est pourquoi on utilise cette sauce ici plutôt qu’une sauce à la tomate fraîche en morceaux.",
                      "Un parmesan très finement râpé fond dans la sauce. Les copeaux et le râpé épais, non : évitez-les. Supprimez les billes de mozzarella et les feuilles de basilic de la photo : la mozzarella fondue devient filante."
              ],
              "dietaryNotes": "Végétarien. Contient du gluten, de l’œuf et des produits laitiers. La sauce tomate est la célèbre sauce au beurre et à l’oignon de Marcella Hazan.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "pumpkin-soup": {
              "title": "Velouté de potiron",
              "description": "De la purée de potiron détendue au bouillon et à la crème, réchauffée avec de la cannelle, puis mixée jusqu’à être parfaitement lisse.",
              "ingredients": [
                      {
                              "amount": "1 tasse",
                              "item": "Purée de potiron",
                              "note": "240 g"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Bouillon pauvre en sel",
                              "note": "180 ml"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Crème",
                              "note": "60 ml"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Cannelle"
                      },
                      {
                              "amount": "Une pincée",
                              "item": "Sel"
                      },
                      {
                              "amount": "Selon les indications",
                              "item": "Épaississant du commerce",
                              "note": "Uniquement si nécessaire pour atteindre le niveau 3 prescrit"
                      }
              ],
              "instructions": [
                      "Réunissez le potiron, le bouillon, la crème et les assaisonnements dans une casserole.",
                      "Chauffez doucement 5 à 7 minutes en remuant souvent.",
                      "Mixez jusqu’à obtenir une texture parfaitement lisse.",
                      "N’ajustez la consistance avec de l’épaississant que selon les indications, pour le niveau 3 prescrit.",
                      "Vérifiez la texture finale avant de servir."
              ],
              "servingTips": [
                      "Utilisez de la purée, et non une garniture à tarte en conserve. Celle-ci est déjà sucrée et épicée, et prend beaucoup plus épais, ce qui ferait dépasser le niveau 3.",
                      "Les graines grillées dont on garnit habituellement ce velouté ne conviennent à aucun des niveaux de texture de ce site. Laissez-les de côté.",
                      "L’épaississant est un dernier recours, pas un ingrédient. Mixez et filtrez d’abord, puis n’en ajoutez que si la soupe reste plus fluide que le niveau prescrit, en suivant les indications du produit.",
                      "Le velouté épaissit nettement en refroidissant. Le niveau 3 doit encore couler de la cuillère : revérifiez une fois à température de service plutôt qu’à la sortie du feu."
              ],
              "dietaryNotes": "Contient des produits laitiers. Naturellement sans gluten si le bouillon l’est. Utilisez une crème végétale et un bouillon de légumes pour une version sans produits laitiers.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, avec de la purée de potiron non sucrée et un bouillon pauvre en sel. Le document source ne fournissait aucune valeur nutritionnelle : il s’agit donc d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "ratatouille": {
              "title": "Ratatouille",
              "description": "Le ragoût de légumes provençal, avec aubergine, courgette et poivrons pelés, coupés en petits dés et mijotés jusqu’à s’écraser à la fourchette.",
              "ingredients": [
                      {
                              "amount": "4 c. à soupe",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Oignon, finement haché"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail, râpé"
                      },
                      {
                              "amount": "1 moyenne",
                              "item": "Aubergine, pelée et coupée en dés de 1 cm"
                      },
                      {
                              "amount": "2 moyennes",
                              "item": "Courgettes, pelées et coupées en dés de 1 cm"
                      },
                      {
                              "amount": "2",
                              "item": "Poivrons rouges",
                              "note": "Grillés et pelés ; voir l’étape 1"
                      },
                      {
                              "amount": "400 g",
                              "item": "Tomates pelées en conserve",
                              "note": "Passées au tamis"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Thym séché"
                      },
                      {
                              "amount": "1",
                              "item": "Feuille de laurier"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "Quelques",
                              "item": "Feuilles de basilic",
                              "note": "Déchirées, cuites puis retirées"
                      }
              ],
              "instructions": [
                      "Grillez les poivrons sous le gril très chaud ou sur une flamme de gaz jusqu’à ce que la peau soit noircie de tous côtés. Mettez-les 10 minutes dans un saladier couvert, puis pelez-les, épépinez-les et coupez la chair en dés de 1 cm.",
                      "Faites chauffer la moitié de l’huile dans une sauteuse. Faites cuire l’aubergine 10 minutes en remuant, jusqu’à ce qu’elle soit tendre. Réservez-la.",
                      "Ajoutez le reste de l’huile et l’oignon et faites cuire doucement 10 minutes jusqu’à ce qu’il soit très tendre, puis ajoutez l’ail et la courgette et poursuivez 5 minutes.",
                      "Ajoutez les tomates tamisées, les poivrons, l’aubergine, le thym, le laurier, le basilic et le sel.",
                      "Couvrez et laissez mijoter doucement 30 minutes en remuant de temps en temps, jusqu’à ce que chaque morceau de légume s’écrase facilement à la fourchette.",
                      "Retirez le laurier et le basilic. Laissez frémir quelques minutes à découvert s’il reste du liquide fluide dans la sauteuse : la sauce doit enrober les légumes, pas former une flaque autour."
              ],
              "servingTips": [
                      "La ratatouille est déjà tendre, mais la peau de l’aubergine, de la courgette, du poivron et de la tomate ne l’est pas. Elle reste dure quelle que soit la cuisson et se détache en fines pellicules. Tout peler est le changement principal, et la raison pour laquelle ce plat atteint le niveau 6.",
                      "Coupez les légumes en dés de 1 cm avant cuisson. Ils ramollissent et s’étalent un peu, et finissent près de la limite de 1,5 cm du niveau 6.",
                      "Un jus fluide se forme autour de la ratatouille si on ne la fait pas réduire. C’est une consistance mixte : faites-la cuire jusqu’à ce que la sauce enrobe les morceaux.",
                      "La photo montre la version en tranches superposées, avec toutes les peaux. Cette recette est le ragoût en dés, et supprime les olives, pignons et feuilles d’herbes entières souvent ajoutés. Le basilic cuit avec les légumes pour le parfum, puis il est retiré."
              ],
              "dietaryNotes": "Végétalienne, sans produits laitiers et sans gluten. Excellente servie à température ambiante, ce qui permet aussi de vérifier plus facilement la texture avant de servir.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "red-braised-pork-belly": {
              "title": "Poitrine de porc braisée au caramel et au soja",
              "description": "De la poitrine de porc braisée au caramel et au soja jusqu’à ce que le maigre se défasse sous une baguette, puis hachée fin et remise dans sa propre sauce brillante.",
              "ingredients": [
                      {
                              "amount": "700 g",
                              "item": "Poitrine de porc, sans couenne, en cubes de 2 cm",
                              "note": "Demandez-la sans couenne, ou retirez-la vous-même : c’est la seule partie qui ne devient jamais sûre"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Huile neutre"
                      },
                      {
                              "amount": "40 g",
                              "item": "Sucre candi",
                              "note": "Ou 2 cuillères à soupe de sucre en poudre"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Vin de Shaoxing"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Sauce soja claire"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce soja épaisse",
                              "note": "Pour la couleur plutôt que pour le sel"
                      },
                      {
                              "amount": "4 tranches",
                              "item": "Gingembre",
                              "note": "Nouez les épices entières dans une mousseline si vous en avez une"
                      },
                      {
                              "amount": "2",
                              "item": "Ciboules, coupées en deux"
                      },
                      {
                              "amount": "1",
                              "item": "Anis étoilé",
                              "note": "À retirer avant de hacher — voir les conseils de service"
                      },
                      {
                              "amount": "1 petit morceau",
                              "item": "Écorce de cannelle de Chine",
                              "note": "À retirer avant de hacher"
                      },
                      {
                              "amount": "500 ml",
                              "item": "Eau chaude",
                              "note": "De quoi tout juste couvrir"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel",
                              "note": "Ne goûtez qu’à la fin ; le soja fait l’essentiel du travail"
                      }
              ],
              "instructions": [
                      "Mettez le porc dans une casserole, couvrez d’eau froide, portez à ébullition et laissez frémir 3 minutes. Écumez, égouttez et rincez les cubes. C’est ce qui garde la sauce finale assez claire pour en juger.",
                      "Séchez bien le porc. Faites chauffer l’huile dans une cocotte à fond épais à feu doux, ajoutez le sucre candi et laissez-le fondre jusqu’à une couleur ambrée. Surveillez sans vous éloigner : le caramel passe d’ambré à brûlé en quelques secondes, et un caramel brûlé rend tout le braisé amer.",
                      "Ajoutez le porc et retournez les cubes jusqu’à ce que toutes les faces soient enrobées de caramel.",
                      "Versez le vin de Shaoxing, puis les deux sauces soja, et mélangez.",
                      "Ajoutez le gingembre, les ciboules, l’anis étoilé et la cannelle — dans une mousseline si vous en avez une, ce qui rend l’étape 7 bien plus sûre. Versez l’eau chaude pour tout juste couvrir.",
                      "Portez à ébullition, baissez au frémissement le plus léger, couvrez et laissez cuire 1 h 30 à 2 h. C’est prêt lorsqu’une baguette traverse un cube sans la moindre résistance et que le maigre s’effiloche au lieu de se trancher. Ne vous arrêtez pas à « tendre ».",
                      "Retirez chaque épice entière et comptez-les par rapport à ce qui est entré : 4 tranches de gingembre, 2 moitiés de ciboule, 1 anis étoilé, 1 morceau de cannelle. Les pointes d’anis et les éclats de cannelle restent durs quelle que soit la durée du braisage, et une fois la viande hachée ils deviennent presque invisibles.",
                      "Sortez le porc. Hachez-le finement, à 4 mm au maximum, ou donnez-lui quelques impulsions au robot. La graisse fondue le fait se tenir au lieu de s’émietter.",
                      "Faites réduire la sauce à feu moyen jusqu’à ce qu’elle soit sirupeuse et nappe le dos d’une cuillère. Dégraissez un peu si elle paraît grasse, mais pas entièrement — voir les conseils de service.",
                      "Incorporez le porc haché à la sauce jusqu’à ce que chaque morceau soit enrobé et que rien ne coule dans l’assiette. Servez chaud."
              ],
              "servingTips": [
                      "La photographie montre le plat tel qu’il est classiquement servi — couenne comprise, en gros cubes, avec l’anis étoilé encore dans la cocotte. Rien de tout cela n’est ce qui est classé ici. Cette recette décrit la version sans couenne, hachée fin et remise dans sa sauce réduite.",
                      "La couenne se retire, et ce n’est pas facultatif. Braisée, elle devient molle mais ne cède pas : elle s’étire sous la fourchette au lieu de se rompre, et il faut la mordre. Mou et sûr ne sont pas la même chose.",
                      "Comptez les épices entières en les sortant de la cocotte. Les pointes d’anis étoilé et la cannelle restent dures et pointues quelle que soit la cuisson, et une fois la viande hachée elles s’y fondent. Une mousseline transforme cette recherche en un simple geste.",
                      "Le niveau 5 signifie des morceaux de 4 mm au maximum. Écrasez une cuillerée contre l’assiette : elle doit s’aplatir sous une légère pression sans rien laisser de filandreux.",
                      "Ne retirez pas toute la graisse. Une viande maigre hachée aussi fin devient sèche et friable, ce qui est plus difficile à avaler, non l’inverse. La graisse fondue est ce qui garde le plat moelleux et le lie — c’est la raison pour laquelle un braisé gras s’adapte mieux qu’un rôti maigre.",
                      "La sauce doit adhérer. De la viande hachée dans un liquide de braisage fluide constitue une consistance mixte, où le liquide va plus vite que les solides. Réduisez jusqu’à ce qu’elle nappe.",
                      "Pour le niveau 4, mixez le plat fini avec un peu de sauce supplémentaire jusqu’à ce qu’il soit parfaitement lisse. Il se réduit bien en purée une fois la couenne et les épices retirées."
              ],
              "dietaryNotes": "Contient du gluten — la sauce soja comme le vin de Shaoxing sont à base de blé ; utilisez du tamari et un xérès sec pour une version sans gluten. Très riche en matières grasses, ce qui est volontaire à ce niveau de texture, mais à noter pour toute personne suivant un régime pauvre en graisses ou lié au cœur.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions, en supposant la couenne retirée et environ un tiers de la graisse fondue dégraissée. La poitrine de porc varie énormément en teneur en gras : à considérer comme un ordre de grandeur plutôt qu’un chiffre à comptabiliser.",
                      "flag": "environ 620 mg par portion, presque entièrement dus à la sauce soja. Utilisez une sauce soja claire pauvre en sel et tenez-vous à la seule cuillère de sauce épaisse — elle est là pour la couleur, pas pour l’assaisonnement. Goûtez avant d’ajouter du sel."
              }
      },
      "rice-pudding": {
              "title": "Riz au lait classique",
              "description": "Un riz au lait crémeux mijoté au lait, relevé d’une pointe de vanille et de cannelle — un dessert doux, qui se mange à la cuillère.",
              "ingredients": [
                      {
                              "amount": "4,5 tasses",
                              "item": "Lait entier",
                              "note": "1 080 ml"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Sucre en poudre",
                              "note": "50 g"
                      },
                      {
                              "amount": "Une pincée",
                              "item": "Sel"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Riz blanc cru",
                              "note": "Riz rond, 135 g"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Extrait de vanille"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Cannelle moulue"
                      }
              ],
              "instructions": [
                      "Dans une grande casserole, mélangez le lait, le sucre et le sel. Portez à ébullition à feu moyen-vif. Ajoutez le riz et mélangez.",
                      "Baissez à feu doux et couvrez partiellement. Laissez mijoter en remuant souvent, jusqu’à ce que le riz soit fondant et le mélange épaissi, environ 25 à 30 minutes.",
                      "Incorporez la vanille et la cannelle selon le goût. Poursuivez la cuisson jusqu’à l’épaisseur voulue — le riz au lait épaissira encore en refroidissant ; détendez-le avec un peu de lait s’il devient trop épais.",
                      "Servez tiède, ou laissez refroidir à température ambiante puis réfrigérez dans un récipient hermétique et servez froid. Saupoudrez de cannelle si vous le souhaitez."
              ],
              "servingTips": [
                      "Les raisins secs d’un riz au lait classique ont été laissés de côté. Des morceaux collants et élastiques dispersés dans un dessert souple comptent parmi les textures les plus risquées en cas de troubles de la déglutition, et contrairement à un gros légume, on ne peut pas les rendre plus sûrs en les coupant plus petits.",
                      "Laissez mijoter un peu plus de 30 minutes si vous voulez que les grains se défassent davantage et disparaissent dans la crème, pour se rapprocher d’une texture de niveau 4.",
                      "Pour un niveau 4 entièrement lisse, mixez le riz au lait fini jusqu’à ce qu’il soit crémeux.",
                      "Il épaissit nettement en refroidissant — détendez-le d’un trait de lait tiède juste avant de servir s’il est devenu trop épais."
              ],
              "dietaryNotes": "Végétarien. Contient des produits laitiers tel qu’indiqué ; un lait sans lactose ou végétal peut être substitué. Les valeurs ci-dessus sont estimées à partir des ingrédients, la recette source n’en fournissant pas.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "shepherds-pie": {
              "title": "Shepherd’s pie",
              "description": "De l’agneau haché braisé dans une sauce épaisse avec carotte et oignon, sous une couche tendre de purée au beurre. Haché fin et moelleux de bout en bout.",
              "ingredients": [
                      {
                              "amount": "1 c. à soupe",
                              "item": "Huile"
                      },
                      {
                              "amount": "500 g",
                              "item": "Agneau haché"
                      },
                      {
                              "amount": "1 moyen",
                              "item": "Oignon, très finement haché"
                      },
                      {
                              "amount": "2 moyennes",
                              "item": "Carottes, pelées et finement râpées"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Farine"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Concentré de tomate"
                      },
                      {
                              "amount": "1 c. à soupe",
                              "item": "Sauce Worcestershire"
                      },
                      {
                              "amount": "500 ml",
                              "item": "Bouillon d’agneau ou de bœuf pauvre en sel"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Thym séché"
                      },
                      {
                              "amount": "900 g",
                              "item": "Pommes de terre farineuses, pelées et coupées en morceaux"
                      },
                      {
                              "amount": "50 g",
                              "item": "Beurre"
                      },
                      {
                              "amount": "100 ml",
                              "item": "Lait chaud",
                              "note": "Et un peu plus pour la purée"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile dans une sauteuse et saisissez l’agneau à feu vif en l’émiettant. Retirez l’excès de gras à la cuillère.",
                      "Ajoutez l’oignon et la carotte, baissez le feu et faites cuire 10 minutes, jusqu’à ce qu’ils soient tendres.",
                      "Incorporez la farine, le concentré de tomate et la sauce Worcestershire, puis le bouillon et le thym. Couvrez et laissez mijoter doucement 40 minutes, jusqu’à ce que la sauce soit épaisse.",
                      "Laissez tiédir 5 minutes, puis passez au robot par quelques brèves impulsions, jusqu’à ce qu’aucun morceau de viande ne dépasse 4 mm. La sauce doit tout enrober, sans flaque au fond.",
                      "Pendant ce temps, faites bouillir les pommes de terre 20 minutes, jusqu’à ce qu’elles se défassent. Égouttez, puis écrasez avec le beurre et le lait en une purée parfaitement lisse et souple, sans grumeaux.",
                      "Étalez la farce dans un plat allant au four, couvrez de purée et enfournez à 180 °C 20 minutes sous papier aluminium, pour que le dessus chauffe sans former de croûte.",
                      "Avant de servir, vérifiez que la farce est moelleuse et la purée souple. Une cuillerée doit se tenir sur une fourchette sans que rien ne s’en écoule."
              ],
              "servingTips": [
                      "Deux changements amènent ce plat au niveau 5. La viande cuite est hachée au robot jusqu’à des morceaux de 4 mm au plus, car la viande hachée sortie de la poêle forme des amas plus gros. Et le plat cuit couvert, car les pointes dorées et croustillantes de la photo sont dures et sèches.",
                      "On ajoute souvent des petits pois au shepherd’s pie. Leur peau ne ramollit pas : ils sont donc supprimés ici.",
                      "Râper la carotte plutôt que la couper en dés lui permet de fondre dans la sauce au lieu de rester en morceaux fermes.",
                      "Vérifiez à la fourchette : la viande doit se tenir dans la sauce et s’écraser facilement, et rien de fluide ne doit s’égoutter. Ajoutez un peu de bouillon et réchauffez si elle s’est desséchée au réchauffage."
              ],
              "dietaryNotes": "Contient des produits laitiers et du gluten (farine, sauce Worcestershire). Utilisez de la fécule de maïs et une sauce Worcestershire sans gluten pour une version sans gluten.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "spicy-creamy-ditalini": {
              "title": "Ditalini crémeux et relevés",
              "description": "De petits tubes de ditalini dans une sauce tomate adoucie à la crème et relevée au piment — une sauce qui retient chaque morceau au lieu d’en glisser.",
              "ingredients": [
                      {
                              "amount": "300 g",
                              "item": "Ditalini",
                              "note": "Ou tubetti. Le tube court est l’essentiel — voir les conseils de service"
                      },
                      {
                              "amount": "400 g",
                              "item": "Tomates concassées en conserve",
                              "note": "Passées au tamis, ou utilisez de la passata et sautez cette étape"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Huile d’olive"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon, en petits dés"
                      },
                      {
                              "amount": "3 gousses",
                              "item": "Ail, finement haché"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Flocons de piment",
                              "note": "Commencez ici et goûtez ; voir la note sur le piquant ci-dessous"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Concentré de tomate"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Crème entière",
                              "note": "C’est elle qui fait adhérer la sauce et empêche les pâtes de s’agglomérer"
                      },
                      {
                              "amount": "40 g",
                              "item": "Parmesan finement râpé"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel",
                              "note": "Plus du sel pour l’eau des pâtes"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Eau de cuisson des pâtes",
                              "note": "Prélevée avant d’égoutter"
                      },
                      {
                              "amount": "Quelques feuilles",
                              "item": "Basilic frais",
                              "note": "Finement ciselé, ou supprimé en dessous du niveau 6"
                      }
              ],
              "instructions": [
                      "Faites chauffer l’huile d’olive dans une large poêle à feu doux-moyen. Ajoutez l’oignon et laissez cuire doucement 8 minutes, jusqu’à ce qu’il soit parfaitement fondant et translucide — ni coloré, ni encore croquant. Un oignon insuffisamment cuit est la seule chose ferme capable de survivre jusqu’au plat fini.",
                      "Ajoutez l’ail, les flocons de piment et le concentré de tomate. Faites cuire 2 minutes en remuant, jusqu’à ce que le concentré fonce légèrement et sente le sucré plutôt que le cru.",
                      "Si vous utilisez des tomates concassées, passez-les maintenant au tamis et ajoutez la pulpe lisse, en laissant peaux et pépins derrière. Salez. Laissez mijoter doucement 10 minutes jusqu’à épaississement.",
                      "Pendant ce temps, faites cuire les ditalini dans une eau bien salée 2 minutes de plus que l’indication du paquet, pour qu’il ne reste aucune fermeté au cœur. Prélevez 150 ml d’eau de cuisson avant d’égoutter.",
                      "Incorporez la crème à la sauce et ramenez-la à tout petit frémissement. Elle doit passer du rouge à un orange doux et épaissir assez pour napper une cuillère.",
                      "Ajoutez les ditalini égouttés et un peu d’eau de cuisson. Laissez cuire ensemble 2 minutes pour que les tubes se remplissent de sauce, puis incorporez le parmesan et le basilic ciselé.",
                      "Vérifiez la consistance avant de servir : la sauce doit enrober chaque tube sans qu’il en reste au fond du plat. Détendez avec un peu d’eau de cuisson si elle a trop épaissi."
              ],
              "servingTips": [
                      "Les ditalini sont la forme adaptée ici, et non un choix arbitraire. Le tube court se remplit de sauce autant qu’il en est enrobé, si bien que chaque morceau porte sa propre humidité ; les parois sont assez fines pour cuire tendres de part en part ; et à moins d’un centimètre, il entre déjà dans la taille requise au niveau 6 sans rien couper. L’orzo paraît un substitut raisonnable et ne l’est pas : lisse, la sauce en glisse, et il s’agglomère.",
                      "La crème fait plus que de l’onctuosité. Les petites pâtes se dessèchent et collent entre elles en refroidissant, et c’est la matière grasse qui garde les morceaux séparés et la sauce accrochée. Une version à l’huile ou tout-tomate se tient nettement moins bien dans l’assiette au bout de dix minutes.",
                      "Sur le piquant : le piment n’est pas ici une simple affaire de goût. La capsaïcine peut irriter la gorge et déclencher une quinte de toux, et tousser en plein milieu d’une déglutition est précisément ce qu’il faut éviter. Commencez à un quart de cuillère à café, goûtez, et supprimez-le entièrement pour qui y réagit. Le plat fonctionne très bien sans.",
                      "Faites vraiment fondre l’oignon. Huit minutes à feu doux, pas trois. Un oignon à moitié cuit traverse tout le reste de la recette et devient le seul morceau du bol qui n’y a pas sa place.",
                      "Pour le niveau 5, donnez au plat fini deux ou trois impulsions au robot, ou hachez-le, jusqu’à des morceaux de 4 mm au maximum, et détendez à l’eau de cuisson tiède. Il s’y prête mieux que la plupart des plats de pâtes, parce que la crème l’empêche de devenir gluant.",
                      "Servez aussitôt. Comme toutes les petites pâtes, il raffermit en attendant, et un bol parfait dans la poêle peut demander à être détendu une fois à table."
              ],
              "dietaryNotes": "Végétarien. Contient du gluten et des produits laitiers — de petites pâtes sans gluten conviennent, et une crème végétale fera l’affaire, même si elle épaissit moins. Supprimez le piment pour qui trouve le piquant irritant.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "split-pea-soup": {
              "title": "Soupe de pois cassés",
              "description": "Des pois cassés verts mijotés avec carotte, céleri et un jarret de porc fumé jusqu’à s’effondrer, puis mixés et passés au tamis pour une soupe épaisse et lisse.",
              "ingredients": [
                      {
                              "amount": "2 c. à soupe",
                              "item": "Beurre ou huile d’olive"
                      },
                      {
                              "amount": "1 gros",
                              "item": "Oignon, haché"
                      },
                      {
                              "amount": "2 moyennes",
                              "item": "Carottes, hachées"
                      },
                      {
                              "amount": "2 branches",
                              "item": "Céleri, haché"
                      },
                      {
                              "amount": "2 gousses",
                              "item": "Ail, haché"
                      },
                      {
                              "amount": "450 g",
                              "item": "Pois cassés verts secs, rincés"
                      },
                      {
                              "amount": "1",
                              "item": "Jarret de porc fumé",
                              "note": "Ou supprimez-le pour une version végétarienne"
                      },
                      {
                              "amount": "2 litres",
                              "item": "Bouillon de volaille ou de légumes pauvre en sel",
                              "note": "Et un peu plus pour allonger"
                      },
                      {
                              "amount": "1",
                              "item": "Feuille de laurier"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Thym séché"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Poivre noir et sel",
                              "note": "Ne salez qu’à la fin"
                      }
              ],
              "instructions": [
                      "Faites fondre le beurre dans une grande marmite à feu moyen. Ajoutez l’oignon, les carottes et le céleri et faites cuire 10 minutes, jusqu’à ce qu’ils soient tendres.",
                      "Ajoutez l’ail et faites cuire 1 minute.",
                      "Ajoutez les pois cassés, le jarret, le bouillon, le laurier et le thym. Portez à ébullition, écumez, puis couvrez et laissez frémir 1 h 15 en remuant de temps en temps, jusqu’à ce que les pois soient complètement défaits.",
                      "Retirez le jarret et la feuille de laurier. La viande ne va pas dans la soupe de niveau 3 ; voir les conseils de service.",
                      "Mixez la soupe jusqu’à ce qu’elle soit parfaitement lisse, puis passez-la au tamis fin pour retirer les dernières peaux de pois et fibres de céleri.",
                      "Allongez avec du bouillon chaud jusqu’à ce qu’elle s’écoule lentement d’une cuillère inclinée. Goûtez, et seulement alors salez. Le jarret suffit généralement à l’assaisonner."
              ],
              "servingTips": [
                      "La version habituelle garde des morceaux de jambon et de carotte. Ici, ils sont retirés ou mixés, car des morceaux dans une soupe lisse forment une consistance mixte. Le jarret parfume la soupe sans finir dans le bol.",
                      "Si vous voulez les protéines du jambon dans la soupe, mixez un peu de viande effilochée à l’étape 5 et tamisez-la avec le reste.",
                      "La soupe de pois cassés devient presque solide au réfrigérateur. Au réchauffage, il faut bien plus de liquide qu’on ne l’imagine pour revenir au niveau 3. Retestez-la toujours.",
                      "Les fils de céleri résistent à presque tout. Ne sautez pas le tamis. Supprimez aussi les herbes et l’huile d’olive de la photo : toutes deux se séparent d’une soupe lisse."
              ],
              "dietaryNotes": "Sans produits laitiers avec de l’huile d’olive ; naturellement sans gluten. Supprimez le jarret et prenez un bouillon de légumes pour une soupe végétalienne, avec une pincée de paprika fumé pour la note fumée.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "stovetop-mac-and-cheese": {
              "title": "Macaronis au fromage à la casserole",
              "description": "Des macaronis au fromage riches et crémeux préparés à la casserole, avec une sauce aux œufs et au cheddar — sans passage au four.",
              "ingredients": [
                      {
                              "amount": "3 tasses",
                              "item": "Macaronis ou coquillettes moyennes"
                      },
                      {
                              "amount": "2",
                              "item": "Œufs"
                      },
                      {
                              "amount": "1 boîte (340 g)",
                              "item": "Lait concentré non sucré"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Moutarde en poudre"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre"
                      },
                      {
                              "amount": "4 c. à soupe",
                              "item": "Beurre"
                      },
                      {
                              "amount": "3 tasses",
                              "item": "Cheddar râpé",
                              "note": "Le plus affiné possible"
                      }
              ],
              "instructions": [
                      "Portez 2 litres d’eau à ébullition dans une grande casserole, versez les pâtes et faites-les cuire jusqu’à ce qu’elles soient presque tendres — deux minutes de plus que le temps al dente indiqué, pour une bouchée plus souple.",
                      "Pendant ce temps, mélangez les œufs, la moitié du lait concentré, la moutarde en poudre, 1/2 cuillère à café de sel et 1/4 de cuillère à café de poivre.",
                      "Égouttez les pâtes et remettez-les dans la casserole. Placez sur feu doux et incorporez le beurre jusqu’à ce qu’il fonde.",
                      "Incorporez le mélange aux œufs et la moitié du cheddar. Poursuivez la cuisson à feu doux en ajoutant progressivement le reste de lait et de cheddar, jusqu’à ce que le mélange soit chaud et crémeux, environ 5 minutes.",
                      "Salez et poivrez à votre goût."
              ],
              "servingTips": [
                      "La sauce est un peu liquide juste après la préparation — laissez reposer 10 minutes avant de servir, ou servez aussitôt en bols avec des cuillères ; elle épaissit en refroidissant à mesure que les macaronis l’absorbent.",
                      "Faites cuire les pâtes deux minutes de plus que ne l’indique le paquet, et coupez ou écrasez les coquillettes une fois dans l’assiette, pour qu’elles soient plus faciles à gérer.",
                      "Pour un niveau de texture inférieur, mixez une partie du plat fini jusqu’à ce qu’il soit lisse — la sauce crémeuse aux œufs et au cheddar se mixe sans peine.",
                      "Évitez de servir très chaud — la sauce au fromage retient la chaleur et peut ébouillanter."
              ],
              "dietaryNotes": "Contient du gluten tel qu’indiqué ; des pâtes sans gluten peuvent être substituées. Végétarien.",
              "nutrition": {
                      "basis": "Par portion ; il s’agit d’une portion sur 5."
              }
      },
      "strawberry-yogurt-drink": {
              "title": "Boisson fraise-yaourt",
              "description": "Des fraises mixées avec du yaourt et du lait, puis filtrées et épaissies en boisson légèrement épaisse.",
              "ingredients": [
                      {
                              "amount": "1/2 tasse",
                              "item": "Fraises, équeutées",
                              "note": "75 g"
                      },
                      {
                              "amount": "3/4 tasse",
                              "item": "Yaourt nature",
                              "note": "180 ml"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Lait",
                              "note": "120 ml"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sucre",
                              "note": "Facultatif"
                      },
                      {
                              "amount": "Selon les indications",
                              "item": "Épaississant du commerce",
                              "note": "Uniquement si nécessaire pour atteindre le niveau 2 prescrit"
                      }
              ],
              "instructions": [
                      "Mixez les fraises, le yaourt, le lait et le sucre jusqu’à obtenir un mélange parfaitement lisse.",
                      "Passez au tamis fin pour retirer les akènes.",
                      "Si la boisson est plus fluide que le niveau 2 prescrit, ajoutez de l’épaississant en suivant les indications du produit.",
                      "Laissez reposer le temps indiqué par l’épaississant, remuez de nouveau, puis vérifiez la consistance avant de servir."
              ],
              "servingTips": [
                      "Le niveau 2 désigne l’épaisseur d’une boisson, pas la texture d’un aliment. La quantité d’épaississant dépend du produit utilisé et du niveau réellement prescrit : suivez les indications du fabricant plutôt qu’un nombre de cuillères fixe.",
                      "Laissez reposer le temps indiqué par l’épaississant avant de juger. La plupart continuent d’épaissir pendant plusieurs minutes, et une boisson qui paraît juste après le mélange peut être trop épaisse une fois à table.",
                      "Vérifiez la boisson finie avec le test d’écoulement IDDSI, à la température à laquelle elle sera servie. Réchauffer ou refroidir modifie son écoulement.",
                      "Filtrez avant d’épaissir. Les pépins, les peaux et les fibres de fruit sont la seule chose qu’un épaississant ne peut pas corriger."
              ],
              "dietaryNotes": "Contient des produits laitiers. Naturellement sans gluten. Les épaississants varient — vérifiez les allergènes du vôtre.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 2 portions, sucre facultatif compris. L’épaississant apporte une énergie négligeable. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "swedish-meatballs": {
              "title": "Boulettes suédoises",
              "description": "De petites köttbullar tendres, moelleuses grâce à de la mie trempée dans le lait, dorées puis mijotées dans une sauce épaisse à la crème. Chacune n’est pas plus grosse qu’un bout de doigt.",
              "ingredients": [
                      {
                              "amount": "40 g",
                              "item": "Mie de pain blanc fraîche",
                              "note": "Sans croûte"
                      },
                      {
                              "amount": "100 ml",
                              "item": "Lait",
                              "note": "Pour tremper la mie"
                      },
                      {
                              "amount": "250 g",
                              "item": "Bœuf haché"
                      },
                      {
                              "amount": "250 g",
                              "item": "Porc haché"
                      },
                      {
                              "amount": "1 petit",
                              "item": "Oignon, râpé",
                              "note": "Râpé, pas haché"
                      },
                      {
                              "amount": "1",
                              "item": "Œuf"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Piment de la Jamaïque moulu"
                      },
                      {
                              "amount": "1 pincée",
                              "item": "Noix de muscade moulue"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Beurre, pour la cuisson"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Farine"
                      },
                      {
                              "amount": "400 ml",
                              "item": "Bouillon de bœuf pauvre en sel"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Crème épaisse"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Moutarde de Dijon"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Sauce Worcestershire"
                      }
              ],
              "instructions": [
                      "Faites tremper la mie dans le lait 5 minutes, jusqu’à ce qu’elle soit complètement ramollie.",
                      "Ajoutez le bœuf, le porc, l’oignon râpé, l’œuf, le piment de la Jamaïque, la muscade et le sel, et mélangez à la main jusqu’à obtenir une farce lisse.",
                      "Façonnez de petites boulettes d’environ 1,5 cm, soit une petite cuillerée à café bombée chacune. Vous en obtiendrez une cinquantaine.",
                      "Faites fondre le beurre dans une grande poêle. Dorez les boulettes par fournées à feu moyen 3 à 4 minutes en les retournant, jusqu’à ce qu’elles soient colorées de tous côtés. Elles finiront de cuire dans la sauce.",
                      "Ajoutez la farine au gras resté dans la poêle et faites cuire 1 minute. Versez le bouillon en fouettant, puis la crème, la moutarde et la sauce Worcestershire. Laissez frémir 3 minutes jusqu’à épaississement.",
                      "Remettez les boulettes dans la sauce, couvrez et laissez mijoter doucement 10 minutes, jusqu’à ce qu’elles soient cuites à cœur et tendres.",
                      "Faites le test de la fourchette sur l’une d’elles : pressée avec le dos d’une fourchette, elle doit s’écraser et se défaire, et la sauce doit l’enrober au lieu de couler."
              ],
              "servingTips": [
                      "Les boulettes sont façonnées à 1,5 cm, la taille du niveau 6 pour un adulte : il n’y a donc rien à couper à table. Une boulette suédoise classique fait deux à trois fois cette taille.",
                      "C’est la mie trempée qui les garde tendres. Ne la supprimez pas, et ne les dorez pas trop : une croûte croustillante est la seule partie qui échouerait au test de la fourchette.",
                      "L’oignon râpé disparaît dans la farce. L’oignon haché laisse des morceaux fermes.",
                      "Servez avec une purée lisse, comme sur la photo. Les airelles et le concombre à côté ne conviennent pas tels quels au niveau 6 ; la confiture d’airelles ne convient que parfaitement lisse et sans pépins."
              ],
              "dietaryNotes": "Contient du gluten, des produits laitiers et de l’œuf. Une chapelure sans gluten et de la fécule de maïs conviennent.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 4 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "tomato-egg-stir-fry": {
              "title": "Œufs brouillés aux tomates",
              "description": "Le plat que l’on retrouve sur plus de tables chinoises que presque aucun autre — des œufs tout juste pris, enrobés d’une sauce tomate aigre-douce, prêts en dix minutes.",
              "ingredients": [
                      {
                              "amount": "4 petites",
                              "item": "Tomates, pelées",
                              "note": "Environ 500 g. Le pelage est la seule modification apportée ici — voir les conseils de service"
                      },
                      {
                              "amount": "1",
                              "item": "Ciboule, finement ciselée",
                              "note": "Le vert s’attendrit complètement dans la sauce ; n’en gardez pas de cru"
                      },
                      {
                              "amount": "4",
                              "item": "Œufs"
                      },
                      {
                              "amount": "3/4 c. à café",
                              "item": "Sel",
                              "note": "En deux fois. Commencez par la moitié — voir la note sur le sodium ci-dessous"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Poivre blanc"
                      },
                      {
                              "amount": "1/2 c. à café",
                              "item": "Huile de sésame"
                      },
                      {
                              "amount": "1 c. à café",
                              "item": "Vin de Shaoxing"
                      },
                      {
                              "amount": "3 c. à soupe",
                              "item": "Huile végétale",
                              "note": "En deux fois"
                      },
                      {
                              "amount": "2 c. à café",
                              "item": "Sucre",
                              "note": "Équilibre l’acidité de la tomate ; il n’est pas facultatif dans ce plat"
                      },
                      {
                              "amount": "1/4 tasse",
                              "item": "Eau",
                              "note": "Moins que dans la recette d’origine, pour que la sauce reste assez épaisse pour adhérer"
                      }
              ],
              "instructions": [
                      "Incisez une petite croix sous chaque tomate et plongez-les 30 secondes dans l’eau bouillante, puis dans l’eau froide. La peau se retire toute seule. Coupez les tomates pelées en petits quartiers et ciselez finement la ciboule.",
                      "Cassez les œufs dans un bol et assaisonnez avec 1/4 de cuillère à café de sel, le poivre blanc, l’huile de sésame et le vin de Shaoxing. Battez une minute entière — c’est ce battage prolongé qui donne au brouillé sa texture souple et régulière.",
                      "Faites chauffer un wok à feu moyen jusqu’aux premières fumées. Ajoutez 2 cuillères à soupe d’huile, puis les œufs aussitôt. Brouillez doucement et retirez-les tant qu’ils sont encore souples et à peine pris. Réservez.",
                      "Ajoutez la dernière cuillère d’huile, montez à feu vif, et ajoutez les tomates et la ciboule. Faites sauter 1 minute, puis ajoutez le sucre, le reste du sel et 1/4 de tasse d’eau. Remettez les œufs dans le wok.",
                      "Couvrez et laissez cuire 1 à 2 minutes, jusqu’à ce que les tomates se soient complètement affaissées et cèdent sous la cuillère sans résistance.",
                      "Découvrez et faites sauter à feu vif jusqu’à ce que la sauce épaississe assez pour enrober les œufs au lieu de former une flaque autour. C’est l’étape qui décide si le plat se tient en bouche — ne vous arrêtez pas tant qu’il est encore liquide."
              ],
              "servingTips": [
                      "Pelez les tomates. La peau de tomate ne se défait jamais, quelle que soit la cuisson, et elle se sépare en fines lanières, exactement la forme la plus susceptible d’accrocher. La recette d’origine garde la peau ; cette version non, et c’est la modification la plus importante pour toute personne suivant un régime à texture modifiée.",
                      "La ciboule crue parsemée sur la photographie relève du stylisme. Les rondelles crues restent fibreuses et ne conviennent pas au niveau 6 ni en dessous — faites tout cuire dans la sauce, où la ciboule s’attendrit complètement.",
                      "Faites réduire la sauce jusqu’à ce qu’elle adhère. Une sauce fluide autour de morceaux d’œuf souples constitue une consistance mixte, plus difficile à gérer que chacun des deux séparément.",
                      "Pour le niveau 5, hachez la tomate cuite finement et défaites l’œuf au bord d’une cuillère jusqu’à ce qu’il ne reste aucun morceau distinct. Pour le niveau 4, mixez le plat fini — il se réduit très bien en purée une fois les peaux retirées.",
                      "Les pépins de tomate résistent à la cuisson. Si vous cuisinez pour le niveau 5 ou en dessous, retirez-les en même temps que les peaux à l’étape 1."
              ],
              "dietaryNotes": "Végétarien. Naturellement sans produits laitiers. Contient de l’œuf et du gluten — le vin de Shaoxing est à base de blé : supprimez-le ou remplacez-le par un xérès sec pour une version sans gluten. Très riche en cholestérol, à deux œufs par portion.",
              "nutrition": {
                      "basis": "Par portion, telle que fournie avec la recette source (elle en donne 2). Peler les tomates et réduire l’eau ne change presque rien aux valeurs.",
                      "flag": "à 925 mg par portion, c’est environ 40 % de la limite quotidienne d’un adulte, et presque tout vient du sel ajouté. Commencez par la moitié et assaisonnez en fin de cuisson — ici, ce sont surtout le sucre et la tomate qui portent le goût."
              }
      },
      "vanilla-bean-custard": {
              "title": "Crème à la gousse de vanille",
              "description": "Une crème à la vanille soyeuse et élégante, à la vraie gousse — parfaitement lisse et délicatement prise, pensée pour fondre sur la langue.",
              "ingredients": [
                      {
                              "amount": "4 gros",
                              "item": "Œufs"
                      },
                      {
                              "amount": "4 gros",
                              "item": "Jaunes d’œufs"
                      },
                      {
                              "amount": "2/3 tasse",
                              "item": "Sucre en poudre"
                      },
                      {
                              "amount": "2 tasses",
                              "item": "Crème entière"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Lait entier"
                      },
                      {
                              "amount": "1",
                              "item": "Gousse de vanille, fendue et grattée",
                              "note": "Ou 2 c. à café d’extrait de vanille"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Sel fin"
                      },
                      {
                              "amount": "1/4 c. à café",
                              "item": "Noix de muscade moulue",
                              "note": "Facultatif"
                      }
              ],
              "instructions": [
                      "Préchauffez le four à 165 °C. Disposez six ramequins de 180 ml dans un grand plat à rôtir.",
                      "Dans un bol moyen, fouettez les œufs, les jaunes et le sucre jusqu’à obtenir un mélange lisse et légèrement pâli.",
                      "Dans une casserole, réunissez la crème, le lait, la gousse de vanille (graines et gousse) et le sel. Chauffez à feu moyen jusqu’aux premières vapeurs et à l’apparition de petites bulles sur les bords. Ne faites pas bouillir.",
                      "Versez lentement le mélange chaud sur les œufs en fouettant sans arrêt pour les tempérer. Ajoutez-le progressivement pour éviter qu’ils ne coagulent.",
                      "Passez le mélange au tamis fin dans un grand verre doseur. Cela retire les éventuels morceaux d’œuf cuit et garantit une onctuosité parfaite.",
                      "Répartissez la crème dans les ramequins. Saupoudrez chacun d’une toute petite pincée de muscade, le cas échéant.",
                      "Versez de l’eau chaude dans le plat à rôtir jusqu’à mi-hauteur des ramequins. Ce bain-marie assure une cuisson douce et régulière.",
                      "Enfournez 40 à 45 minutes, jusqu’à ce que les bords soient pris mais que le centre tremble encore légèrement. Les crèmes doivent être cuites à cœur tout en restant soyeuses et tendres.",
                      "Sortez les ramequins du bain-marie et laissez refroidir à température ambiante. Réfrigérez au moins 2 heures, jusqu’à ce qu’elles soient bien froides et prises.",
                      "Avant de servir, passez un doigt sur le bord de chaque crème. Elle doit se détacher sans effort. La texture doit être soyeuse, tremblante et fondre en bouche."
              ],
              "servingTips": [
                      "La crème est prête lorsqu’elle passe le test du tremblement : une tape légère ne doit provoquer qu’un petit mouvement au centre.",
                      "Trop cuites, les crèmes deviennent granuleuses et rendent de l’eau — sortez-les du four quand le centre paraît encore un peu insuffisamment pris.",
                      "Pour qui a besoin d’une texture mixée, passez la crème froide au mixeur jusqu’à ce qu’elle soit parfaitement lisse avant de servir.",
                      "Servez légèrement fraîche ou à température ambiante — une crème froide se contrôle plus facilement en bouche."
              ],
              "dietaryNotes": "Sans gluten. Peut être allégée avec du lait demi-écrémé ou un mélange de lait et de crème.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 ramequins. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "vichyssoise": {
              "title": "Vichyssoise",
              "description": "La classique soupe froide de poireaux et pommes de terre, mixée et passée au tamis jusqu’à être parfaitement lisse. Tout aussi bonne servie chaude.",
              "ingredients": [
                      {
                              "amount": "30 g",
                              "item": "Beurre"
                      },
                      {
                              "amount": "450 g",
                              "item": "Poireaux, partie blanche et vert pâle uniquement",
                              "note": "Environ 3 poireaux moyens, émincés et bien lavés"
                      },
                      {
                              "amount": "450 g",
                              "item": "Pommes de terre farineuses, pelées et émincées",
                              "note": "Bintje ou russet"
                      },
                      {
                              "amount": "1,25 litre",
                              "item": "Bouillon de volaille ou de légumes pauvre en sel"
                      },
                      {
                              "amount": "150 ml",
                              "item": "Crème épaisse",
                              "note": "Ou crème fleurette"
                      },
                      {
                              "amount": "Selon le goût",
                              "item": "Sel et poivre blanc"
                      }
              ],
              "instructions": [
                      "Faites fondre le beurre dans une grande casserole à feu moyen-doux. Ajoutez les poireaux avec une pincée de sel et faites-les cuire doucement 10 minutes en remuant de temps en temps, jusqu’à ce qu’ils soient tendres sans colorer.",
                      "Ajoutez les pommes de terre et le bouillon. Portez à frémissement et laissez cuire, à moitié couvert, 25 à 30 minutes, jusqu’à ce que la pomme de terre se défasse sous la pression et que le poireau n’offre plus aucune résistance.",
                      "Mixez jusqu’à obtenir une texture lisse. Arrêtez dès qu’elle l’est : une pomme de terre trop mixée devient collante.",
                      "Passez la soupe au tamis fin en pressant avec une louche. Le poireau est fibreux, et c’est pour les filaments qu’il laisse que cette étape existe.",
                      "Incorporez la crème et assaisonnez, puis réfrigérez au moins 4 heures, ou servez chaud si vous préférez.",
                      "Avant de servir, remuez et vérifiez la consistance à la température de dégustation. Elle épaissit beaucoup au froid ; allongez avec du bouillon froid ou du lait jusqu’à ce qu’elle s’écoule d’une cuillère en un filet lent et lisse."
              ],
              "servingTips": [
                      "Dans la version française classique, cette soupe est déjà mixée ; les changements sont donc minimes : les poireaux cuisent plus longtemps, la soupe est toujours tamisée, et les croûtons et herbes de la photo sont supprimés.",
                      "Le vert du poireau est plus dur et plus filandreux que le blanc. N’utilisez que le blanc et le vert pâle.",
                      "Une soupe froide paraît plus épaisse en bouche que la même soupe chaude. Testez-la à la température de service, pas directement à la sortie de la casserole.",
                      "Une pomme de terre collante n’est pas seulement désagréable, elle colle aussi davantage à la déglutition. Mixez par brèves impulsions et arrêtez dès que c’est lisse."
              ],
              "dietaryNotes": "Végétarienne avec un bouillon de légumes. Naturellement sans gluten ; vérifiez le bouillon. Contient des produits laitiers.",
              "nutrition": {
                      "basis": "Estimé à partir des ingrédients indiqués, pour 6 portions. Il s’agit d’une estimation, non d’une analyse en laboratoire."
              }
      },
      "watermelon-sorbet": {
              "title": "Sorbet à la pastèque",
              "description": "Un sorbet à la pastèque rafraîchissant en quatre ingrédients, mixé puis congelé — lumineux, simple et naturellement sucré.",
              "ingredients": [
                      {
                              "amount": "6 tasses",
                              "item": "Morceaux de pastèque congelés"
                      },
                      {
                              "amount": "1 tasse",
                              "item": "Sirop de pastèque",
                              "note": "Ou sirop de sucre, agave ou miel"
                      },
                      {
                              "amount": "1/2 tasse",
                              "item": "Eau"
                      },
                      {
                              "amount": "2 c. à soupe",
                              "item": "Jus de citron vert frais"
                      }
              ],
              "instructions": [
                      "Mettez 3 tasses de pastèque, 1/2 tasse de sirop, 1/4 tasse d’eau et 1 cuillère à soupe de jus de citron vert dans un blender puissant. Mixez jusqu’à obtenir une texture lisse, en faisant des pauses pour repousser le mélange si les lames se bloquent.",
                      "Transvasez le sorbet dans un moule à cake en métal ou un autre récipient adapté au congélateur, et placez-le au froid.",
                      "Répétez avec le reste des ingrédients, puis servez aussitôt ou conservez couvert au congélateur jusqu’à une semaine."
              ],
              "servingTips": [
                      "Les desserts glacés comportent un risque de texture facile à manquer : en fondant en bouche, le sorbet se transforme vite en un liquide fluide et rapide, plus difficile à contrôler que ne le laisse croire la boule glacée. Parlez-en à un orthophoniste ou à un diététicien avant de servir un dessert glacé à une personne au niveau 4 ou en dessous.",
                      "Laissez le sorbet quelques minutes à température ambiante avant de servir, pour qu’il soit souple et granité plutôt que dur comme de la pierre — plus facile à prélever et plus sûr à avaler.",
                      "Servez par petites cuillerées en laissant chacune s’attendrir légèrement en bouche, plutôt qu’une grosse boule glacée d’un coup.",
                      "Cette recette ne contient ni produits laitiers ni presque aucune fibre : c’est une bonne option de douceur froide une fois la texture validée."
              ],
              "dietaryNotes": "Naturellement végétalien, sans gluten et sans produits laitiers. Voir la note ci-dessus sur les textures glacées et la sécurité de la déglutition avant de servir.",
              "nutrition": {
                      "basis": "Par portion ; la recette en donne environ 6."
              }
      }
    }
    /* /RECIPES:fr */
  },

  /* ------------------------------------------------------------------ zh */
  zh: {
    ui: {
      'skip': '跳转到主要内容',
      'tagline': '每道食谱都标注 IDDSI 质地等级',
      'brand': 'Amazing Recipes',
      'brand.sub': '易于进食的暖心食谱',
      'nav.recipes': '食谱',
      'nav.guide': '质地指南',
      'nav.reviews': '评价',
      'nav.about': '关于',
      'about.eyebrow': '关于',
      'about.h1': '我为什么做这个网站',
      'about.alt': '本站的创建者 Neil。',
      'about.p1': '我叫 Neil，是加拿大安大略省的一名十年级学生，2029 届。',
      'about.p2': '当一个人没办法和大家吃同样的食物时，饭桌上的差别是看得出来的。端到他面前的也许是些软的、好吞咽的东西，他很快就吃完了，然后坐在那里，看着其他人继续吃。并不是他不饿——而是他能安全吃下的东西本来就不多，身边的人也常常不确定该给他端些什么。',
      'about.p3': '每次我去看望奶奶，她都会为所有人做一桌很棒的饭菜；大家吃得尽兴、聊得开心，饭后还不忘夸上几句。可每一次，在厨房忙活了几个小时之后，独自坐下来、面前只有一份简单饭菜的人，偏偏是她。只因为口腔吞咽障碍，她没法享用自己花了几个小时做出来的饭菜。',
      'about.p4': '我总觉得这件事很奇怪。吃饭本该是一天里简单而愉快的时刻之一，可对许多人来说，它却悄悄变成了一件需要操心的事。',
      'about.p5': '所以我做了这个网站。每道食谱都标明它适用的质地等级，让您在动手之前就知道什么是合适的。但我也希望这些食谱不只是“符合要求”的食物，而是真正让人想吃的饭菜。粥依然该有粥的味道。一碗让人打心底里期待的浓汤。',
      'about.p6': '如果您本人有口腔吞咽障碍，或者您正在为这样的人下厨，希望您能在这里找到一些真正愿意亲手去做、也愿意好好去吃的菜。',
      'nav.open': '打开菜单',
      'nav.close': '关闭菜单',
      'home.h1': 'Amazing Recipes — 每道食谱都标注 IDDSI 质地等级',
      'home.lede': '为咀嚼或吞咽困难的人准备的软嫩菜肴。每道食谱都标明其适用的 IDDSI 质地等级。',
      'hero.eyebrow': 'IDDSI 第 2 至 7 级',
      'hero.title': '每道食谱都按质地分级',
      'hero.lede': '从增稠饮品到易咀嚼——下厨之前就知道这道菜到底有多软。',
      'back': '返回全部食谱',
      'fact.time': '用时',
      'fact.serves': '份量',
      'fact.effort': '难度',
      'texture.label': '质地等级',
      'texture.all': '查看全部质地等级',
      'sec.ingredients': '食材',
      'sec.instructions': '做法',
      'sec.tips': '食用提示',
      'sec.tips.head': '重要提示',
      'sec.nutrition': '营养成分',
      'sec.dietary': '饮食说明',
      'sec.reviews': '评价',
      'batch.label': '份量倍数',
      'batch.aria': '倍食谱',
      'nut.calories': '热量',
      'nut.protein': '蛋白质',
      'nut.fat': '脂肪',
      'nut.carbs': '碳水化合物',
      'nut.sodium': '钠',
      'nut.cholesterol': '胆固醇',
      'mixed.warn': '这道菜的固体与汤汁会分离。',
      'mixed.note': '若不处理，不适用于第 4 至 6 级。此处标注的等级，以完成下述做法为前提。',
      'guide.h1': '了解 IDDSI 质地等级',
      'guide.lede': 'IDDSI 框架将食物与饮品分为第 0 至 7 级。以下是本站所采用的等级。',
      'reviews.h1': '评价',
      'reviews.lede': '来自做过这些分级食谱的人的留言。打开任意食谱，滚动到页面底部即可留言。',
      'review.name': '您的姓名',
      'review.text': '您的评价',
      'review.rating': '评分',
      'review.post': '发表评价',
      'review.empty': '暂无评价。打开任意食谱，滚动到页面底部写下第一条。',
      'review.public': '评价是公开的：访问本站的所有人都能看到。',
      'review.count': '条评价',
      'review.count.n': '{n} 条评价',
      'review.count.one': '{n} 条评价',
      'review.none': '这道食谱还没有评价。如果您做过，您的心得会帮到下一位尝试的人。',
      'review.placeholder': '成品如何？关于质地有什么值得一提的吗？',
      'review.local': '目前无法使用共享评价，这条评价仅保存在本浏览器中。',
      'review.loading': '加载中…',
      'review.needboth': '请填写您的姓名，并写下几句关于这道食谱的话。',
      'review.stars': '{n} 星',
      'nut.sodium.flag': '关于钠含量：',
      'review.loadingList': '正在加载评价…',
      'time.freezing': '（冷冻）',
      'hero.count': '道食谱，涵盖 {n} 个质地等级。选择一个等级以缩小范围。',
      'ladder.title': '您需要哪一个质地等级？',
      'ladder.all': '全部等级',
      'card.mixed': '需搅打或增稠',
      'card.level': '第 {n} 级 &middot; {name}',
      'home.whatlevels': '这些质地等级是什么意思？',
      'guide.disclaimer': '本站标注的质地等级只是起点，并非临床评估。请由言语治疗师或营养师确认您所照护之人适用的等级。',
      'reviews.eyebrow': '来自做过这些菜的人',
      'reviews.intro': '由做过本站食谱的人留下的心得——成品如何，以及在其标注的质地等级下表现怎样。',
      'guide.intro': '本站每道食谱都依照 IDDSI 框架评级——这是临床人员用来描述食物需要多软的通用标准。您可以据此为自己或家人挑选质地合适的食谱。',
      'foot.browse': '浏览',
      'foot.all': '全部食谱',
      'foot.levels': '按等级找食谱',
      'foot.blurb': '易于进食的暖心菜肴。每道菜都以柔软的质地和温和的风味为基础，并标注质地等级，让您始终清楚自己吃的是什么。',
      'foot.rights': '版权所有。',
      'serves': '份',
      'lang.label': '语言',
      'foot.levels.item': '第 {n} 级 &mdash; {name}',
      'filter.level': '第 {level} 级（{name}）共 {n} 道食谱',
      'filter.all': '显示全部 {n} 道食谱',
      'filter.search': '有 {n} 道食谱符合“{q}”',
      'filter.count': '显示 {n} 道食谱',
      'slides.pause': '暂停轮播',
      'slides.play': '播放轮播',
      "nav.learn": "吞咽障碍",
      "learn.eyebrow": "基础知识",
      "learn.h1": "什么是吞咽障碍，IDDSI 等级又是什么意思",
      "learn.lede": "一篇简短易懂的介绍。本页的每一项事实都来自发布这套标准的机构 IDDSI，资料来源列在页面底部。",
      "learn.d.h": "什么是吞咽障碍？",
      "learn.d.p1": "吞咽障碍是“吞咽困难”的医学说法。IDDSI 将其描述为进食和饮水方面的困难。",
      "learn.d.p2": "它比多数人想象的常见得多。据 IDDSI 的数字，全球有超过 5.9 亿人受吞咽障碍影响。",
      "learn.d.p3": "对吞咽障碍者来说，食物的质地和饮品的稠度关乎安全。IDDSI 提醒：选错食物质地或饮品稠度，曾与噎呛乃至死亡等不良事件相关。",
      "learn.i.h": "什么是 IDDSI？",
      "learn.i.p1": "IDDSI 是“国际吞咽障碍饮食标准化创办组织”的英文缩写，是一个非牟利的标准组织。它制定的标准称为 IDDSI 框架，从吞咽困难者的角度描述食物和饮品，让所有人用同一套名称来指同一种质地。框架及相关文件均可免费使用。",
      "learn.i.p2": "这套标准描述的是食物和饮品，而不是人，所以它无法告诉您某个人需要哪个等级。IDDSI 建议与受过 IDDSI 和吞咽障碍培训的医护人员一起确定。",
      "learn.l.h": "等级是怎样划分的",
      "learn.l.p1": "框架由 0 至 7 共八个连续等级组成。饮品以第 0 至 4 级衡量，食物以第 3 至 7 级衡量。每个等级都有编号、名称和颜色。",
      "learn.l.drinks": "饮品",
      "learn.l.foods": "食物",
      "learn.l.d0": "稀薄",
      "learn.l.d1": "极微稠",
      "learn.l.d2": "低度稠",
      "learn.l.d3": "中度稠",
      "learn.l.d4": "高度稠",
      "learn.l.f3": "流质",
      "learn.l.f4": "糊状",
      "learn.l.f5": "细碎及湿软",
      "learn.l.f6": "软质及一口量",
      "learn.l.f7": "容易咀嚼，以及食物原状",
      "learn.l.p2": "第 3、4 级在两边都出现：框架图把“流质”与“中度稠”、“糊状”与“高度稠”分别对应起来。框架中还有一类称为“过渡性食物”。",
      "learn.l.site": "本站食谱的评级范围是第 2 至 7 级。",
      "learn.l.link": "查看官方框架图及各等级的食谱",
      "learn.t.h": "怎样检验一个等级",
      "learn.t.p1": "IDDSI 发布了测试方法，让食物或饮品可以被检验，而不是靠猜。测试应在实际食用的状态下进行，尤其是温度要一致。",
      "learn.t.p2": "饮品用 IDDSI 流动测试来检验：测量液体从 10 毫升针筒中流出的快慢。",
      "learn.t.p3": "食物用普通的餐叉和汤匙来检验。方法包括餐叉滴落测试、汤匙倾侧测试、餐叉或汤匙压力测试、筷子测试和手指测试。",
      "learn.s.h": "资料来源",
      "learn.s.note": "所有来源均为 IDDSI 官方网站的页面（英文），查阅于 2026 年 11 月。",
      "learn.s.1": "IDDSI：概览，“What is IDDSI?”",
      "learn.s.2": "IDDSI：首页",
      "learn.s.3": "IDDSI：IDDSI 框架（标准）",
      "learn.s.4": "IDDSI：测试方法",
      "learn.s.5": "IDDSI：框架文件，包括简体中文版详细定义",
      'course.title': '想找哪一类？',
      'course.all': '全部',
      'course.main': '主菜',
      'course.soup': '汤羹',
      'course.light': '早餐与轻食',
      'course.dessert': '甜品',
      'course.drink': '饮品',
      'guide.diagram.alt': 'IDDSI 框架图。食物由第 7 级“食物原状”与“容易咀嚼”至第 3 级“流质”；饮品由第 4 级“高度稠”至第 0 级“稀薄”。',
      'guide.diagram.cap': 'IDDSI 官方框架图（英文版），未作任何修改。',
      'search.label': '搜索食谱',
      'search.placeholder': '按菜名或食材搜索',
      'grid.empty.title': '没有符合的食谱。',
      'grid.empty.body': '换一个等级或关键词试试，或',
      'grid.empty.reset': '显示全部 {n} 道食谱',
      'card.aria': '查看食谱：{title}',
      'guide.empty': '该等级暂无食谱。',
      'guide.official': '以上是本站自行撰写的通俗说明。官方的等级描述与测试方法由 IDDSI 发布：',
      'foot.independent': '本站为独立网站，与 IDDSI 无隶属关系，亦未获其认可。',
      'photo.differs': '照片与本站评级的做法不完全相同。下厨前请先阅读“食用提示”。',
      'src.adapted': '食谱改编自 {source}。',
      'src.photo': '照片：{author}，来自 {site}。',
      'print': '打印食谱',
      'print.short': '打印',
      'review.stars.one': '{n} 星',
      'review.moderated': '评价经人工阅读后才会显示在网站上；之后所有访问者都能看到。',
      'review.guide': '请告诉其他人这道食谱做出来的效果。评价不是医疗建议——有关吞咽的问题，请咨询言语治疗师。',
      'review.pending': '谢谢。您的评价经阅读后就会显示。',
      'review.report': '举报',
      'review.reported': '已举报，谢谢',
      'review.reportLabel': '举报 {name} 的评价',
      'nf.recipe.h1': '找不到这道食谱',
      'nf.recipe.p': '这里没有这道食谱，可能已改名。',
      'nf.page.h1': '找不到页面',
      'nf.page.p': '这个地址没有内容。',
      'summary': '适合咀嚼或吞咽困难的人食用。已评定为 IDDSI 第 {n} 级（{name}）——{plain}——这是吞咽障碍照护与软食所采用的质地标准。',
      'nav.kitchen': '能做什么？',
      'kitchen.eyebrow': '从您的厨房出发',
      'kitchen.h1': '用手头的食材能做什么？',
      'kitchen.lede': '添加您手头有的食材。本站用到这些食材的食谱会立即出现，每一道都已评定了质地等级。',
      'kitchen.have': '您有什么食材？',
      'kitchen.input.label': '添加食材',
      'kitchen.input.placeholder': '例如：鸡蛋、马铃薯、牛奶',
      'kitchen.add': '添加',
      'kitchen.remove': '移除{item}',
      'kitchen.none': '还没有添加任何食材。输入一种食材，或点按下面的一项。',
      'kitchen.quick': '快速添加：',
      'kitchen.quick.list': '鸡蛋、马铃薯、鸡、牛奶、香蕉、米、胡萝卜、豆腐、番茄、酸奶',
      'kitchen.clear': '清空列表',
      'kitchen.level': '需要哪个质地等级？',
      'kitchen.level.any': '任何等级',
      'kitchen.results': '您可以做的食谱',
      'kitchen.results.start': '添加一种食材，看看哪些食谱用到它。',
      'kitchen.results.empty': '本站暂时还没有用到这些食材的食谱。下面的食谱助手可以为您推荐一道。',
      'kitchen.match.have': '用到您的{list}。',
      'kitchen.match.need': '还需要 {n} 种食材。',
      'kitchen.match.need.one': '还需要 1 种食材。',
      'kitchen.match.all': '其余所需食材您都有。',
      'kitchen.count': '有 {n} 道食谱用到您手头的食材',
      'kitchen.count.one': '有 1 道食谱用到您手头的食材',
      'kitchen.adapt': '按我手头的食材改编',
      'kitchen.adapt.aria': '按我手头的食材改编{title}',
      'helper.h': '询问食谱助手',
      'helper.lede': '助手使用 Google 的 Gemini 人工智能。它可以从本站挑选食谱，按您手头的食材改编一道，或按您选择的质地等级写一道新食谱。',
      'helper.note.label': '还有什么需要它知道的吗？（选填）',
      'helper.note.placeholder': '例如：不含乳制品、想吃热的',
      'helper.privacy': '您在这里输入的内容会发送给 Google 以生成回答。请不要填写姓名或健康信息。',
      'helper.find': '用人工智能查找食谱',
      'helper.create': '写一道新食谱',
      'helper.need.items': '请先添加至少一种食材。',
      'helper.need.level': '请先在上方选择质地等级，才能写新食谱。',
      'helper.working': '正在处理，通常需要几秒钟。',
      'helper.picks': '助手推荐',
      'helper.picks.none': '助手在本站食谱中没有找到合适的。它可以改为写一道新食谱。',
      'helper.badge': '由人工智能撰写 · 未经任何人核查',
      'helper.adapted': '改编自{title}',
      'helper.serves': '{n} 人份',
      'helper.ingredients': '食材',
      'helper.method': '做法',
      'helper.texture': '如何达到第 {n} 级',
      'helper.test.h': '上桌前先测试',
      'helper.test.2': '使用 IDDSI 流动测试：将 10 毫升注射器装满，让其流动 10 秒，剩余量应在 4 至 8 毫升之间。请在上桌时的温度下测试。',
      'helper.test.3': '它应能从勺子上倒出，并缓慢地从叉齿间滴下。不能有结块、颗粒、外皮或籽，也不应保持形状。',
      'helper.test.4': '它应能在叉子上堆成小堆而不从叉齿间漏下，并在勺子倾斜时整块滑落，只留下很少残余。不能有结块，也不能发黏。',
      'helper.test.5': '每一块都不应大于 4 毫米，小到能穿过叉齿之间的缝隙，并且用叉子轻压即可轻松压碎。不应有稀薄液体分离出来。',
      'helper.test.6': '每一块都不应大于 1.5 厘米，约为拇指指甲大小，用叉子按压时会被压扁且不会回弹。不应有稀薄液体分离出来。',
      'helper.test.7': '用叉子按压：它应被压扁且不回弹。去掉任何坚硬、坚韧、多筋或脆的部分，以及骨头、软骨、果核和外皮。',
      'helper.warn': '这道食谱由电脑撰写，没有人烹饪或测试过。请每次都亲自检查质地，并遵循了解您所照护之人的言语治疗师或营养师的建议。',
      'helper.mixed': '这道菜的固体和液体可能会分离。在第 4 至 6 级，请将其打成泥，或把液体增稠到能裹住食物，而不是从食物上流走。',
      'helper.suggest': '推荐给本站',
      'helper.suggest.note': '推荐的食谱会先经过阅读和实际烹饪，才会考虑加入本站。',
      'helper.suggested': '谢谢。在加入本站之前，它会先经过阅读和测试。',
      'helper.again': '再试一次',
      'helper.refused': '助手拒绝写这一道。',
      'helper.err.off': '食谱助手暂时无法使用。上面的食谱列表仍然可以使用。',
      'helper.err.limit': '您在短时间内询问助手的次数太多了。请等十分钟后再试。',
      'helper.err.busy': '助手今天已经很忙了，明天再继续服务。上面的食谱列表仍然可以使用。',
      'helper.err.unsafe': '助手给出的内容在这个等级并不安全，因此没有显示。请再试一次，或更换食材。',
      'helper.err.invalid': '请检查食材后再试。不接受链接和过长的内容。',
      'helper.err.expired': '这道食谱已超过一天。请重新询问助手后再推荐。',
      'helper.err.failed': '出了点问题。请再试一次。'
    },
    levels: {
      2: { name: '低度稠', plain: '加稠饮品',
           desc: '能从勺子上流下，但明显比水慢。可用杯子或粗吸管饮用，流动时会在杯壁留下一层薄膜。属于饮品等级，而非食物等级。' },
      3: { name: '流质', plain: '细滑可饮',
           desc: '像浓稠而可以喝的汤一样倾倒。没有颗粒，没有碎块，完全不需要咀嚼。可用杯子或勺子取食，盛在盘中不应保持形状。' },
      4: { name: '糊状',  plain: '细滑无需咀嚼',
           desc: '完全细滑，稠到能在勺中保持形状，但又软到完全不需咀嚼。绝不可黏牙、结块或带纤维。' },
      5: { name: '细碎及湿软', plain: '软嫩细碎、易吞咽',
           desc: '软嫩湿润，剁成极小的碎粒，用叉子轻压即可压碎。任何酱汁都应附着其上，而不是分离出来。' },
      6: { name: '软质及一口量', plain: '软嫩易咀嚼',
           desc: '软到用叉子就能分开，无需用刀。仍需咀嚼，但不应有任何坚硬、粗纤维或干柴的部分。' },
      7: { name: '容易咀嚼', plain: '易咀嚼',
           desc: '质地柔软的普通食物。没有坚硬、酥脆或带筋的部分，也没有难以咀嚼的块状物。' }
    },
    mixed: {
      'cherry-tomato-pasta': '爆开的番茄会渗出大量稀汁。请用煮面水翻拌至乳化成能裹住面条的酱汁，而不是让面条泡在汤水里。',
      'spicy-creamy-ditalini': '酱汁必须裹住每一粒面。若盘底积起汁水，请先收稠或加些芝士末再上桌。',
      'red-braised-pork-belly': '请把汤汁收到能裹住肉末的程度。汤汁太稀，会比肉粒跑得更快。',
      'tomato-egg-stir-fry': '请把汤汁收到能裹住鸡蛋，而不是在盘底积成一滩。汤汁留得太稀，液体和固体在口中移动的速度就不一样。',
      'chicken-noodle-soup': '请将整锅汤搅打细滑，或将汤汁增稠至不再从面条与鸡肉间流走。',
      'chinese-egg-drop-soup': '蛋花漂浮在稀薄的汤中。请搅打细滑，或将汤汁增稠，使两者一同移动。',
      'korean-soft-tofu-soup': '豆腐与蔬菜浸在稀薄的汤中。请搅打细滑，或在食用前将汤汁增稠。',
      'lamb-stew-tomatoes': '请收汁或增稠，直到酱汁挂附在肉与蔬菜上，而不是在周围积成一滩。',
      'ground-beef-curry': '请将酱汁增稠至能裹住肉末与马铃薯，而不是分离出来。',
      'kimchi-ramen': '面条浸在稀薄的汤中。第 7 级以下，请将汤搅打细滑，或不要食用这一道。',
      'watermelon-sorbet': '雪葩在口中会融化成稀薄液体。凡需饮用增稠液体者，无论冷冻状态被评为哪一级，都不应食用。',
      'ratatouille': '普罗旺斯炖菜周围会积起稀薄的菜汁。请收汁，直到酱汁裹住蔬菜而不是流走。',
      'pot-roast': '焖煮的汤汁很稀。上桌前请打匀并增稠成能裹住牛肉的肉汁。',
      'poached-salmon': '鱼浸煮后请充分沥干。只搭配浓稠的酱汁食用，切勿连同煮鱼的汤汁一起上桌。'
    },
    /* RECIPES:zh */
    recipes: {
      "apple-sauce": {
              "title": "自制苹果泥",
              "description": "用新鲜苹果熬煮而成的简单苹果泥，带着温润的香料气息——可做成细滑如丝，也可保留些许颗粒。",
              "ingredients": [
                      {
                              "amount": "1 个中等",
                              "item": "苹果",
                              "note": "约 155-170 克"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "清水"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "糖"
                      },
                      {
                              "amount": "1/8 茶匙",
                              "item": "肉桂粉"
                      }
              ],
              "instructions": [
                      "苹果去皮去核，切成小块。",
                      "在 1 夸脱的小锅中放入苹果块、清水、糖与肉桂粉。",
                      "中火加热至微滚，转中小火加盖煮 20-25 分钟，期间搅拌一两次防止粘底。苹果变软、用叉子可完全压碎即可。",
                      "离火。若要带颗粒的苹果泥，用叉子或土豆压泥器压碎；若要细滑的，用手持搅拌棒或倒入搅拌机打匀。",
                      "若成品过稀，可敞盖小火继续加热至变稠。"
              ],
              "servingTips": [
                      "凡是细泥或质地调整饮食，一律请做细滑版本——用手持搅拌棒打到不留任何颗粒。带颗粒的版本不适用于第 6 级以下。",
                      "苹果皮务必削净；残留的果皮坚韧，在短时间熬煮中不会化开。",
                      "这道苹果泥煮熟后天然柔软、极易打匀，是本站最简单的第 4 级甜点或配菜之一。",
                      "苹果泥常被用来帮助吞服其他食物或药物——与任何药物混合前，请先咨询药师或照护团队。"
              ],
              "dietaryNotes": "天然无麸质、无乳制品，适合纯素。上方营养数据为依据食材估算，因原方未提供。",
              "nutrition": {
                      "basis": "依所列食材按 2 份（共一个中等苹果）估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "avgolemono": {
              "title": "希腊柠檬蛋黄鸡汤",
              "description": "以鸡蛋和柠檬勾芡的希腊鸡肉米汤，全部打匀，让米粒和鸡肉成为汤的一部分，而不是浮在汤里。",
              "ingredients": [
                      {
                              "amount": "1.5 升",
                              "item": "低钠鸡高汤"
                      },
                      {
                              "amount": "300 克",
                              "item": "去骨去皮鸡胸或鸡腿肉"
                      },
                      {
                              "amount": "70 克",
                              "item": "中粒或长粒白米"
                      },
                      {
                              "amount": "2 个大",
                              "item": "鸡蛋，回至室温"
                      },
                      {
                              "amount": "60 毫升",
                              "item": "鲜柠檬汁",
                              "note": "约 2 个柠檬"
                      },
                      {
                              "amount": "适量",
                              "item": "盐和白胡椒"
                      }
              ],
              "instructions": [
                      "高汤煮至微滚，放入鸡肉，小火浸煮 15 分钟至熟透，捞出。",
                      "把米放入高汤，小火煮 20 分钟，至米粒非常软烂、开始散开。",
                      "同时把鸡肉撕成细丝。",
                      "锅离火。碗中把鸡蛋和柠檬汁打至起泡。一边不停搅打，一边非常缓慢地加入一勺热汤，再加第二勺。这样能让蛋液升温而不结块。",
                      "把蛋液倒回锅中，边倒边搅，再放回鸡丝。",
                      "把整锅汤打至完全细滑。回到小火上，搅拌 2 至 3 分钟，至稍微变稠。不要煮沸，否则蛋会结块。",
                      "调味并检查稠度：应能从倾斜的勺上缓慢、顺滑地流下。若还有米粒或鸡肉丝，请过筛。"
              ],
              "servingTips": [
                      "传统做法中，米粒和鸡肉块浸在稀薄的柠檬汤里。这是混合稠度，属于最难安全吞咽的食物之一。把所有东西一起打匀，就是让它达到 3 级的关键改动。",
                      "打碎的鸡肉可能留下不易察觉的细纤维。只要舌头感觉不是完全丝滑，就过筛。",
                      "让汤变稠的是鸡蛋。若打完后太稀，先再小火慢慢加热一会儿，不要急着用增稠剂。",
                      "照片中的面包和迷迭香只适合 7 级的汤。请不要放。"
              ],
              "dietaryNotes": "天然不含麸质和乳制品。含鸡蛋。柠檬很酸；若有人一遇酸就咳嗽，可少放些柠檬汁。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "baked-cinnamon-apples": {
              "title": "烤肉桂苹果",
              "description": "温热软嫩的烤苹果，填入暖心的肉桂糖馅——天然柔软，是一道慰藉人心、易于入口的甜点。",
              "ingredients": [
                      {
                              "amount": "4 个大",
                              "item": "脆甜苹果",
                              "note": "蜜脆、富士或嘎啦苹果最合适"
                      },
                      {
                              "amount": "4 汤匙",
                              "item": "浅色红糖"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "肉桂粉"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "肉豆蔻粉"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "无盐黄油，软化"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "苹果酒或苹果汁"
                      }
              ],
              "instructions": [
                      "烤箱预热至 190°C。在 23×33 厘米的烤盘上薄薄抹一层油。",
                      "将苹果去核，底部保留约 1.2 厘米果肉以兜住馅料。用挖球器或勺子小心挖出果核，形成一个凹槽。",
                      "小碗中将红糖、肉桂粉、肉豆蔻粉与软化黄油拌成松散的碎粒状。",
                      "将肉桂糖馅填入每个苹果中，轻轻压实。",
                      "把苹果放入备好的烤盘，将苹果酒倒入苹果周围的盘底。",
                      "用锡纸紧密覆盖，烘烤 35 分钟。",
                      "揭去锡纸，继续烤 10-15 分钟，至苹果完全软透、用叉子可轻松戳入。果肉应呈半透明且柔软。",
                      "出炉后静置 10 分钟再食用。此时应当软到只用勺子即可取食，几乎无需咀嚼。",
                      "食用时将盘中汁液淋在表面，按喜好可搭配一勺打发奶油或香草冰淇淋。"
              ],
              "servingTips": [
                      "当叉子毫无阻力地插入、果皮轻易与果肉分离时，苹果即已烤好。",
                      "若为细泥饮食，请挖出烤好的果肉，压碎或搅打至细滑。",
                      "请选择烘烤时能保持形状的苹果品种——避免烤后化成糊状的软质品种。",
                      "食用前先用勺子试一下：苹果应能轻松舀起成柔软、易处理的小块。",
                      "这道甜点常见的坚果碎已被刻意略去。柔软的食物中混入坚硬酥脆的颗粒属于混合质地风险——两者所需的咀嚼程度截然不同，这种组合是最难安全处理的情形之一。"
              ],
              "dietaryNotes": "无麸质，并可做成无乳制品版本（使用植物黄油）。按原方不含坚果——略去常见坚果装饰的原因请见食用提示。",
              "nutrition": {
                      "basis": "依所列食材按 4 份（每份一个填馅苹果）估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "banana-custard": {
              "title": "香蕉蛋奶布丁",
              "description": "熟透的香蕉打入细滑的香草蛋奶布丁中，过筛至完全无需咀嚼。三种食材，无需烹煮。",
              "ingredients": [
                      {
                              "amount": "半根中等",
                              "item": "熟香蕉",
                              "note": "60 克——越熟越好"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "现成的细滑香草蛋奶布丁",
                              "note": "180 克"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "香草精"
                      }
              ],
              "instructions": [
                      "将香蕉彻底压成泥。",
                      "将香蕉、蛋奶布丁与香草精搅打至完全细滑。",
                      "若仍有纤维残留，请过细筛。",
                      "冷藏，或按医嘱的温度食用；上桌前请检查质地。"
              ],
              "servingTips": [
                      "照片中的甜点表面装饰有香蕉片与巧克力碎。两者都不适用于第 3 级——该等级不应有任何需要咀嚼的东西。此处评级的是打匀后的蛋奶布丁本身。",
                      "香蕉带纤维，仅靠搅打未必能彻底解决。第 3 步正是让这道甜点真正达到第 3 级、而非接近第 3 级的关键，因此即便看起来已经细滑，也请过筛。",
                      "市售蛋奶布丁各品牌差异很大。第 3 级仍应能从勺上流下，请检查所用产品，若其堆叠成形，请用少许牛奶调稀。",
                      "冷藏后会变硬。若需冷藏，请在完全冷却后重新检查稠度，而非趁温热时判断。"
              ],
              "dietaryNotes": "视所用蛋奶布丁而定，含乳制品与鸡蛋。若需注意麸质，请查看蛋奶布丁成分；许多现成产品以小麦淀粉增稠。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，使用标准现成香草蛋奶布丁。原始资料未提供营养数据，故此为估算值而非实验室检测标签。"
              }
      },
      "banana-smoothie": {
              "title": "香蕉香橙思慕雪",
              "description": "简单绵密的香蕉香橙思慕雪，加入希腊酸奶——细滑可倾倒，自带清甜。",
              "ingredients": [
                      {
                              "amount": "1 根",
                              "item": "香蕉"
                      },
                      {
                              "amount": "1/2 个",
                              "item": "橙子，去皮切块"
                      },
                      {
                              "amount": "1/3 杯",
                              "item": "希腊酸奶"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "清水或牛奶",
                              "note": "乳制或植物奶均可"
                      },
                      {
                              "amount": "1-2 茶匙",
                              "item": "蜂蜜或枫糖浆",
                              "note": "可选"
                      }
              ],
              "instructions": [
                      "将香蕉与橙块粗略切碎，与酸奶、清水（或牛奶）一同放入搅拌机。",
                      "开机搅打至绵密细滑。尝味后按需加蜂蜜调整。"
              ],
              "servingTips": [
                      "请比感觉需要的时间多打一会儿——橙瓣若未打透，会留下细小的纤维丝，这是这杯本应极细滑的饮品中主要的风险所在。",
                      "这杯思慕雪可顺畅倾倒、不保持形状，打好后天然符合第 3 级流质质地。",
                      "若需要可用勺舀起的更稠质地而非饮品，请增加酸奶用量或加入增稠剂，直至达到第 4 级稠度。",
                      "打好后请立即食用——思慕雪放置后会分层或进一步变稀。"
              ],
              "dietaryNotes": "素食。使用植物酸奶与植物奶即为无乳制品版本。",
              "nutrition": {
                      "basis": "每份计；本食谱可做 2 份。"
              }
      },
      "beef-stroganoff": {
              "title": "俄式酸奶油牛肉",
              "description": "用牛肉末和切细的蘑菇做成的酸奶油酱，配切短的鸡蛋面，让每一口都软嫩且大小合适。",
              "ingredients": [
                      {
                              "amount": "1 汤匙",
                              "item": "油"
                      },
                      {
                              "amount": "500 克",
                              "item": "牛肉末"
                      },
                      {
                              "amount": "250 克",
                              "item": "蘑菇，切得极细",
                              "note": "褐蘑菇或白蘑菇"
                      },
                      {
                              "amount": "1 个小",
                              "item": "洋葱，切得极细"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "中筋面粉"
                      },
                      {
                              "amount": "400 毫升",
                              "item": "低钠牛肉高汤"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "伍斯特酱"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "第戎芥末"
                      },
                      {
                              "amount": "150 克",
                              "item": "酸奶油",
                              "note": "回至室温"
                      },
                      {
                              "amount": "250 克",
                              "item": "宽鸡蛋面"
                      },
                      {
                              "amount": "适量",
                              "item": "盐和胡椒"
                      }
              ],
              "instructions": [
                      "大平底锅中热油，把牛肉末炒至上色，压散成小粒。用漏勺盛出。",
                      "把蘑菇和洋葱放入锅中炒 10 分钟，直到蘑菇出水、水分收干，两者都非常软。",
                      "拌入面粉炒 1 分钟，再加入高汤、伍斯特酱和芥末。放回牛肉，小火煮 10 分钟至浓稠。",
                      "同时把面条比包装说明多煮 2 分钟，至非常软。沥干后，直接在漏盆中用厨房剪刀剪成 1.5 厘米长的小段。",
                      "酸奶油放入碗中，先拌入一勺热酱汁，再离火全部倒回锅中。之后不要再煮沸。",
                      "拌入面条。用叉子检查：所有东西都应一压就烂，酱汁应裹住面条而不是流走。"
              ],
              "servingTips": [
                      "经典做法用快速煎过的牛排条。即使是嫩的部位，对 6 级来说仍太硬、纤维太多，所以这一版与美国试验厨房的家常快手版一样，改用炖煮后会变软的牛肉末。",
                      "蘑菇天生有嚼劲。切细并炒到水分全部收干后会完全变软；切片的蘑菇则依然有弹性。",
                      "长面条无法咬成短段，只会整条吞下。煮好后再剪短，让每一段都在 1.5 厘米以内。",
                      "先给酸奶油回温，可以防止它分离。分离的酱汁会变成稀液加颗粒。"
              ],
              "dietaryNotes": "含麸质、鸡蛋和乳制品。改用无麸质面条和玉米淀粉即可做无麸质版本。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "black-sesame-tong-sui": {
              "title": "黑芝麻糊",
              "description": "一碗广式糖水：炒香的黑芝麻与米一同打碎、滤净，煮成的与其说是糊，不如说是温热的丝绸。",
              "ingredients": [
                      {
                              "amount": "150 克",
                              "item": "黑芝麻"
                      },
                      {
                              "amount": "60 克",
                              "item": "糯米",
                              "note": "冷水浸泡至少 2 小时后沥干。用普通白米也可以，只是稠度会薄一些"
                      },
                      {
                              "amount": "1 升",
                              "item": "清水",
                              "note": "分次使用"
                      },
                      {
                              "amount": "80 克",
                              "item": "冰糖",
                              "note": "可按口味增减；用红糖亦可"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "盐",
                              "note": "不是可有可无——正是这一点盐让芝麻的香气不至于发闷"
                      }
              ],
              "instructions": [
                      "黑芝麻入干锅小火炒 3 至 5 分钟，不停晃锅，炒到香气扑鼻、开始噼啪作响。一闻到香味就立刻离火——芝麻一旦炒糊，整锅都会发苦，而且无法补救。炒好后摊凉。",
                      "泡好的糯米沥干，与放凉的芝麻、500 毫升清水一起放入搅拌机。",
                      "高速打足 2 至 3 分钟。停下来刮一刮杯壁，再打一次。这个时间比你以为需要的长得多，而它正是决定成品是「丝」还是「沙」的第一道关口。",
                      "把浆液倒入细筛或豆浆袋中过滤，一边压一边拧，尽量把浆挤出来。筛网里剩下的渣全部丢掉——那就是芝麻的外壳，也正是你要去掉的颗粒感。",
                      "把滤好的浆倒入锅中，加入剩下的 500 毫升水、冰糖与盐。",
                      "小火加热，用刮刀不停搅拌并刮锅底。5 到 10 分钟后米浆中的淀粉会起作用，芝麻糊会在大约半分钟内突然变稠。这一刻千万不能停手，否则立刻粘底发焦。",
                      "尝一下甜度。以实际入口的温度确认稠度，而不是刚离火时，温热食用。"
              ],
              "servingTips": [
                      "第 3 步和第 4 步就是这道糖水的全部功夫。芝麻壳即便用高功率搅拌机也打不碎，不过滤就会留下细微的沙粒感，往往要等到入口才察觉。请打得比你以为的更久，然后无论如何都要过滤。",
                      "广式糖水铺里常在芝麻糊里加汤圆。请不要加。又圆、又黏、大小又正好卡在喉咙，这是食物能同时具备的最糟糕的几项特征；每年春节前后，汤圆都是东亚地区最常见的噎食致死原因之一。",
                      "芝麻糊放凉后会明显变稠，冷藏后更甚。第 4 级应当能在勺中保持形状而不流下；若已稠到需要费力搅动，请用少许温水或牛奶调稀后重新确认。",
                      "若需第 4 级以下的第 3 级，用温水、牛奶或燕麦奶调稀，直到能顺畅地从勺上流下、但仍在勺背留下一层。这道糖水是本站最容易在这两个等级之间调整的之一。",
                      "温热食用，不要滚烫。浓稠的糖水保温时间很长，摸上去的温度往往比实际低。",
                      "黑芝麻在这里不只是好吃：它的钙、铁与镁含量都相当高，而当一个人的饭量变小、口感变软之后，恰恰最容易缺的就是这三样。"
              ],
              "dietaryNotes": "按原方为纯素、不含乳制品，且无麸质——糯米虽名为「糯」，并不含麸质。含芝麻，在加拿大、美国与欧盟均属法定申报过敏原。天然低钠，也是很好的钙与铁的来源。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算，并假设约五分之一的固形物留在了筛网中。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "blueberry-smoothie": {
              "title": "蓝莓思慕雪",
              "description": "蓝莓与酸奶、牛奶一同打匀，滤去果皮后增稠至微稠饮品。",
              "ingredients": [
                      {
                              "amount": "1/2 杯",
                              "item": "蓝莓",
                              "note": "75 克"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "原味酸奶",
                              "note": "120 毫升"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "牛奶",
                              "note": "120 毫升"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "糖",
                              "note": "可选"
                      },
                      {
                              "amount": "按说明",
                              "item": "市售增稠剂",
                              "note": "仅在需要达到医嘱的第 2 级时使用"
                      }
              ],
              "instructions": [
                      "将蓝莓、酸奶、牛奶与糖一同搅打至细滑。",
                      "用细网筛过滤，滤去果皮。",
                      "仅在需要达到医嘱的第 2 级时，按产品说明加入增稠剂。",
                      "按说明静置，搅拌后检测稠度，再行食用。"
              ],
              "servingTips": [
                      "第 2 级指的是饮品的稠度，而非食物的质地。增稠剂的用量取决于所用产品以及医嘱的具体等级，请遵循厂商说明，而非固定的勺数。",
                      "请按增稠剂说明的时间静置后再判断稠度。多数产品会持续增稠数分钟，刚调好时看起来合适的饮品，端上桌时可能已经过稠。",
                      "请以实际食用温度，用 IDDSI 流动测试检测成品。加热或冷藏都会改变其流动性。",
                      "请先过滤再增稠。果籽、果皮与果肉纤维，正是增稠剂无法解决的东西。"
              ],
              "dietaryNotes": "含乳制品。天然无麸质。蓝莓果皮必须滤除；搅拌机无法将其打碎。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，含可选的糖。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "butter-chicken": {
              "title": "黄油鸡",
              "description": "鸡肉用酸奶和香料腌过，在细滑的番茄、黄油奶油酱中炖软，再打碎，让每一勺的质地都一样。",
              "ingredients": [
                      {
                              "amount": "600 克",
                              "item": "去骨鸡腿肉",
                              "note": "去皮及可见脂肪"
                      },
                      {
                              "amount": "150 克",
                              "item": "原味酸奶",
                              "note": "腌料用"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "柠檬汁",
                              "note": "腌料用"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "印度综合香料（garam masala）",
                              "note": "腌料 1 茶匙，酱汁 1 茶匙"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "温和辣椒粉",
                              "note": "克什米尔辣椒粉，主要为上色而非辣味"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "孜然粉"
                      },
                      {
                              "amount": "40 克",
                              "item": "黄油"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "洋葱，切碎"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "蒜蓉和姜蓉"
                      },
                      {
                              "amount": "400 克",
                              "item": "番茄泥（passata）"
                      },
                      {
                              "amount": "40 克",
                              "item": "腰果",
                              "note": "用热水泡 15 分钟"
                      },
                      {
                              "amount": "120 毫升",
                              "item": "重奶油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "干葫芦巴叶（kasuri methi）",
                              "note": "磨成粉"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "糖"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐"
                      }
              ],
              "instructions": [
                      "把酸奶、柠檬汁、1 茶匙综合香料、辣椒粉和孜然粉拌匀。裹匀鸡肉，至少腌 1 小时，或冷藏过夜。",
                      "锅中融化黄油，放入洋葱炒 8 分钟至软，再加姜蒜蓉炒 1 分钟。",
                      "加入番茄泥、沥干的腰果和少许水，小火煮 10 分钟。打至完全细滑，再过筛倒回锅中。",
                      "连同腌料放入鸡肉，盖上锅盖小火炖 20 分钟，至鸡肉熟透并非常软嫩。",
                      "捞出鸡肉，用料理机点动打碎，直到没有一块超过 4 毫米。",
                      "放回酱汁中，加入奶油、剩余的综合香料、葫芦巴叶粉、糖和盐。小火煮 5 分钟，至酱汁厚厚地裹住鸡肉。",
                      "用叉子检查：鸡肉应在酱汁中聚在一起，没有稀酱从叉齿间流下。"
              ],
              "servingTips": [
                      "餐厅的黄油鸡是一块块烤鸡浸在酱里。鸡肉纤维多，即使煮得好也可能有嚼劲，所以在 5 级，要先在酱汁中炖软，再打碎。",
                      "让酱汁浓稠细滑的是腰果，而且已打匀过筛，不会留下硬物。若对坚果过敏可不放，改为多加一勺奶油。",
                      "干葫芦巴叶又干又薄如纸，加入前请先磨成粉。",
                      "白米饭不是 5 级：它会散成一粒粒。请搭配细滑的马铃薯泥或 5 级的粥，而不是照片中的馕，并去掉薄荷叶。"
              ],
              "dietaryNotes": "含乳制品和腰果。天然不含麸质。克什米尔辣椒粉很温和，但若有人稍遇辣味就咳嗽，请不要放。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "butternut-squash-bisque": {
              "title": "奶油南瓜浓汤",
              "description": "细滑如丝、自带甘甜的胡桃南瓜汤，加入淡奶油与温润香料提味——一碗纯粹的慰藉。",
              "ingredients": [
                      {
                              "amount": "900 克",
                              "item": "胡桃南瓜，去皮切块",
                              "note": "可使用预切南瓜以节省时间"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "洋葱，切丁"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "4 杯",
                              "item": "低钠鸡汤或蔬菜汤"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "淡奶油",
                              "note": "无乳制品可用全脂椰浆替代"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "肉豆蔻粉"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "肉桂粉"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "白胡椒粉"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "黄油"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "枫糖浆",
                              "note": "可选，增添甜味"
                      }
              ],
              "instructions": [
                      "大锅中中火融化黄油，下洋葱与蒜末，炒至变软出香，约 5 分钟。",
                      "加入南瓜块翻炒，使其均匀裹上黄油。",
                      "倒入高汤煮沸，转小火加盖炖 25-30 分钟，至南瓜非常软烂、用叉子可轻易戳透。",
                      "离火，用手持搅拌棒将汤打至完全细滑如丝。也可分批用普通搅拌机处理，注意热液体的安全。",
                      "将打好的汤倒回锅中小火加热，拌入淡奶油、肉豆蔻、肉桂、白胡椒，如使用枫糖浆也一并加入。",
                      "小火加热并不时搅拌，至整锅热透。加入奶油后切勿煮沸。",
                      "试味并调整调味。汤应当完全细滑、毫无颗粒。如有需要，可再次搅打以确保彻底顺滑。",
                      "盛入温过的碗中，表面淋少许奶油画圈。细滑的质地让这道汤在吞咽困难时格外好入口。"
              ],
              "servingTips": [
                      "这道浓汤本身就很细滑，如需更极致的顺滑，可用细网筛过滤一遍。",
                      "汤放凉后会变稠。重新加热时可加些高汤调至理想稠度。",
                      "以温热而非滚烫的温度食用——过烫会造成烫伤并加重吞咽困难。",
                      "可按份量分装冷冻，方便日后加热食用。"
              ],
              "dietaryNotes": "无麸质，并可做成无乳制品版本。使用自制高汤时钠含量较低。质地极为细滑，适合吞咽困难者的饮食。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算，含可选的枫糖浆。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "carrot-ginger-soup": {
              "title": "胡萝卜姜汤",
              "description": "胡萝卜和鲜姜在高汤中炖软，再打匀过筛，成为一碗色泽明亮、细滑、能从勺上流下的浓汤。",
              "ingredients": [
                      {
                              "amount": "2 汤匙",
                              "item": "橄榄油或黄油"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "洋葱，切碎"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "鲜姜，去皮磨蓉",
                              "note": "不要用姜粉：见食用提示"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "大蒜，切碎"
                      },
                      {
                              "amount": "700 克",
                              "item": "胡萝卜，去皮切薄片"
                      },
                      {
                              "amount": "1 升",
                              "item": "低钠蔬菜或鸡高汤"
                      },
                      {
                              "amount": "120 毫升",
                              "item": "椰奶或淡奶油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "苹果醋",
                              "note": "最后拌入"
                      },
                      {
                              "amount": "适量",
                              "item": "盐和白胡椒"
                      }
              ],
              "instructions": [
                      "大锅中火热油，放入洋葱炒 8 分钟，至软而透明。",
                      "加入姜蓉和蒜，炒 1 分钟至出香。",
                      "加入胡萝卜和高汤，煮沸后盖上锅盖，小火炖 25 至 30 分钟，直到用叉子一压，胡萝卜片就毫无阻力地扁掉。",
                      "打至完全细滑；若用台式搅拌机，请分批进行。搅打时间要比看起来需要的更久：胡萝卜和姜都会留下纤维。",
                      "用汤勺背把汤压过细筛，丢弃留在筛中的渣。",
                      "倒回锅中，拌入椰奶和醋，调味。加热至温热，不要煮沸。",
                      "检查稠度：3 级应能从倾斜的勺上缓慢、顺滑地流下，并留下一层挂附。若立住不动，加高汤稀释；若像水一样流走，再多煮几分钟。"
              ],
              "servingTips": [
                      "原食谱本来就是打匀的汤。让它真正达到 3 级、而不是差不多 3 级的，是第 5 步：姜蓉中的丝状纤维，搅拌机只能打短，不能去除，而这正是 3 级必须排除的东西。",
                      "胡萝卜要切薄，才能熟得均匀。中间仍硬的厚片，打完后会留下沙沙的口感。",
                      "去掉照片里的装饰。香草、辣椒碎、籽和面包丁都会让细滑的汤变成混合稠度。",
                      "汤放久了会变稠，冷藏后更稠。每次重新加热都要再检查一次。"
              ],
              "dietaryNotes": "使用橄榄油、蔬菜高汤和椰奶时为纯素，不含乳制品和麸质。请查看高汤标签是否含麸质。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "cherry-tomato-pasta": {
              "title": "小番茄意面",
              "description": "小番茄在橄榄油与蒜香中爆开，拌入长条意面，再加罗勒与帕玛森芝士。整道菜做完，差不多就是水烧开的工夫。",
              "ingredients": [
                      {
                              "amount": "500 克",
                              "item": "小番茄",
                              "note": "整颗下锅；加热后自己会爆开"
                      },
                      {
                              "amount": "400 克",
                              "item": "意大利直面或扁面"
                      },
                      {
                              "amount": "4 汤匙",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "4 瓣",
                              "item": "蒜，切薄片"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "辣椒碎",
                              "note": "可选"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "盐",
                              "note": "另需足量的盐用于煮面水"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "糖",
                              "note": "番茄偏酸时才加"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "煮面水",
                              "note": "沥面前先盛出来"
                      },
                      {
                              "amount": "一小把",
                              "item": "新鲜罗勒，撕碎"
                      },
                      {
                              "amount": "40 克",
                              "item": "帕玛森芝士，刨片或擦末"
                      },
                      {
                              "amount": "适量",
                              "item": "黑胡椒"
                      }
              ],
              "instructions": [
                      "大锅中加足量盐的水，烧开备用。",
                      "宽口锅中以中小火热橄榄油，下蒜片与辣椒碎（如使用）。煎约 2 分钟至蒜片呈浅金色、香气四溢，但不要上色过深。",
                      "整颗小番茄连同盐、以及视情况加的那撮糖一起下锅。煮 12 至 15 分钟，番茄变软后用勺背压一压，直到大部分爆开、汁水融进油里。",
                      "同时把意面煮至弹牙，沥干前先留出 150 毫升煮面水。",
                      "把沥干的意面倒入番茄中，再加一大勺煮面水。开火快速翻拌一两分钟：面水里的淀粉与油会乳化成酱汁，裹住面条，而不是沉在底下。",
                      "离火，拌入撕碎的罗勒与大部分芝士。最后撒黑胡椒与剩下的芝士。"
              ],
              "servingTips": [
                      "这道菜评定为第 7 级，而这个等级是有实际意义的。长条意面没法像大多数食物那样被嚼短——它是以入口时的长度被吞下去的。它适合咀嚼与吞咽功能正常的人，不适用于更低的等级。",
                      "小番茄的皮比大番茄更韧，爆开之后皮会一卷一卷地留在锅里。第 7 级没问题；再低的等级就不行了。",
                      "若要调整到第 6 级：煮好后直接在碗里用厨房剪把面剪短，番茄下锅前先去皮，并略去罗勒叶。芝士请擦成细末，而不是刨成薄片。",
                      "若要第 5 级，请改用本站的通心粉粒版本。把长面剪短，只能得到合适的长度，却得不到合适的形状，酱汁依然挂不住。",
                      "煮面水比听上去重要得多。没有它，油和番茄汁会各自分离、从面条上流走，既不好吃，也更难吞咽。请翻拌到酱汁真正裹住面条为止。"
              ],
              "dietaryNotes": "素食。含麸质与乳制品。对辣味敏感者请略去辣椒碎。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "chicken-golden-soup": {
              "title": "金汤鸡肉星星面汤",
              "description": "一碗舒缓的金黄色鸡汤，配上星星造型的迷你意面，温和而滋养。",
              "ingredients": [
                      {
                              "amount": "450 克",
                              "item": "去骨去皮鸡胸肉"
                      },
                      {
                              "amount": "8 杯",
                              "item": "低钠鸡汤"
                      },
                      {
                              "amount": "1 杯",
                              "item": "星星面",
                              "note": "星形或其他小颗粒汤面"
                      },
                      {
                              "amount": "2 根中等",
                              "item": "胡萝卜，切极细丁"
                      },
                      {
                              "amount": "2 根",
                              "item": "芹菜，切极细丁"
                      },
                      {
                              "amount": "1 个小",
                              "item": "洋葱，切细丁"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "新鲜欧芹，切碎"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "姜黄粉",
                              "note": "增添金黄色泽并具抗炎作用"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "橄榄油"
                      }
              ],
              "instructions": [
                      "鸡胸肉以胡椒调味。大锅中以中火将鸡汤加热至微滚。",
                      "将整块鸡胸放入微滚的汤中，转小火加盖煮 15-20 分钟，至鸡肉熟透且非常软嫩。",
                      "取出鸡肉静置 10 分钟，用两把叉子撕成细小软嫩的肉丝。鸡肉应当毫不费力地散开。",
                      "同一锅中加橄榄油，中火加热，下洋葱、胡萝卜与芹菜，炒至非常软烂，约 8 分钟。",
                      "加入蒜末与姜黄粉，翻炒 1 分钟至出香。",
                      "倒入鸡汤煮沸，加入星星面，按包装说明煮 8-10 分钟，直至非常软烂。",
                      "将鸡肉丝放回锅中。此时面应当软到用叉子就能压碎。",
                      "拌入新鲜欧芹，试味并调整调味。这锅汤应当暖心且易于入口。",
                      "若吞咽困难，可直接食用，也可略微压碎，使面与鸡肉进一步融合。"
              ],
              "servingTips": [
                      "将面煮得比包装说明略久一些，可获得更柔软的质地。",
                      "蔬菜切得极细，使其完全无需咀嚼。",
                      "鸡肉应当软到在汤中一碰即散。",
                      "若为细泥饮食，请将整锅汤搅打至完全细滑后再食用。"
              ],
              "dietaryNotes": "可用米制意面或不放面，做成无麸质版本。使用自制高汤即为低钠版本。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算，并按方使用低钠高汤。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "chicken-noodle-soup": {
              "title": "经典鸡汤面",
              "description": "从零开始熬制的鸡汤面，以慢火熬成的自制高汤为底，配上鸡肉丝与软嫩的鸡蛋面。",
              "ingredients": [
                      {
                              "amount": "2 汤匙",
                              "item": "植物油"
                      },
                      {
                              "amount": "4 茶匙",
                              "item": "粗盐，分次使用"
                      },
                      {
                              "amount": "900 克",
                              "item": "带骨带皮鸡块",
                              "note": "最好是鸡腿与鸡胸混合"
                      },
                      {
                              "amount": "8 杯",
                              "item": "低钠鸡高汤"
                      },
                      {
                              "amount": "4 杯",
                              "item": "冷水"
                      },
                      {
                              "amount": "2 枝",
                              "item": "百里香"
                      },
                      {
                              "amount": "1 片",
                              "item": "香叶"
                      },
                      {
                              "amount": "1 个小",
                              "item": "黄洋葱，粗切",
                              "note": "约 1.25 杯"
                      },
                      {
                              "amount": "2 根",
                              "item": "芹菜，切约 3 毫米薄片",
                              "note": "约 1.25 杯"
                      },
                      {
                              "amount": "1 根大",
                              "item": "胡萝卜，去皮切约 3 毫米薄片",
                              "note": "约 1 杯"
                      },
                      {
                              "amount": "170 克",
                              "item": "宽鸡蛋面",
                              "note": "下锅前先掰短，或改用星星面等小颗粒面型——长面条是这碗汤唯一真正的风险"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "现磨黑胡椒"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "新鲜欧芹，切细碎"
                      }
              ],
              "instructions": [
                      "大号深锅中中大火烧热油。鸡块四面以 2 茶匙盐调味，鸡皮朝下放入锅中，不翻动地煎至一面金黄，约 5 分钟。翻面再煎至另一面金黄，约 5 分钟。",
                      "加入高汤、清水、百里香与香叶。中大火加热至将滚未滚，转中小火慢煮，至即读式温度计插入鸡胸最厚处显示 74°C，约 20 至 30 分钟。",
                      "将鸡胸取出放至砧板。鸡腿等深色肉继续煮约 40 分钟后一并取出，全部静置至少 10 分钟。去除鸡皮与骨头后丢弃，将鸡肉撕成软嫩的小块。",
                      "同时取出百里香与香叶丢弃。放入洋葱、芹菜与胡萝卜，中小火保持将滚未滚的状态，不时搅拌，煮至刚刚变软，约 5 分钟。鸡蛋面下锅前先掰成短段，再放入锅中不时搅拌，煮至软烂——要比弹牙状态再多煮一两分钟。",
                      "拌入鸡肉与黑胡椒，按需以剩余的 2 茶匙盐调味。",
                      "分装入碗，撒上欧芹与少许黑胡椒。",
                      "可提前准备：不含面条的汤最多可提前 5 天做好，密封冷藏。食用时将汤在大锅中加热至微滚，下面条煮至弹牙，约 5 分钟。"
              ],
              "servingTips": [
                      "鸡蛋面保持原本的长条状时是真实的噎呛风险——第 6 级以下，请在碗中直接用厨房剪剪短，或改用星星面这类小颗粒面型。",
                      "若为第 5 级，请将鸡肉撕得极细、蔬菜切得极小。鸡胸肉在完全煮熟后，几乎不费力就能撕散。",
                      "若为第 3 至 4 级，请滤出汤汁，将蔬菜与鸡肉加少许高汤搅打细滑，并完全不放面条。",
                      "提前 5 天做好不含面条的汤底，是很好的批量备餐方式，之后再按各自的质地需求单独完成每一碗。"
              ],
              "dietaryNotes": "含麸质（鸡蛋面）；可改用无麸质面条或不放面条，做成无麸质版本。",
              "nutrition": {
                      "basis": "每份计；本食谱可做 8 份。",
                      "flag": "每份 1140 毫克，接近成人每日钠上限的一半。请使用真正低钠的高汤或自制高汤，并在加满 4 茶匙盐之前先尝味。"
              }
      },
      "chinese-egg-drop-soup": {
              "title": "中式蛋花汤",
              "description": "清甜温和的金黄高汤中漂着柔软的蛋花——以慢火熬制的鸡肉香菇高汤为底。",
              "ingredients": [
                      {
                              "amount": "1 只",
                              "item": "整鸡或鸡块",
                              "note": "用于熬汤；原方未注明重量"
                      },
                      {
                              "amount": "适量",
                              "item": "焯水用清水",
                              "note": "原方未注明焯水香料——清水即可"
                      },
                      {
                              "amount": "一小把",
                              "item": "干香菇",
                              "note": "用于香菇高汤；清水泡发 15–30 分钟。原方未注明用量"
                      },
                      {
                              "amount": "几片",
                              "item": "生姜"
                      },
                      {
                              "amount": "2-3 根",
                              "item": "葱",
                              "note": "整根，另备葱花装饰"
                      },
                      {
                              "amount": "几片",
                              "item": "白萝卜"
                      },
                      {
                              "amount": "少许",
                              "item": "绍兴酒"
                      },
                      {
                              "amount": "适量",
                              "item": "盐与白胡椒粉",
                              "note": "为成品蛋花汤调味"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "马铃薯淀粉",
                              "note": "用少量水调成芡汁；按需增减"
                      },
                      {
                              "amount": "3-4 个",
                              "item": "鸡蛋，打散",
                              "note": "原方未注明数量——按想要的蛋花量调整"
                      }
              ],
              "instructions": [
                      "将整鸡与焯水用的所有材料放入锅中，煮 5-10 分钟，倒掉汤水并冲净鸡身上的浮沫。",
                      "制作香菇高汤：干香菇加水浸泡 15-30 分钟。",
                      "将鸡肉放回干净的锅中，加入姜片、葱段与白萝卜。倒入泡香菇的汤汁、绍兴酒，再加清水没过所有材料。大火煮沸后转小火，慢炖 1-2 小时，至鸡肉完全软烂。炖好后过滤高汤。",
                      "制作蛋花汤：将过滤好的鸡汤倒入干净的锅中，加盐与白胡椒粉调味。",
                      "用马铃薯淀粉芡汁勾芡，先加约半杯调好的芡汁，想更浓稠可再添加。",
                      "将蛋液缓缓细流状淋入汤中，边淋边向前甩动，使其凝成柔软的薄蛋花。",
                      "趁热食用，撒上葱花。"
              ],
              "servingTips": [
                      "过滤之后，这道汤对多数质地等级都相当温和——汤体顺滑，蛋花本身柔软。",
                      "原方未注明香料用量与鸡蛋个数——请从少量开始，尝味后再调整，不要凭猜测大量添加。",
                      "第 4 级及以下，请将成品汤略微搅打，使蛋花与细小香菇碎完全细滑，并省略葱花装饰。",
                      "务必将高汤彻底过滤干净——细小的骨渣或姜丝若混入，是真实存在的危险。"
              ],
              "dietaryNotes": "天然不含乳制品。含鸡蛋；若需无麸质，请以日式溜酱油替代豆制调味料。上方营养数据为依据食材估算，因原方未提供。",
              "nutrition": {
                      "basis": "按成品汤 6 份估算。原方多处用量未定，此处假设使用 3 磅重的鸡、4 个鸡蛋，且高汤已过滤、鸡肉另行盛放而非留在汤中。仅供粗略参考。"
              }
      },
      "chinese-silken-tofu": {
              "title": "中式嫩豆腐淋热酱汁",
              "description": "冰镇嫩豆腐淋上香气四溢的温热酱油蒜香葱汁——几乎不需用勺，更谈不上咀嚼。",
              "ingredients": [
                      {
                              "amount": "300 克",
                              "item": "嫩豆腐",
                              "note": "软豆腐亦可"
                      },
                      {
                              "amount": "1.5 汤匙",
                              "item": "植物油",
                              "note": "或任何味道清淡的油"
                      },
                      {
                              "amount": "2/3 杯",
                              "item": "黄洋葱或白洋葱，切细丁"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "葱，切细末"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "生抽或普通酱油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "白砂糖"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "焙香香油"
                      }
              ],
              "instructions": [
                      "揭开豆腐盒一角的塑封膜，保持膜不完全撕下，将盒子倒扣在水槽上方沥去多余水分。再在开口处盖上干净厨房纸，翻扣在平面上，让纸吸走表面水汽。",
                      "在豆腐盒四角各剪一个小口以便进气。将餐盘倒扣在豆腐上，连盘带盒一同小心翻转，让豆腐自然滑落到盘中。放入冰箱冷藏至充分冰凉。",
                      "小锅中加植物油，中火烧热。下洋葱、葱末与蒜末，翻炒 2-3 分钟，至洋葱变软透明。",
                      "转小火。将酱油、糖与香油直接倒入锅中，与炒香的洋葱蒜末拌匀，加热约 1 分钟。离火静置 1 分钟。",
                      "从冰箱取出冰镇嫩豆腐，将温热酱汁均匀淋在豆腐上——豆腐本身完全无需烹煮，开盒即是软嫩状态。"
              ],
              "servingTips": [
                      "嫩豆腐是最柔软的蛋白质来源之一——用勺子几乎不需用力即可压平，是现成的第 4 级基础食材。",
                      "原方中的芝麻与生葱装饰已略去。本食谱评定为第 4 级，而这两样都是细小、坚硬或带纤维的颗粒，不适用于细滑饮食。炒入酱汁中的葱则无妨——它在锅中已完全软化。",
                      "若需完全符合第 3 级，请将豆腐与酱汁一同压碎拌匀至可顺畅倾倒，而不是整块盛放。",
                      "酱汁应温热而非滚烫，直接淋在冰镇豆腐上——冷热对比正是这道菜的妙处，但滚烫的酱汁有烫伤风险。"
              ],
              "dietaryNotes": "素食，亦可做成纯素（请确认糖的来源）。使用日式溜酱油可做成无麸质版本。钠含量很高——若需限钠，请先参阅上方说明。",
              "nutrition": {
                      "basis": "每份计；本食谱可做 2 份。",
                      "flag": "每份含钠 1523 毫克，超过成人每日上限的一半，且几乎全部来自酱油——请选用低钠酱油，并从少于食谱用量开始。"
              }
      },
      "chinese-steamed-egg": {
              "title": "中式蒸蛋",
              "description": "细滑咸香的蒸蛋羹，淋上油亮的酱油香油汁——滑到几乎不需用勺，更谈不上咀嚼。",
              "ingredients": [
                      {
                              "amount": "2 个",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "清水"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "鸡粉"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "酱油",
                              "note": "调酱汁用"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "香油",
                              "note": "调酱汁用"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "糖",
                              "note": "调酱汁用"
                      }
              ],
              "instructions": [
                      "将鸡蛋与清水、鸡粉、盐一同搅打均匀。",
                      "将蛋液过筛入碗中。确认不留任何气泡——若仍有，可用打火机燎破或用勺舀除。",
                      "盖上保鲜膜并戳几个小孔，蒸 15 分钟。蛋羹应刚刚凝固，中心轻轻颤动。",
                      "蒸制期间，用酱油、香油与糖调成简单的酱汁。",
                      "用小刀在蒸好的蛋羹表面划出纹路，淋上酱汁即可食用。"
              ],
              "servingTips": [
                      "这道菜通常会撒的葱花已被略去，因为蛋羹评定为第 4 级，而葱丝并不属于这一等级。若为不受限饮食的人加回配料，请先过滤酱汁，以免混入酥脆的辣椒油碎粒。",
                      "第 2 步过滤蛋液，正是成品蛋羹能够完全细滑的原因。请勿省略。",
                      "务必小火慢蒸。蒸过头的蛋羹会变得橡胶般韧，并析出水分，形成一层稀薄流动的液体，比蛋羹本身更难安全吞咽。",
                      "温热食用，不要滚烫——蛋羹很能保温，容易烫口。"
              ],
              "dietaryNotes": "若以日式溜酱油替代酱油，则天然无麸质。钠含量很高——在提供给需限钠者之前，请先参阅下方营养说明。",
              "nutrition": {
                      "basis": "每份计，依所列食材计算（本食谱可做 2 份）。假设酱汁全部食用。"
              }
      },
      "classic-meatloaf": {
              "title": "经典肉糕",
              "description": "湿润软嫩的肉糕，表面刷上酸甜番茄酱釉——家常、熟悉，且很容易进一步软化以适应更温和的饮食。",
              "ingredients": [
                      {
                              "amount": "2 个大",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "黄洋葱，切成四块"
                      },
                      {
                              "amount": "1 根中等",
                              "item": "胡萝卜，去皮切大块",
                              "note": "切大块只因接下来要放入料理机——最终会被打得极细并混入肉糕中"
                      },
                      {
                              "amount": "1 根",
                              "item": "芹菜，切大块",
                              "note": "同样会被打细；成品中不会残留任何芹菜筋"
                      },
                      {
                              "amount": "1 瓣",
                              "item": "大蒜，去皮"
                      },
                      {
                              "amount": "680 克",
                              "item": "肉末",
                              "note": "最好是牛、猪、小牛肉混合，或 93/7 的火鸡肉末"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "干面包糠"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "新鲜欧芹，切碎",
                              "note": "可另留少量装饰"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "牛奶"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "番茄酱"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "伍斯特酱"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "粗盐"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "粗磨黑胡椒"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "番茄酱",
                              "note": "调酱釉用"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "红糖，压实",
                              "note": "调酱釉用"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "红酒醋",
                              "note": "调酱釉用"
                      }
              ],
              "instructions": [
                      "烤箱预热至 175°C。在 23×13 厘米的吐司模内喷上防粘油。",
                      "大碗中将两个鸡蛋略微打散。",
                      "将洋葱、芹菜、胡萝卜与大蒜放入料理机，打至极细碎——约 1 杯的量。倒入装有蛋液的碗中。",
                      "加入肉末、面包糠、欧芹、牛奶、番茄酱、伍斯特酱、盐与黑胡椒。用手拌匀即可，切勿过度搅拌。轻轻压入备好的模具中。",
                      "小碗中将番茄酱、红糖与红酒醋调成酱釉。在肉糕表面刷上一半酱釉，烘烤 35 分钟。",
                      "刷上剩余酱釉，再烤约 55 分钟，至中心温度达到 74°C 以上、整块肉糕完全软嫩。静置时内部温度还会略微上升。",
                      "出炉后静置 15 分钟，再脱模或切片。"
              ],
              "servingTips": [
                      "一份为两片。由于使用肉末，这道肉糕天然柔软，没有需要咀嚼的整条肌肉纤维——用叉子将一片压碎并拌入一勺额外酱釉，即可轻松达到第 5 级。",
                      "若想更快完成，可将肉馅做成 6 个迷你肉糕放在烤盘上，以 200°C 烤约 25 分钟，确认中心达到 74°C。",
                      "切勿过度搅拌肉馅——揉搓过度会让成品更紧实、更难压散，与柔软质地的目标背道而驰。",
                      "食用时在每片上多淋些酱釉或清淡的肉汁，保持湿润，更易吞咽。"
              ],
              "dietaryNotes": "可用任意单一肉末或混合肉末制作——上方营养数据按牛肉末计算。按原方非无麸质；可改用无麸质面包糠。",
              "nutrition": {
                      "basis": "每份（2 片）计，按牛肉末计算。本食谱共 5 份。"
              }
      },
      "congee": {
              "title": "粥（米粥）",
              "description": "一锅可塑性极强的米粥，小火慢熬至浓稠、绵密、细滑——是本站所有食谱中质地最温和的一道。",
              "ingredients": [
                      {
                              "amount": "1 杯",
                              "item": "白米",
                              "note": "中粒米或长粒米皆可——茉莉香米、寿司米或普通白米都行"
                      },
                      {
                              "amount": "8-10 杯",
                              "item": "清水或高汤",
                              "note": "水越多粥越稀；用高汤可增添风味与营养"
                      },
                      {
                              "amount": "适量",
                              "item": "盐"
                      },
                      {
                              "amount": "可选",
                              "item": "剩米饭",
                              "note": "用于快手做法——见下方快速方法"
                      },
                      {
                              "amount": "可选",
                              "item": "香料",
                              "note": "姜、蒜、葱根"
                      },
                      {
                              "amount": "可选",
                              "item": "根茎类蔬菜",
                              "note": "胡萝卜、芹菜、洋葱——熬高汤时使用"
                      },
                      {
                              "amount": "可选",
                              "item": "香草",
                              "note": "香菜梗、欧芹、香叶"
                      }
              ],
              "instructions": [
                      "将 1 杯生白米与 8-10 杯清水或自制高汤放入大锅中。",
                      "煮沸后转小火，保持稳定的微滚状态。期间不时搅拌，防止粘底。",
                      "敞盖熬煮 1-2 小时，直到米粒化开、释出淀粉，粥体彻底软烂绵密。若过于浓稠，可再加水。",
                      "在最后 20-30 分钟加入盐、姜片及任何想要的调味料。",
                      "当粥变得浓稠、绵密、细滑时即已煮好。可直接食用，也可搭配配料。",
                      "快手做法：将 4 杯剩米饭与 3 杯鸡高汤放入中号锅中，煮沸后小火煮 15-20 分钟，边煮边搅拌至米粒大致化开成粥。可按喜好加高汤调整稠度。"
              ],
              "servingTips": [
                      "经典比例是 1 份米配 8-10 份水或高汤——液体量取偏高值，并以小火慢熬，可得到最细滑、最适合第 4 级的成品。",
                      "全程不时搅拌；既能防止米粒粘底，也能让米粒更快化开。",
                      "若需完全细泥的第 4 级质地，请将煮好的粥搅打细滑。按原方慢熬的白粥，米粒软烂化开，天然更接近第 5 级。",
                      "质地调整饮食请保持配料简单柔软——炸葱酥、炸蒜与烤花生是常见的配粥小料，但不适用于第 6 级以下。淋少许酱油或香油则无妨。"
              ],
              "dietaryNotes": "按原方天然无麸质、无乳制品。改用高汤或加入肉丝，会改变上方的营养估算值。",
              "nutrition": {
                      "basis": "按基础做法估算（1 杯米、9 杯水、一小撮盐，不含任何可选配料），共 6 份。此为估算值，并非实验室检测或实物拍摄的营养标签。"
              }
      },
      "cream-of-mushroom-soup": {
              "title": "奶油蘑菇汤",
              "description": "丝绒般顺滑的蘑菇汤，融合浓郁奶香与咸鲜高汤——温暖、慰藉，质地天然柔软，易于入口。",
              "ingredients": [
                      {
                              "amount": "10 个",
                              "item": "褐菇",
                              "note": "用厨房布擦净"
                      },
                      {
                              "amount": "100 毫升",
                              "item": "淡奶油"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "高汤",
                              "note": "任何种类皆可"
                      },
                      {
                              "amount": "1/2 个",
                              "item": "洋葱，切丁"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "蒜"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "红椒粉"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "蒜粉"
                      },
                      {
                              "amount": "1 枝",
                              "item": "新鲜百里香"
                      },
                      {
                              "amount": "30 毫升",
                              "item": "白葡萄酒",
                              "note": "可选"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "玉米淀粉"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "黄油"
                      }
              ],
              "instructions": [
                      "用厨房布擦去蘑菇上的泥土，切片备用。",
                      "将洋葱与蒜切成细丁。",
                      "锅中放入黄油与百里香枝，加热至黄油吸收百里香香气后，取出百里香枝。",
                      "下蘑菇片、洋葱丁与蒜末，不时翻炒，煮至蘑菇中的水分完全蒸发、表面干爽。",
                      "倒入白葡萄酒刮起锅底精华，煮至酒液完全蒸发。",
                      "加入高汤煮沸，拌入红椒粉与蒜粉。",
                      "将玉米淀粉与等量清水调成芡汁，搅拌至完全无颗粒。",
                      "汤沸腾后加入芡汁，转小火慢煮至汤体变稠。",
                      "汤变稠后拌入淡奶油，温热食用。"
              ],
              "servingTips": [
                      "蘑菇切得越薄，成品质地越柔软，几乎不需咀嚼。",
                      "若想要更细滑的口感，可在加奶油之前将一半的汤搅打细滑。",
                      "汤放凉后会变稠，重新加热时可按需添加高汤。",
                      "以温热而非滚烫的温度食用，以免烫伤——吞咽困难时这一点尤为重要。"
              ],
              "dietaryNotes": "使用玉米淀粉时为无麸质。如需无乳制品版本，可用椰浆替代淡奶油。",
              "nutrition": {
                      "basis": "依所列食材按 3 份估算，含可选的白葡萄酒。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "creamy-polenta": {
              "title": "奶香玉米糊（Polenta）",
              "description": "玉米粉在牛奶和水中慢慢煮到每一粒都软，拌入黄油和帕玛森奶酪，并保持在能从勺上滑落的软度。",
              "ingredients": [
                      {
                              "amount": "150 克",
                              "item": "细玉米粉或意式玉米粉",
                              "note": "不用速食款；见食用提示"
                      },
                      {
                              "amount": "750 毫升",
                              "item": "水"
                      },
                      {
                              "amount": "500 毫升",
                              "item": "牛奶",
                              "note": "另备一些用于调稀"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "30 克",
                              "item": "黄油"
                      },
                      {
                              "amount": "40 克",
                              "item": "帕玛森奶酪，磨得极细"
                      }
              ],
              "instructions": [
                      "厚底锅中把水、牛奶和盐煮至微滚。",
                      "一边不停搅拌，一边把玉米粉细细倒入，避免结块。",
                      "转至最小火，煮 35 至 40 分钟，每隔几分钟用木勺搅拌并刮锅底，直到取一点在指间搓开，完全细滑、没有颗粒感。",
                      "拌入黄油和帕玛森奶酪至融化。",
                      "用手持搅拌棒打 30 秒，去掉最后一点颗粒感。",
                      "加热牛奶调稀，直到能在勺上保持形状、一斜就轻松滑落。立即食用。"
              ],
              "servingTips": [
                      "软玉米糊本来就接近 4 级。阻碍它的有两点：颗粒感和凝固变硬。长时间熬煮加上短暂搅打解决前者；趁热、保持松软食用解决后者。",
                      "玉米糊放凉会凝固，十分钟内就可能从能舀变成一整块。硬的玉米糊不是 4 级。请保温，一变紧就拌入更多热牛奶。",
                      "速食玉米粉熟得快，但颗粒感更重。传统的细玉米粉口感更细滑。",
                      "照片中的软玉米糊上放着焖小牛腱和香草碎。4 级时，搭配的任何酱汁都必须打成与玉米糊相同的质地，绝不能整块浇在上面。"
              ],
              "dietaryNotes": "若帕玛森奶酪使用非动物凝乳酶制作，则为素食。天然不含麸质。含乳制品。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "creamy-scrambled-eggs": {
              "title": "奶香炒蛋",
              "description": "小火慢炒、不停搅动而成的细嫩炒蛋，蛋花细小柔软——是最容易准备、也最温和的蛋白质之一。",
              "ingredients": [
                      {
                              "amount": "4 个大",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "1/8 茶匙",
                              "item": "粗盐",
                              "note": "可按口味增加"
                      },
                      {
                              "amount": "1/2 汤匙",
                              "item": "黄油或橄榄油"
                      },
                      {
                              "amount": "可选",
                              "item": "现磨黑胡椒与香葱碎",
                              "note": "食用时添加"
                      }
              ],
              "instructions": [
                      "将鸡蛋打入中号碗中，加盐，搅打至顺滑起泡。静置 5 至 10 分钟。",
                      "中小火在不粘锅中融化黄油。待黄油开始滋滋作响时，再将蛋液搅打一次后倒入锅中。立即用软质铲在锅中不停画小圈，直到蛋液略微变稠、开始形成极细小的蛋花，约 30 秒。",
                      "改为在锅中大幅度来回推拌，直到形成较大、绵软、用叉子即可压散的蛋花，约 20 秒。",
                      "当鸡蛋刚刚凝固、局部仍略显湿润时，将锅离火静置几秒让余温收尾。最后拌匀即可盛出，按喜好再撒少许盐、现磨黑胡椒与新鲜香草。"
              ],
              "servingTips": [
                      "小火慢炒、持续搅动，正是蛋花保持细小、柔软、湿润的关键——这天然就是全站最温和的蛋白质之一。",
                      "盛盘后用叉子将炒蛋轻轻压碎，即可轻松达到第 4 级。",
                      "第 4 级及以下请略去香葱碎与现磨黑胡椒——改为拌入少许额外的黄油或淡奶油以增加湿润度。",
                      "切勿将鸡蛋炒至完全定型或上色——过熟的炒蛋会变得干散易碎，反而更难处理。"
              ],
              "dietaryNotes": "无麸质。天然低碳水。以橄榄油替代黄油即为无乳制品版本。",
              "nutrition": {
                      "basis": "每份计（本食谱可做 2 份）。"
              }
      },
      "creamy-tomato-soup": {
              "title": "奶油番茄汤",
              "description": "番茄汤中加入淡奶油与番茄泥增稠，再搅打并过滤，直至不留任何籽与皮。",
              "ingredients": [
                      {
                              "amount": "1 杯",
                              "item": "低钠番茄汤",
                              "note": "240 毫升"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "淡奶油",
                              "note": "30 毫升"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "细滑番茄泥",
                              "note": "15 毫升"
                      },
                      {
                              "amount": "适量",
                              "item": "盐与调味料"
                      },
                      {
                              "amount": "按说明",
                              "item": "市售增稠剂",
                              "note": "仅在需要达到医嘱的第 3 级时使用"
                      }
              ],
              "instructions": [
                      "小火温热汤体，切勿煮沸。",
                      "拌入淡奶油与番茄泥。",
                      "如有需要，搅打至完全细滑，随后过滤，滤除所有籽与碎块。",
                      "若仍比医嘱的第 3 级更稀，请按产品说明增稠。",
                      "以实际食用温度检测稠度，确保成品细滑，无颗粒、无纤维。"
              ],
              "servingTips": [
                      "第 3 步强调过滤，原因全在番茄籽与番茄皮。它们经得住搅打，细小到容易被忽略，而这正是第 3 级要排除的东西。",
                      "照片中的罗勒与奶油花纹只是摆盘。第 3 级不适合使用香草；将奶油拌入汤中则无妨。",
                      "增稠剂是最后手段，而非食材。请先搅打与过滤，只有当汤仍稀于医嘱等级时，再按产品自身说明添加。",
                      "罐装番茄汤即便标注低钠，含钠量通常仍然偏高。自行加盐前请先尝味。"
              ],
              "dietaryNotes": "含乳制品。请查看罐装汤是否含麸质，麸质常被用作增稠剂。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，使用低钠罐装汤。原始资料未提供营养数据，故此为估算值而非实验室检测标签。"
              }
      },
      "egg-salad": {
              "title": "鸡蛋沙拉",
              "description": "经典的奶香鸡蛋沙拉，加入芹菜、香葱与少许全粒芥末——柔软、湿润，易于用勺舀取。",
              "ingredients": [
                      {
                              "amount": "8 个",
                              "item": "水煮蛋，去壳"
                      },
                      {
                              "amount": "1/2 根",
                              "item": "芹菜，切极细丁",
                              "note": "约 1/3 杯——也可以不放；其纤维筋络是这道菜主要的质地风险"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "蛋黄酱"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "香葱，切细圈"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "鲜柠檬汁"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "全粒芥末酱"
                      },
                      {
                              "amount": "适量",
                              "item": "粗盐与现磨黑胡椒"
                      },
                      {
                              "amount": "可选",
                              "item": "红椒粉",
                              "note": "食用时撒上"
                      }
              ],
              "instructions": [
                      "将鸡蛋粗略切块后放入中号碗中，用叉子略微压碎，使蛋黄散开成柔软而带块状的质地。加入芹菜、蛋黄酱、香葱、柠檬汁与芥末酱，拌匀后以盐和胡椒调味。",
                      "盛入餐碗中，撒上红椒粉。"
              ],
              "servingTips": [
                      "通常搭配的饼干已被略去——饼干又硬又脆，与柔软的沙拉同食，正好构成最难处理的混合质地。请改用勺子食用。",
                      "用叉子或刀面将鸡蛋压得比普通鸡蛋沙拉更碎，直到不剩明显颗粒，即可轻松达到第 5 级。",
                      "若需第 4 级，请将成品沙拉连同一勺额外的蛋黄酱在料理机中短暂打匀至细滑。",
                      "芹菜务必切得极细，或干脆不放——其纤维筋络是这道菜中少数真正有风险的质地。"
              ],
              "dietaryNotes": "按原方即为无麸质。鸡蛋带来较高胆固醇——需要留意胆固醇摄入者请注意。",
              "nutrition": {
                      "basis": "每份计；本食谱可做 4 份。"
              }
      },
      "fluffy-pancakes": {
              "title": "松软松饼",
              "description": "用简单的自制面糊做成的经典松软松饼——一顿温和的早餐，很容易浸透糖浆以增加湿润度。",
              "ingredients": [
                      {
                              "amount": "2 杯",
                              "item": "中筋面粉"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "细砂糖或代糖"
                      },
                      {
                              "amount": "4 茶匙",
                              "item": "泡打粉"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "小苏打"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "1.75 杯",
                              "item": "牛奶"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "黄油，融化后略微放凉"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "纯香草精"
                      },
                      {
                              "amount": "1 个大",
                              "item": "鸡蛋"
                      }
              ],
              "instructions": [
                      "大碗中混合面粉、糖（或代糖）、泡打粉、小苏打与盐。中间挖一个坑，倒入牛奶、融化黄油、香草精与鸡蛋。",
                      "先用打蛋器将湿性材料搅匀，再缓缓拌入粉类，混合至顺滑（略有小疙瘩无妨）。面糊应浓稠绵密——若稠到难以顺畅倒出，可分次加入少许牛奶调整。",
                      "将面糊静置，同时预热平底锅或煎板。",
                      "不粘锅或煎板以中小火加热，抹上少许黄油薄薄润锅。倒入 1/4 杯面糊，轻轻摊成圆形。",
                      "当底面金黄、表面开始冒泡时，用锅铲翻面，煎至另一面金黄。剩余面糊依此重复。",
                      "可搭配蜂蜜、枫糖浆、水果、冰淇淋或冻酸奶食用，也可直接享用。"
              ],
              "servingTips": [
                      "松饼这类蓬松海绵状的质地，对某些吞咽困难者而言其实比看起来更棘手——海绵结构会吸收唾液并膨胀。请让松饼充分浸透糖浆或稀薄的酱汁后再食用，不要干吃。",
                      "以更低的火候多煎一会儿，可得到更紧实、不那么蓬松的松饼，有些人会觉得更容易、也更安全地处理。",
                      "若需更柔软的质地，请将松饼撕成小块，在温热糖浆中浸泡一分钟后再食用，而不是整张端上。",
                      "评定在第 6 级以下者请完全避开松饼——蓬松的海绵质地不适用于细碎、细泥或流质饮食。"
              ],
              "dietaryNotes": "素食。按原方非无麸质；通常可用 1:1 无麸质面粉替代。",
              "nutrition": {
                      "basis": "每张松饼计（本食谱约可做 12 张；一般一份为 2 张）。"
              }
      },
      "ground-beef-curry": {
              "title": "牛肉末咖喱",
              "description": "一道浓郁快手的日式咖喱，以牛肉末、马铃薯与胡萝卜炖煮——用咖喱块勾芡，再加一小块黑巧克力增添层次。",
              "ingredients": [
                      {
                              "amount": "450 克",
                              "item": "牛肉末",
                              "note": "肥瘦比 90/10"
                      },
                      {
                              "amount": "5 瓣",
                              "item": "蒜，切细末"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "姜，切细末"
                      },
                      {
                              "amount": "半个大",
                              "item": "洋葱，切细丁"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "马铃薯，去皮切约 1.2 厘米小丁",
                              "note": "切小丁才能在短时间炖煮中均匀熟透"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "胡萝卜，切细丁"
                      },
                      {
                              "amount": "2 块",
                              "item": "日式咖喱块",
                              "note": "原方使用 S&B 品牌"
                      },
                      {
                              "amount": "1.5 杯",
                              "item": "清水"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "黑巧克力"
                      }
              ],
              "instructions": [
                      "将蒜与姜切成细末，洋葱切丁，马铃薯切成约 1.2 厘米的小丁，全部备好待用。",
                      "锅中倒油，中火加热，下蒜末、姜末与洋葱，炒约两分钟至香气四溢、略微变软。",
                      "加入牛肉末，边炒边打散，炒至约八成熟。",
                      "放入马铃薯与胡萝卜，翻炒约一分钟，使其裹上香料。",
                      "加入咖喱块与清水，略微搅拌帮助咖喱块化开。加盖小火炖 10 分钟。",
                      "揭盖充分搅拌，最后加入黑巧克力，拌至完全融化融合。此时马铃薯与胡萝卜应已完全软烂。",
                      "可搭配米饭食用，亦可按喜好撒上葱花与香松。"
              ],
              "servingTips": [
                      "马铃薯与胡萝卜一开始就要切成小丁——块越小，在 10 分钟的炖煮中越能均匀地炖至完全软烂。",
                      "牛肉末没有需要咀嚼的肌肉纤维，因此蔬菜炖软之后，整道菜用叉子就能轻松压碎，达到第 5 级质地。",
                      "若需第 4 级，请将成品咖喱压碎或搅打——酱汁本身已浓稠细滑，很容易打匀。",
                      "质地调整饮食请略去香松与葱花装饰；两者都会带来细小、干燥或带纤维的颗粒。"
              ],
              "dietaryNotes": "含麸质（多数日式咖喱块以面糊为基底）与乳制品。请查看咖喱块品牌的过敏原说明；市面上有无麸质咖喱块。",
              "nutrition": {
                      "basis": "每份计。"
              }
      },
      "hummus": {
              "title": "细滑鹰嘴豆泥",
              "description": "鹰嘴豆煮软并去皮，再与芝麻酱、柠檬和冰水一起打发，成为能在勺上立住形状的泥。",
              "ingredients": [
                      {
                              "amount": "2 罐（每罐 400 克）",
                              "item": "鹰嘴豆，沥干冲净"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "小苏打"
                      },
                      {
                              "amount": "120 克",
                              "item": "浅色芝麻酱（中东芝麻酱）",
                              "note": "先在罐中充分搅匀"
                      },
                      {
                              "amount": "60 毫升",
                              "item": "鲜柠檬汁"
                      },
                      {
                              "amount": "1 小瓣",
                              "item": "大蒜"
                      },
                      {
                              "amount": "80–120 毫升",
                              "item": "冰水",
                              "note": "见食用提示"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "孜然粉"
                      }
              ],
              "instructions": [
                      "把鹰嘴豆和小苏打放入锅中，加水没过 5 厘米，小火煮 20 分钟，至非常软烂、豆皮浮起。",
                      "倒入一大碗冷水中，用双手搓揉鹰嘴豆。豆皮浮上来就捞走，一直搓到几乎全部去掉。",
                      "在料理机中把柠檬汁、大蒜和盐打 30 秒，再加入芝麻酱，打至浓稠发白。",
                      "加入鹰嘴豆和孜然粉，打 3 至 4 分钟，中途刮下内壁。",
                      "机器运转时，分次少量加入冰水，再加橄榄油，直到豆泥轻盈、非常细滑。",
                      "用勺子检查：4 级能在勺上保持形状，勺子一斜就轻松滑落，几乎不留残余。若黏勺或呈糊状，一勺一勺再加冰水。"
              ],
              "servingTips": [
                      "大多数鹰嘴豆泥都比 4 级允许的更稠、更黏。芝麻酱是磨碎的种子酱，偏硬的豆泥会糊在口中，不易清干净。这里多加的冰水是最主要的改动，而不只是口味问题。",
                      "让豆泥发沙的是鹰嘴豆的皮。用小苏打煮、再搓掉豆皮，这一步才让它细滑到 4 级。",
                      "请直接原味食用。照片中的一汪橄榄油、整粒鹰嘴豆、红椒粉和欧芹，在 7 级以下都要去掉。尤其是油，流动速度与豆泥不同。",
                      "若要蘸食，请搭配同样是 4 级的东西，比如烤蔬菜泥。皮塔饼、饼干和生蔬菜都不适合。"
              ],
              "dietaryNotes": "纯素，不含乳制品和麸质。含芝麻，在许多国家属于须标示的过敏原。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "joel-robuchon-mashed-potatoes": {
              "title": "侯布雄土豆泥",
              "description": "传奇般极致丝滑的土豆泥，过细筛至如天鹅绒一般——比普通土豆泥更浓郁、更细腻。",
              "ingredients": [
                      {
                              "amount": "1 千克",
                              "item": "马铃薯"
                      },
                      {
                              "amount": "250 克",
                              "item": "无盐黄油，冷藏切丁"
                      },
                      {
                              "amount": "250 毫升",
                              "item": "全脂牛奶，加热"
                      },
                      {
                              "amount": "适量",
                              "item": "盐"
                      },
                      {
                              "amount": "可选",
                              "item": "白胡椒粉",
                              "note": "用于调味"
                      }
              ],
              "instructions": [
                      "将马铃薯洗净。",
                      "放入加盐的冷水锅中开始加热。",
                      "水沸后转小火保持微滚，继续煮至完全软烂、叉子可轻易戳透，约 20-30 分钟。",
                      "沥干水分，放入容器中并盖上布巾保温。",
                      "趁热去皮，放入另一个铺有保鲜膜（中间划一道口）的容器中，以便投入去皮马铃薯并保温。",
                      "用压泥器将马铃薯压入锅中。",
                      "中火加热并搅拌 3-5 分钟，蒸发多余水分。",
                      "用刮板将薯泥过细网筛——正是这一步让薯泥达到完全细滑。",
                      "放回中火，逐次加入冷的黄油丁，用打蛋器搅打使其乳化。",
                      "持续不停搅打，以防乳化状态破裂。",
                      "分次加入温牛奶，直至达到理想的绵密蓬松稠度。",
                      "以盐调味，按喜好可加一小撮白胡椒粉。"
              ],
              "servingTips": [
                      "请选择腊质马铃薯，如 Ratte 或育空黄金——它们能保持结构，吸收更多黄油而不会变黏。",
                      "先用压泥器、再过细网筛，是去除最后一丝颗粒的关键——细泥饮食者切勿省略过筛这一步。",
                      "这款薯泥黄油含量很高；若需达到第 3 级、能从勺上顺畅流下，可再加少许温牛奶调稀。",
                      "以温热而非滚烫的温度食用；经典的叉子旋纹只是摆盘，不影响每一口的细滑程度。"
              ],
              "dietaryNotes": "无麸质。这是一道非常浓郁、高脂肪的料理——若需更清爽的版本，可减少黄油用量，更多依靠温牛奶带来绵密口感。",
              "nutrition": {
                      "basis": "按原方提供的数据，每份计。原方未提供钠与胆固醇的细分数据。"
              }
      },
      "kimchi-ramen": {
              "title": "泡菜拉面",
              "description": "一碗快手的火辣拉面，汤底以泡菜提味，最后配上半熟蛋与葱花。",
              "ingredients": [
                      {
                              "amount": "100 毫升",
                              "item": "菜籽油"
                      },
                      {
                              "amount": "一小把",
                              "item": "韭菜，切段"
                      },
                      {
                              "amount": "150 克",
                              "item": "泡菜，切碎"
                      },
                      {
                              "amount": "200 毫升",
                              "item": "泡菜汁"
                      },
                      {
                              "amount": "200 毫升",
                              "item": "清水"
                      },
                      {
                              "amount": "20 克",
                              "item": "韩式辣椒粉（고춧가루）"
                      },
                      {
                              "amount": "1 包",
                              "item": "拉面"
                      },
                      {
                              "amount": "适量",
                              "item": "小葱，切细圈"
                      },
                      {
                              "amount": "1 个",
                              "item": "半熟蛋，对半切开"
                      }
              ],
              "instructions": [
                      "锅中倒入菜籽油，中火烧热。下韭菜与泡菜碎，翻炒 2 分钟。",
                      "倒入泡菜汁与清水，加入辣椒粉搅匀。大火煮沸后转小火，煮 5 分钟。",
                      "放入拉面，煮 58 秒。",
                      "盛入碗中，放上葱花与半熟蛋。"
              ],
              "servingTips": [
                      "长面条与整片泡菜叶存在真实的噎呛风险——本食谱按原方做法，建议仅限第 7 级（易咀嚼）或普通饮食。",
                      "若要向下调整，请在碗中直接用厨房剪将面条剪成 2-5 厘米的短段，并在下锅前把泡菜切得很细。",
                      "若需更紧实、不流动的质地，请将鸡蛋煮至全熟而非半熟，并切成小丁。",
                      "韩式辣椒粉辣度很高——请先少放，再按口味慢慢增加。"
              ],
              "dietaryNotes": "含麸质（拉面）与鸡蛋。可改用无麸质拉面。",
              "nutrition": {
                      "basis": "依原方营养表（原方未注明份数）。",
                      "flag": "泡菜、泡菜汁与韩式辣椒粉都很咸——若需控制钠摄入，可将泡菜略微冲洗，并改用含钠较低的拉面调味底料。"
              }
      },
      "korean-soft-tofu-soup": {
              "title": "韩式嫩豆腐汤（순두부찌개）",
              "description": "一锅暖身的韩式辣炖汤，以滑嫩的嫩豆腐为主角，配上炖软的蔬菜与一颗凝固的鸡蛋——可随意调整，暖意十足。",
              "ingredients": [
                      {
                              "amount": "约 3 根",
                              "item": "小葱",
                              "note": "切段，葱白与葱绿分开"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "韩式辣椒粉（고춧가루）",
                              "note": "细粉"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "香油"
                      },
                      {
                              "amount": "1 杯",
                              "item": "清水"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "鱼露"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "糖"
                      },
                      {
                              "amount": "1 杯",
                              "item": "茄子，去皮切细丁",
                              "note": "去皮很重要——茄子皮无论炖多久都依然坚韧带丝"
                      },
                      {
                              "amount": "2 棵",
                              "item": "小白菜，切碎",
                              "note": "白色粗梗部分要切得格外细"
                      },
                      {
                              "amount": "1 盒",
                              "item": "嫩豆腐或滑豆腐",
                              "note": "按喜好压碎成合适的大小"
                      },
                      {
                              "amount": "1 个",
                              "item": "鸡蛋",
                              "note": "可选——需煮至蛋黄完全凝固，不可溏心"
                      }
              ],
              "instructions": [
                      "韩式石锅（或普通汤锅）中倒入香油，中火加热。",
                      "油热后下蒜末、葱白与辣椒粉，炒至香气四溢、辣椒粉出香。",
                      "加入清水煮沸，再转小至中火保持微滚，加入糖与鱼露搅匀。",
                      "放入小白菜与茄子，煮至完全软烂、用叉子可轻松压碎，约 5 分钟——比常规做法的 2 分钟更久，因为这里需要的是软糯而非爽脆。",
                      "放入嫩豆腐。这一步最有趣——用勺子把豆腐压成你喜欢的柔软碎块。",
                      "如使用鸡蛋，将蛋打入锅中央后加盖，蒸 5-6 分钟，至蛋白与蛋黄完全凝固——溏心蛋黄会在食用过程中不可控地稀释汤体，因此务必煮透后拌匀。",
                      "撒上剩余葱绿即可享用。"
              ],
              "servingTips": [
                      "本版本略去了传统순두부찌개中的金针菇。其细长菌丝在口中不会断开，在锅里也无法切短，是这道菜中唯一值得直接去掉而非调整的食材。",
                      "茄子去皮与鸡蛋煮透出于同一个理由——茄子皮无论炖多久都坚韧带丝，而溏心蛋黄会在进食过程中稀释汤体。",
                      "若需更低的质地等级，请将豆腐在汤中压得更碎，小白菜切得更细。若需细泥质地，将成品汤搅打至完全细滑。",
                      "对辣味敏感者请减少辣椒粉用量——这锅汤的辣度上升得很快。"
              ],
              "dietaryNotes": "含鱼露与鸡蛋。天然无麸质；若需严格无麸质，请确认辣椒粉品牌。",
              "nutrition": {
                      "basis": "依原方营养计算器（2 份，每份 1.5 杯）。食谱本身约可做 4 份。",
                      "flag": "每份含钠 599 毫克，加之鱼露与韩式辣椒粉本身就咸，请选用低钠鱼露，并在额外加盐前先尝味。"
              }
      },
      "lamb-stew-tomatoes": {
              "title": "番茄炖羊肉",
              "description": "浓郁香料风味的炖羊肉，软嫩羊肉浸在醇厚的番茄汤汁中——慢炖至入口即散。",
              "ingredients": [
                      {
                              "amount": "900 克",
                              "item": "去骨羊腿肉",
                              "note": "切成约 2.5 厘米方块。此处务必坚持使用去骨肉——深色番茄酱汁中很难发现散落的碎骨"
                      },
                      {
                              "amount": "1 罐（800 克）",
                              "item": "番茄碎或整粒番茄"
                      },
                      {
                              "amount": "1 个大",
                              "item": "洋葱，切细丝"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "新鲜大蒜，拍碎"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "蒜粉"
                      },
                      {
                              "amount": "4 汤匙",
                              "item": "卡宴辣椒粉",
                              "note": "按口味调整"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "盐"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "黑胡椒"
                      },
                      {
                              "amount": "10 毫升",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "200 毫升",
                              "item": "高汤（任意种类）",
                              "note": "用清水亦可"
                      }
              ],
              "instructions": [
                      "将羊肉切成约 2.5 厘米的方块，按需修去多余肥油。比常规炖肉切得更小：这样炖煮时能更均匀地变软，且每块熟后大小已经便于处理。",
                      "碗中混合蒜粉、黑胡椒、盐与卡宴辣椒粉，加入橄榄油搅拌成顺滑的料糊。",
                      "将料糊充分抹在每一块羊肉上，确保均匀裹覆。如有多余可留作后用。",
                      "将三瓣大蒜拍碎，一半抹在羊肉上，另一半留作烹煮用。",
                      "洋葱切细丝，与剩余的蒜末拌在一起备用。",
                      "大锅或铸铁锅以大火烧热，将羊肉块各面煎至金黄。分批进行以免锅内过挤。煎好后盛出备用。",
                      "同一锅中放入洋葱与蒜，炒至变软并略微焦糖化，约 5 分钟。",
                      "将羊肉放回锅中，倒入整罐番茄与高汤。加盖小火炖 3-4 小时，或转入 190°C 烤箱烤 2-4 小时。",
                      "当羊肉完全软烂、轻易散开时即已炖好。用叉子按压测试——肉应当毫不费力即可分开。",
                      "炖至软烂后，在锅中用叉子将羊肉进一步压散——第 6 级时每块不应大于 1.5 厘米见方，且轻压即散。",
                      "转大火收汁，至汤汁变稠、能挂在勺背上。",
                      "趁热搭配面条或米饭食用。软嫩的羊肉应当几乎不需咀嚼。"
              ],
              "servingTips": [
                      "当叉子能毫无阻力地将肉撕开时即已炖好——请多检查几块，确保软烂程度均匀。",
                      "若吞咽困难，请将炖好的羊肉切成极小块，或连同汤汁略微压碎。",
                      "酱汁应浓稠到能挂在勺背上——可通过延长收汁或添加液体来调整。",
                      "这道炖菜冷藏可保存最多 3 天，风味会随时间继续融合。"
              ],
              "dietaryNotes": "无麸质。可减少卡宴辣椒粉以降低辣度。可搭配米饭或面条补充碳水。按原方钠含量极高——请参阅上方营养说明。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算，并计入全部香料糊，因其直接抹在肉上。此为估算值，并非实验室检测的营养标签。",
                      "flag": "香料糊中的 3 汤匙盐，折合每份约 5300 毫克钠——超过成人全日上限的两倍。请将盐减至总共约 1 茶匙，改为最后按口味调味；食谱依然成立，而这是在提供给需限钠者之前，最重要的一项调整。"
              }
      },
      "lemon-posset": {
              "title": "柠檬奶冻（Posset）",
              "description": "奶油和糖短暂煮沸，再用柠檬汁凝结成细滑、可用勺舀的甜点。只有三种食材，不用鸡蛋，也不用明胶。",
              "ingredients": [
                      {
                              "amount": "450 毫升",
                              "item": "重奶油"
                      },
                      {
                              "amount": "110 克",
                              "item": "细砂糖"
                      },
                      {
                              "amount": "75 毫升",
                              "item": "鲜柠檬汁",
                              "note": "约 2 个柠檬，过滤"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "细磨柠檬皮屑",
                              "note": "可选；之后会筛掉"
                      }
              ],
              "instructions": [
                      "把奶油、糖和柠檬皮屑放入锅中，慢慢煮沸，边煮边搅至糖溶化。",
                      "保持稳定沸腾 3 分钟。要看着锅，奶油可能突然涨起来。",
                      "离火，拌入柠檬汁。混合物会立刻稍稍变稠。",
                      "倒过细筛，滤入量杯中，确保柠檬皮屑不进入甜点。",
                      "倒入小杯或小烤碗，冷藏至少 3 小时，至凝固。",
                      "用勺子检查：应能保持形状，勺子一斜就轻松滑落，几乎不留残余。若凝得太硬，可拌入一勺奶油使其变软。"
              ],
              "servingTips": [
                      "Posset 之所以凝固，是柠檬的酸让奶油变稠，而不是靠明胶。明胶甜点在口中会融化成稀薄液体，对饮用增稠液体的人有风险；posset 不会。",
                      "筛掉柠檬皮屑是与经典做法唯一真正的不同。柠檬皮丝是细滑甜点中硬而有纤维的小块。",
                      "请像照片中那样原味食用。posset 常搭配的酥饼、莓果和烤坚果都不适合 4 级。",
                      "它非常浓郁。用浓缩咖啡杯盛的小份量，对很多人来说更合适。"
              ],
              "dietaryNotes": "素食，不含麸质。含乳制品。脂肪含量高，适合需要以少量食物摄取更多热量的人。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "lobster-bisque": {
              "title": "龙虾浓汤",
              "description": "经典的奶油贝类浓汤，以自制龙虾高汤为底，搅打至完全无需咀嚼。",
              "ingredients": [
                      {
                              "amount": "4 汤匙",
                              "item": "黄油"
                      },
                      {
                              "amount": "1 个大",
                              "item": "黄洋葱，切丁"
                      },
                      {
                              "amount": "5 根",
                              "item": "芹菜，切丁"
                      },
                      {
                              "amount": "3 根中等",
                              "item": "胡萝卜，切丁"
                      },
                      {
                              "amount": "1 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "适量",
                              "item": "盐与白胡椒粉"
                      },
                      {
                              "amount": "1 枝",
                              "item": "新鲜龙蒿",
                              "note": "或 3/4 茶匙干龙蒿"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "番茄膏"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "红椒粉"
                      },
                      {
                              "amount": "1/8 茶匙",
                              "item": "卡宴辣椒粉"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "中筋面粉"
                      },
                      {
                              "amount": "1 杯",
                              "item": "干白葡萄酒"
                      },
                      {
                              "amount": "1/3 杯",
                              "item": "干雪利酒或奶油雪利酒"
                      },
                      {
                              "amount": "6 杯",
                              "item": "龙虾或贝类高汤",
                              "note": "可按下方做法自制，或使用市售品"
                      },
                      {
                              "amount": "1 枝",
                              "item": "新鲜百里香",
                              "note": "或 1/4 茶匙干百里香"
                      },
                      {
                              "amount": "1 片",
                              "item": "香叶"
                      },
                      {
                              "amount": "1 杯",
                              "item": "淡奶油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "雪利酒醋",
                              "note": "或红/白葡萄酒醋"
                      },
                      {
                              "amount": "300 克",
                              "item": "熟龙虾肉",
                              "note": "盛碗前请先阅读第一条食用提示"
                      },
                      {
                              "amount": "可选",
                              "item": "香葱碎",
                              "note": "装饰用——第 3 级不适用"
                      },
                      {
                              "amount": "1 个大",
                              "item": "洋葱，对半切开",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "2 根",
                              "item": "芹菜，对半切开",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "1 根",
                              "item": "胡萝卜，对半切开",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "蒜，拍碎",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "5 粒",
                              "item": "黑胡椒粒",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "4 枝",
                              "item": "百里香",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "2 片",
                              "item": "香叶",
                              "note": "熬高汤用"
                      },
                      {
                              "amount": "尽量多",
                              "item": "龙虾、虾或蟹壳",
                              "note": "熬高汤用——越多越好"
                      },
                      {
                              "amount": "没过食材",
                              "item": "清水",
                              "note": "熬高汤用"
                      }
              ],
              "instructions": [
                      "大号厚底锅或铸铁锅中以中火融化黄油。",
                      "下洋葱、芹菜、胡萝卜与蒜，以盐和白胡椒调味，不时翻炒至变软但不上色，约 8 分钟。",
                      "加入龙蒿、番茄膏、卡宴辣椒粉与红椒粉，拌匀至番茄膏完全化开。",
                      "加入面粉，拌至完全融合。",
                      "倒入白葡萄酒与雪利酒，转中大火，翻炒至汤汁收干。",
                      "加入高汤、百里香与香叶，以盐和白胡椒调味，加盖慢炖至蔬菜完全软烂，约 20 分钟。",
                      "取出百里香枝与香叶，用手持搅拌棒或分批用桌上搅拌机，将汤打至完全细滑。",
                      "持续搅打至舌尖完全感觉不到任何结块或颗粒感。所需时间往往远超预期。若搅拌机无法达到，请用细网筛过滤。",
                      "将汤倒回锅中以中小火加热，拌入淡奶油与雪利酒醋。",
                      "试味并调整调味。",
                      "盛出食用。第 3 级时碗中只盛浓汤本身——加入龙虾肉或香葱前，请先阅读第一条食用提示。",
                      "自制高汤做法：将对半切开的洋葱、芹菜、胡萝卜，拍碎的蒜、黑胡椒粒、百里香、香叶与虾蟹壳一并放入大汤锅，压实以减少空隙。",
                      "加水没过所有材料，煮沸后转小火慢炖 20-30 分钟。",
                      "过滤。出汤量视情况而定，冷冻可保存最长 6 个月。"
              ],
              "servingTips": [
                      "浓汤本身搅打后属于第 3 级，但这道菜通常搭配的龙虾肉与香葱并不属于。细滑汤体中浮着肉块，属于混合质地，是吞咽风险最高的情形之一。第 3 级时请将两者都不放入碗中，或在第 7 步将龙虾肉与汤一同搅打。",
                      "第 8 步决定了这道汤究竟是不是第 3 级。贝类与芹菜会留下短时间搅打无法打碎的纤维。若舌尖仍能感到颗粒，请过滤。",
                      "即便汤看起来已经细滑，搅打后仍请过滤。不透明的汤中很容易遗漏碎壳，而且入口之前很难察觉。",
                      "汤放凉后会变稠，冷藏后更甚。第 3 级仍应能从勺上流下，因此重新加热时请用少许高汤或牛奶调稀，并在食用前重新检测。"
              ],
              "dietaryNotes": "含贝类与乳制品。按原方非无麸质；面粉可用玉米淀粉替代。原方提供的营养数据另列：饱和脂肪 14 克、膳食纤维 3 克、糖 6 克、钾 687 毫克。",
              "nutrition": {
                      "basis": "每份计，数据随原方提供。本食谱可做 6 份，数值已包含龙虾肉。",
                      "flag": "每份 1146 毫克，约为成人每日上限的一半，而市售贝类高汤通常还会更高。请使用低钠或自制高汤，并在汤收浓之后最后调味。"
              }
      },
      "mango-jam-with-yogurt": {
              "title": "芒果酱配酸奶",
              "description": "细滑清甜的自制芒果酱拌入绵密酸奶——明亮爽口，一勺即成的甜点或小食。",
              "ingredients": [
                      {
                              "amount": "2 杯",
                              "item": "新鲜芒果，切块"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "糖"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "柠檬汁"
                      },
                      {
                              "amount": "可选",
                              "item": "一小撮盐或 1/4 茶匙香草精",
                              "note": "增添风味层次"
                      },
                      {
                              "amount": "食用时",
                              "item": "原味酸奶"
                      }
              ],
              "instructions": [
                      "芒果块放入小锅中，中火加热 5-7 分钟至软化，期间不时搅拌。用勺子或压泥器将芒果压至软烂成泥。",
                      "加入糖与柠檬汁（如使用盐或香草精也一并加入），充分搅匀。",
                      "小火慢煮 15-20 分钟，常搅拌，至浓稠如果酱。将果酱滴在冷勺或冷盘上能保持形状即可。",
                      "完全放凉后装入干净的玻璃瓶，冷藏保存。",
                      "取一勺拌入一杯酸奶中即可享用。"
              ],
              "servingTips": [
                      "第 1 步务必将芒果彻底压碎——靠近果核处的纤维丝是这道食谱主要的质地风险，食用前请仔细检查。",
                      "若需完全细滑、可倾倒的第 3 级质地，请在拌入酸奶前先将做好的果酱搅打一遍。",
                      "质地调整饮食请选用细滑、无果粒、未拌入格兰诺拉麦片的无糖酸奶。",
                      "果酱冷藏约可保存两周——可一次做好分装备用。"
              ],
              "dietaryNotes": "天然无麸质，适合素食。选用植物酸奶即可使整道甜点无乳制品。",
              "nutrition": {
                      "basis": "仅为芒果酱本身的每份计（不含搭配的酸奶）。"
              }
      },
      "mango-lassi": {
              "title": "芒果拉西",
              "description": "熟透的芒果与酸奶、少许小豆蔻一起打匀，再过滤，只留下饮品本身。稠得足以放慢流速，又稀得可以小口啜饮。",
              "ingredients": [
                      {
                              "amount": "250 克",
                              "item": "熟芒果果肉",
                              "note": "约 1 个大芒果，或罐装阿方索芒果浆"
                      },
                      {
                              "amount": "250 克",
                              "item": "全脂原味酸奶",
                              "note": "不要用希腊酸奶；见食用提示"
                      },
                      {
                              "amount": "80 毫升",
                              "item": "冰牛奶",
                              "note": "另备少许用于调整"
                      },
                      {
                              "amount": "1–2 茶匙",
                              "item": "糖或蜂蜜",
                              "note": "依口味；熟芒果可能无需加糖"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "小豆蔻粉"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "盐"
                      }
              ],
              "instructions": [
                      "将芒果、酸奶、牛奶、糖、小豆蔻粉和盐放入搅拌机，高速搅打整整一分钟，直到看不见任何纤维或芒果碎屑。",
                      "倒入细筛，用勺子按压过滤。芒果纤维会缠在刀片上而不是被切断，要靠细筛把它们拦下。",
                      "冷藏 20 分钟。拉西变凉后会稍微变稠。",
                      "搅匀后，在实际饮用的温度下做 IDDSI 流动测试：10 秒后，10 毫升注射器中应剩下 4 至 8 毫升。太稠就一勺一勺加牛奶；太稀则按所开增稠剂的说明调整。",
                      "倒入杯中饮用，不加冰块、坚果或藏红花装饰。"
              ],
              "servingTips": [
                      "这样做的拉西，往往自己就接近 2 级，因为酸奶和熟芒果本身就稠。接近不等于测过：每次都要做流动测试，芒果和酸奶的差别很大。",
                      "希腊酸奶和沥干的凝乳会让饮品稠得多，口感也略带颗粒，可能使它超出 2 级、接近 3 级。只有医嘱为 3 级时才合适。",
                      "照片中插着吸管。除非已建议饮用者使用吸管，否则请用杯子喝：吸管会改变每一口的流速和份量。也请去掉所有装饰。",
                      "冰块融化会稀释饮品，让杯中的拉西比测试时更稀。请改为冷藏。"
              ],
              "dietaryNotes": "素食，天然不含麸质。含乳制品；可改用浓稠的植物酸奶和燕麦奶，但要测试成品，因为植物酸奶的流动性不同。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "mapo-tofu": {
              "title": "麻婆豆腐",
              "description": "嫩滑的软豆腐块在咸香浓郁的肉末酱汁中慢煨——一道快手家常菜，本身对口腔就很温和。",
              "ingredients": [
                      {
                              "amount": "90 克",
                              "item": "猪肉末"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "蒜末"
                      },
                      {
                              "amount": "1 包",
                              "item": "嫩豆腐",
                              "note": "切成约 1.2 厘米小块，或压碎拌入酱汁以获得更软的质地"
                      },
                      {
                              "amount": "1 包",
                              "item": "市售麻婆豆腐酱"
                      },
                      {
                              "amount": "适量",
                              "item": "葱花"
                      }
              ],
              "instructions": [
                      "炒锅中烧热少许油，下蒜末炒至香气四溢。",
                      "放入猪肉末翻炒至接近全熟。",
                      "打开麻婆豆腐酱，与肉末一同翻炒至熟透入味。",
                      "放入嫩豆腐，小火轻轻煨煮，至酱汁变稠、豆腐热透软嫩。",
                      "表面撒上葱花，配热米饭食用。"
              ],
              "servingTips": [
                      "这里的猪肉末与嫩豆腐本身就很柔软——按原方做法，这是本站较为温和的咸香主菜之一。",
                      "将豆腐切成更小的块，或轻轻压碎拌入酱汁，可使质地更接近第 4 级。",
                      "请查看市售酱料包的标签——这类酱料往往钠含量很高，有些还含有发酵豆瓣酱，辣度不低。",
                      "可搭配煮得软烂的白米饭食用；若需要更柔软的主食，可用土豆泥代替米饭。"
              ],
              "dietaryNotes": "含大豆与猪肉。上方营养数据为依据食材估算，因原方未提供——实际数值会因所用市售酱料而有显著差异。",
              "nutrition": {
                      "basis": "按 4 份估算，假设使用 300 克装嫩豆腐与一包约 60 克的麻婆豆腐酱。不含搭配的米饭。酱料包是最大的不确定因素——各品牌差异很大，请查看标签。",
                      "flag": "每份约 600 毫克，几乎全部来自市售酱料包。各品牌差异很大——请查看标签，若需控制钠摄入，可不用整包。"
              }
      },
      "pasta-bolognese": {
              "title": "博洛尼亚肉酱配星星小面",
              "description": "按博洛尼亚做法慢炖的肉酱，加入牛奶、葡萄酒和番茄，配极小的星星意面而不是宽面，让整道菜细碎湿润。",
              "ingredients": [
                      {
                              "amount": "1 汤匙",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "30 克",
                              "item": "黄油"
                      },
                      {
                              "amount": "1 个小",
                              "item": "洋葱，切得极细"
                      },
                      {
                              "amount": "1 根",
                              "item": "西芹，去筋后切得极细"
                      },
                      {
                              "amount": "1 根小",
                              "item": "胡萝卜，磨细"
                      },
                      {
                              "amount": "500 克",
                              "item": "牛肉末",
                              "note": "不要太瘦"
                      },
                      {
                              "amount": "250 毫升",
                              "item": "全脂牛奶"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "现磨肉豆蔻"
                      },
                      {
                              "amount": "250 毫升",
                              "item": "干白葡萄酒",
                              "note": "或改用更多高汤"
                      },
                      {
                              "amount": "400 克",
                              "item": "番茄泥（passata）",
                              "note": "过筛的细滑番茄"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "300 克",
                              "item": "小颗粒意面或星星面",
                              "note": "不超过 4 毫米的面"
                      },
                      {
                              "amount": "上桌时",
                              "item": "磨细的帕玛森奶酪"
                      }
              ],
              "instructions": [
                      "厚底锅中加热橄榄油和黄油，放入洋葱、西芹和胡萝卜，小火炒 10 分钟至完全软烂。",
                      "加入牛肉末和一小撮盐，用勺子压散翻炒，至不见生色。",
                      "加入牛奶和肉豆蔻，小火煮并不时搅拌，直到牛奶完全收干。",
                      "加入葡萄酒，煮至收干，再拌入番茄泥。",
                      "开盖用最小火炖 2 个半至 3 小时，不时搅拌，快粘锅时加少许水。最终应浓稠，没有分离出来的汁水。",
                      "用料理机点动打酱，直到没有任何肉粒超过 4 毫米。",
                      "小面在盐水中比包装说明多煮 2 分钟，至非常软。沥干，留一杯煮面水。",
                      "把面拌入肉酱，加足够的煮面水使其湿润。最后拌入少许磨得极细的帕玛森奶酪。"
              ],
              "servingTips": [
                      "照片中的肉酱配的是意大利面。意大利面或经典的宽面都属于长面，评为 7 级。小颗粒意面本身就不到 4 毫米，不必切就符合 5 级。",
                      "马塞拉·哈赞的原版里也放牛奶。它在番茄下锅前让肉变嫩，而长时间的文火慢炖，才让肉软到可以打碎。",
                      "刚出锅的肉酱仍有超过 4 毫米的结块。第 6 步就是处理它们的。",
                      "面放着会吸走酱汁。上桌前再拌入一些煮面水，保持湿润。"
              ],
              "dietaryNotes": "含麸质和乳制品。无麸质小颗粒意面很容易买到。葡萄酒中的酒精会在长时间炖煮中挥发。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "peach-smoothie": {
              "title": "蜜桃思慕雪",
              "description": "糖水桃与酸奶、牛奶及香草一同打成丝滑的微稠饮品。",
              "ingredients": [
                      {
                              "amount": "1/2 杯",
                              "item": "罐装水浸桃，沥干",
                              "note": "120 克"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "原味酸奶",
                              "note": "120 毫升"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "牛奶",
                              "note": "120 毫升"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "香草精"
                      },
                      {
                              "amount": "按说明",
                              "item": "市售增稠剂",
                              "note": "仅在需要达到医嘱的第 2 级时使用"
                      }
              ],
              "instructions": [
                      "将桃、酸奶、牛奶与香草精搅打至丝滑细腻。",
                      "若仍有纤维残留，请过滤。",
                      "按产品说明用增稠剂调整至医嘱的第 2 级。",
                      "按说明静置足够时间，搅拌后确认稠度，再行食用。"
              ],
              "servingTips": [
                      "第 2 级指的是饮品的稠度，而非食物的质地。增稠剂的用量取决于所用产品以及医嘱的具体等级，请遵循厂商说明，而非固定的勺数。",
                      "请按增稠剂说明的时间静置后再判断稠度。多数产品会持续增稠数分钟，刚调好时看起来合适的饮品，端上桌时可能已经过稠。",
                      "请以实际食用温度，用 IDDSI 流动测试检测成品。加热或冷藏都会改变其流动性。",
                      "请先过滤再增稠。果籽、果皮与果肉纤维，正是增稠剂无法解决的东西。"
              ],
              "dietaryNotes": "含乳制品。天然无麸质。若使用糖浆浸渍的桃罐头，糖分会显著上升。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，使用水浸而非糖浆浸的桃罐头。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "poached-salmon": {
              "title": "水波三文鱼配莳萝酱",
              "description": "三文鱼在调味汤汁中轻轻浸煮，保持湿润、一碰即散，配上浓稠细滑的酸奶莳萝酱。",
              "ingredients": [
                      {
                              "amount": "4 块（每块 150 克）",
                              "item": "去皮三文鱼柳",
                              "note": "取中段，去净细刺"
                      },
                      {
                              "amount": "500 毫升",
                              "item": "水"
                      },
                      {
                              "amount": "125 毫升",
                              "item": "干白葡萄酒",
                              "note": "或改用更多水加少许柠檬"
                      },
                      {
                              "amount": "1/2 个",
                              "item": "柠檬，切片"
                      },
                      {
                              "amount": "1 个小",
                              "item": "红葱头，切片"
                      },
                      {
                              "amount": "几枝",
                              "item": "莳萝",
                              "note": "煮鱼汤汁用"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "200 克",
                              "item": "希腊酸奶",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "蛋黄酱",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "切得极细的莳萝",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "柠檬汁",
                              "note": "酱汁用"
                      }
              ],
              "instructions": [
                      "把水、葡萄酒、柠檬片、红葱头、莳萝枝和盐放入宽而浅的锅中，小火煮 5 分钟。",
                      "调小火力，让汤汁几乎不动。放入三文鱼；若没有完全浸没，加少许热水。",
                      "浸煮 8 至 10 分钟，不要让它冒泡，直到三文鱼不再透明、用叉子一压就散开。",
                      "同时把酸奶、蛋黄酱、莳萝碎和柠檬汁拌匀。",
                      "捞出三文鱼，充分沥干。用手指摸过每一块，检查有无鱼刺。",
                      "把鱼拆成不超过 1.5 厘米的小块，淋上酱汁，让每一块都裹上。"
              ],
              "servingTips": [
                      "浸煮是最温和的烹鱼方式，而温和正是关键：大火煮的三文鱼会又干又硬，过不了叉压测试。汤汁一冒泡，就是太烫了。",
                      "三文鱼皮有嚼劲，不要用。更大的危险是细刺：即使标明无刺的鱼柳，也常有一两根。",
                      "酱汁有两个作用：增加湿润度，并让鱼肉聚在一起，不会在口中散开。保持浓稠：稀的酱汁会形成混合稠度。",
                      "照片中的芦笋纤维多，不适合 6 级，而且那里的酱汁比本食谱稀。请搭配薯泥，或切成合适大小、煮得很软的胡萝卜。"
              ],
              "dietaryNotes": "含鱼、乳制品和鸡蛋（蛋黄酱）。天然不含麸质。三文鱼是 omega-3 脂肪酸和维生素 D 的良好来源。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "pot-roast": {
              "title": "美式焖牛肉",
              "description": "牛肩肉与胡萝卜、洋葱一起慢慢焖到一碰就散，再撕碎切小，裹在本身浓稠的肉汁里食用。",
              "ingredients": [
                      {
                              "amount": "1.5 公斤",
                              "item": "去骨牛肩肉"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "黑胡椒"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "油"
                      },
                      {
                              "amount": "2 个中等",
                              "item": "洋葱，切丝"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "大蒜，拍碎"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "番茄膏"
                      },
                      {
                              "amount": "250 毫升",
                              "item": "红葡萄酒",
                              "note": "或改用更多高汤"
                      },
                      {
                              "amount": "500 毫升",
                              "item": "低钠牛肉高汤"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "伍斯特酱"
                      },
                      {
                              "amount": "2 枝",
                              "item": "百里香"
                      },
                      {
                              "amount": "2 片",
                              "item": "月桂叶"
                      },
                      {
                              "amount": "4 根中等",
                              "item": "胡萝卜，去皮切 1.5 厘米厚圆片"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "玉米淀粉",
                              "note": "与 3 汤匙冷水调匀"
                      }
              ],
              "instructions": [
                      "烤箱预热至 150°C。牛肉各面用盐和胡椒调味。",
                      "铸铁锅中热油，把牛肉各面煎至充分上色，约 10 分钟。取出。",
                      "同一锅中炒洋葱 8 分钟至软。加入蒜和番茄膏炒 1 分钟，再倒入红酒，刮起锅底的焦香。",
                      "加入高汤、伍斯特酱、百里香和月桂叶，放回牛肉。盖上锅盖，放入烤箱焖 2 个半小时。",
                      "在牛肉周围放入胡萝卜，再焖一小时，直到用叉子一推牛肉就散开、胡萝卜一压就烂。",
                      "取出牛肉和胡萝卜，捞出香草，撇去汤汁上的油。把汤汁和洋葱打至细滑，加入玉米淀粉水小火煮 2 分钟，成为浓稠的肉汁。",
                      "用两把叉子把牛肉撕散，去掉筋和肥油，再横着肉丝切断，使每一条都不超过 1.5 厘米。把牛肉和胡萝卜拌回肉汁中。",
                      "做叉压测试：牛肉和胡萝卜都应能用叉子压烂，肉汁应裹住它们而不积在盘中。"
              ],
              "servingTips": [
                      "焖牛肉很适合 6 级，因为牛肩肉只有经过长时间文火焖煮才会真正变软。太早取出，牛肉还需要用力撕开而不是自己散开，就会难嚼。",
                      "长条的牛肉丝才是危险所在，因为肌肉纤维顺着整块肉的长度延伸。撕散后再横向切断，是最重要的一步。",
                      "刚出锅的汤汁很稀。把它和洋葱一起打匀并增稠，让它裹住牛肉而不是流走，这样就能避免混合稠度。",
                      "请搭配细滑的马铃薯泥。照片中的牛肉是大块的，浸在稀薄的肉汁中，还有葱花和蘑菇。6 级时，牛肉要撕散并切到 1.5 厘米以内，肉汁要增稠，蘑菇和葱花都不放。"
              ],
              "dietaryNotes": "不含乳制品。若伍斯特酱不含麸质，则天然不含麸质。红酒中的酒精会在长时间焖煮中挥发。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "potato-gnocchi": {
              "title": "番茄酱马铃薯团子（Gnocchi）",
              "description": "轻盈的自制马铃薯团子，切小煮软，再拌入细滑的黄油番茄酱。",
              "ingredients": [
                      {
                              "amount": "900 克",
                              "item": "粉质马铃薯",
                              "note": "如褐皮马铃薯，整个带皮"
                      },
                      {
                              "amount": "1 个",
                              "item": "蛋黄"
                      },
                      {
                              "amount": "150 克",
                              "item": "中筋面粉",
                              "note": "另备少许作手粉；越少越好"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "400 克",
                              "item": "番茄泥（passata）",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "50 克",
                              "item": "黄油",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "1/2 个",
                              "item": "洋葱，去皮保持整块",
                              "note": "酱汁用；上桌前取出"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "盐",
                              "note": "酱汁用"
                      },
                      {
                              "amount": "上桌时",
                              "item": "磨细的帕玛森奶酪"
                      }
              ],
              "instructions": [
                      "做酱汁：把番茄泥、黄油、半个洋葱和盐放入锅中，小火煮 45 分钟，不时搅拌，至浓稠。取出洋葱。",
                      "马铃薯整个带皮煮 30 至 40 分钟，至刀能毫无阻力地插到中心。",
                      "趁热去皮，用压泥器或细筛压到撒了面粉的案板上，让蒸汽散 5 分钟。",
                      "加入蛋黄、盐和大部分面粉，用手轻轻拢成团，面粉只加到面团不粘手为止。不要揉。",
                      "搓成 1.5 厘米粗的长条，再切成 1.5 厘米的小段。保持光滑，不要用叉子压出纹路。",
                      "在一大锅盐水中分批煮。浮起后再煮 1 分钟，用漏勺捞出。",
                      "放入酱汁中，小火加热一分钟，让每一块都裹上酱汁。",
                      "取一颗做叉压测试：用叉子一压，应压扁且不回弹。"
              ],
              "servingTips": [
                      "面粉放太多，团子会变得沉重黏糊。黏糊的团子会黏在口中，叉子也压不扁。面粉只加到面团能成形即可。",
                      "市售团子通常更硬更大，常有 2.5 厘米以上。若要使用，请每颗切半，并多煮一两分钟。",
                      "番茄泥本身就细滑，洋葱又是整块取出，所以酱汁中没有任何块状物。这就是这里选用这款酱、而不用块状新鲜番茄酱的原因。",
                      "磨得极细的帕玛森奶酪会融入酱汁，刨片和粗屑则不会，请避免。照片中的马苏里拉小球和罗勒叶也请不要放：融化的马苏里拉会拉丝。"
              ],
              "dietaryNotes": "素食。含麸质、鸡蛋和乳制品。番茄酱是马塞拉·哈赞著名的黄油洋葱番茄酱。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "pumpkin-soup": {
              "title": "南瓜汤",
              "description": "南瓜泥以高汤与奶油调稀，加肉桂温热后，搅打至完全细滑。",
              "ingredients": [
                      {
                              "amount": "1 杯",
                              "item": "南瓜泥",
                              "note": "240 克"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "低钠高汤",
                              "note": "180 毫升"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "奶油",
                              "note": "60 毫升"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "肉桂粉"
                      },
                      {
                              "amount": "一小撮",
                              "item": "盐"
                      },
                      {
                              "amount": "按说明",
                              "item": "市售增稠剂",
                              "note": "仅在需要达到医嘱的第 3 级时使用"
                      }
              ],
              "instructions": [
                      "将南瓜泥、高汤、奶油与调味料放入小锅中混合。",
                      "小火加热 5-7 分钟，期间常搅拌。",
                      "搅打至完全细滑。",
                      "仅在医嘱的第 3 级有需要时，按说明用增稠剂调整稠度。",
                      "食用前再次确认最终质地。"
              ],
              "servingTips": [
                      "请使用南瓜泥，而非罐装派馅。派馅已加糖加香料，且凝固后明显更稠，会使成品超出第 3 级。",
                      "这道汤通常会撒上的焙香南瓜籽，不适用于本站任何一个质地等级，请略去。",
                      "增稠剂是最后手段，而非食材。请先搅打与过滤，只有当汤仍稀于医嘱等级时，再按产品自身说明添加。",
                      "汤放凉后会明显变稠。第 3 级仍应能从勺上流下，因此请在达到食用温度后重新检测，而非刚离火时。"
              ],
              "dietaryNotes": "含乳制品。若高汤无麸质，则本品天然无麸质。使用植物奶油与蔬菜高汤即为无乳制品版本。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，使用无糖南瓜泥与低钠高汤。原始资料未提供营养数据，故此为估算值而非实验室检测标签。"
              }
      },
      "ratatouille": {
              "title": "普罗旺斯炖菜",
              "description": "普罗旺斯的蔬菜炖菜，茄子、西葫芦和甜椒都去皮切小丁，炖到用叉子就能压烂。",
              "ingredients": [
                      {
                              "amount": "4 汤匙",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "1 个大",
                              "item": "洋葱，切细碎"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "大蒜，磨蓉"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "茄子，去皮切 1 厘米丁"
                      },
                      {
                              "amount": "2 根中等",
                              "item": "西葫芦，去皮切 1 厘米丁"
                      },
                      {
                              "amount": "2 个",
                              "item": "红甜椒",
                              "note": "烤过去皮；见第 1 步"
                      },
                      {
                              "amount": "400 克",
                              "item": "罐装去皮番茄",
                              "note": "压过筛"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "干百里香"
                      },
                      {
                              "amount": "1 片",
                              "item": "月桂叶"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "几片",
                              "item": "罗勒叶",
                              "note": "撕开，炖煮后取出"
                      }
              ],
              "instructions": [
                      "把甜椒放在高温烤架下或燃气炉火上烤，至外皮全部焦黑。放入加盖的碗中闷 10 分钟，然后剥皮去籽，把果肉切成 1 厘米丁。",
                      "宽口锅中加热一半的油，放入茄子炒 10 分钟，至变软。盛出。",
                      "加入其余的油和洋葱，小火炒 10 分钟至非常软，再加入蒜和西葫芦炒 5 分钟。",
                      "加入过筛的番茄、甜椒、茄子、百里香、月桂叶、罗勒和盐。",
                      "盖上锅盖小火炖 30 分钟，不时搅拌，直到每一块蔬菜都能用叉子轻松压烂。",
                      "取出月桂叶和罗勒。若锅中有稀汁，开盖再煮几分钟：酱汁应裹住蔬菜，而不是积在周围。"
              ],
              "servingTips": [
                      "普罗旺斯炖菜本身很软，但茄子、西葫芦、甜椒和番茄的皮不软。无论炖多久都依然坚韧，还会分离成薄片。全部去皮是主要的改动，也是它能达到 6 级的原因。",
                      "下锅前把蔬菜切成 1 厘米丁。炖软后会稍微摊开，最后接近 6 级 1.5 厘米的上限。",
                      "如果不收汁，炖菜周围会积起稀汁，形成混合稠度。所以要煮到酱汁裹住每一块。",
                      "照片展示的是切片层叠的做法，所有的皮都保留着。本食谱是切丁炖煮的版本，也不放常加入的橄榄、松子和整片香草。罗勒只是炖煮时增香，之后取出。"
              ],
              "dietaryNotes": "纯素，不含乳制品和麸质。室温食用也非常好，这样上桌前也更容易检查质地。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "red-braised-pork-belly": {
              "title": "红烧肉",
              "description": "五花肉用糖色与酱油慢炖到瘦肉一抿就散，再剁细，拌回那锅油亮的汤汁里。",
              "ingredients": [
                      {
                              "amount": "700 克",
                              "item": "五花肉，去皮，切 2 厘米见方",
                              "note": "请摊主帮忙去皮，或自己片掉——猪皮是这道菜里唯一怎么炖都安全不了的部分"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "食用油"
                      },
                      {
                              "amount": "40 克",
                              "item": "冰糖",
                              "note": "或 2 汤匙白砂糖"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "绍兴酒"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "生抽"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "老抽",
                              "note": "主要是上色，不是为了咸味"
                      },
                      {
                              "amount": "4 片",
                              "item": "姜",
                              "note": "若有纱布袋，把整香料一起扎进去"
                      },
                      {
                              "amount": "2 根",
                              "item": "小葱，切段"
                      },
                      {
                              "amount": "1 颗",
                              "item": "八角",
                              "note": "剁肉之前必须捞出——见食用提示"
                      },
                      {
                              "amount": "1 小块",
                              "item": "桂皮",
                              "note": "剁肉之前必须捞出"
                      },
                      {
                              "amount": "500 毫升",
                              "item": "热水",
                              "note": "刚好没过肉即可"
                      },
                      {
                              "amount": "适量",
                              "item": "盐",
                              "note": "最后再尝味；咸味主要靠酱油"
                      }
              ],
              "instructions": [
                      "五花肉冷水下锅，水开后煮 3 分钟，撇净浮沫，捞出冲洗干净。这一步决定了最后的汤汁是否清亮到能看清状态。",
                      "把肉擦干。厚底锅小火热油，下冰糖，慢慢融化至琥珀色。此时要寸步不离——糖色从琥珀到发苦只需几秒，炒糊了整锅都会带苦味。",
                      "下五花肉，翻动到每一面都裹上糖色。",
                      "淋入绍兴酒，再加生抽与老抽，翻匀。",
                      "放入姜片、葱段、八角与桂皮——若有纱布袋就一起扎起来，第 7 步会安全得多。加热水刚好没过。",
                      "大火烧开后转最小火，加盖炖 1 个半到 2 小时。筷子能毫无阻力地穿过肉块、瘦肉一拨就散时才算到位。仅仅「变软」还不够。",
                      "把所有整块香料全部捞出，并对着下锅时的数目清点：姜 4 片、葱 2 段、八角 1 颗、桂皮 1 块。八角的尖角与桂皮的碎片无论炖多久都依然又硬又尖，而肉一旦剁碎，它们几乎无从辨认。",
                      "把肉捞出剁细，不超过 4 毫米；也可以用料理机短促地打几下。渗出的油脂会让肉抱成团，而不是散开。",
                      "汤汁中火收至浓稠挂勺。若看着太油可以撇掉一些，但不要全撇——原因见食用提示。",
                      "把剁好的肉拌回汤汁中，直到每一粒都裹上酱汁、盘中不会有汤水流开。趁温热食用。"
              ],
              "servingTips": [
                      "照片拍的是这道菜最经典的样子——带皮、整块、八角还在锅里。这些都不是这里所评定的内容。本食谱写的是去皮、剁细、再拌回收稠汤汁里的那个版本。",
                      "猪皮必须去掉，这一点没有商量余地。炖过的猪皮会变软，但不会「化开」——用叉子压它只是被拉长，最后还是得咬断。软和安全，是两回事。",
                      "整块香料要数着捞出锅。八角的尖角与桂皮无论炖多久都又硬又尖，肉剁碎之后它们就藏进去找不到了。用纱布袋，这一步就从「翻找」变成「提起来」。",
                      "第 5 级指的是颗粒不超过 4 毫米。舀一勺压在盘子上：应当轻轻一压就摊平，不留任何丝状物。",
                      "不要把油全撇掉。瘦肉剁得这么细，没有油会变得又干又散，反而更难吞咽。渗出的油脂正是让这道菜保持湿润、黏合成团的关键——这也是肥润的红烧肉比精瘦的烤肉更容易调整质地的原因。",
                      "汤汁必须挂得住。剁碎的肉泡在稀汤里属于混合质地，汤汁会比肉粒跑得更快。一定要收到能裹住肉。",
                      "若需第 4 级，把成品连同少许汤汁搅打至完全细滑。去了皮和香料之后，它很好打匀。"
              ],
              "dietaryNotes": "含麸质——酱油与绍兴酒都以小麦酿造；若需无麸质，可改用日式溜酱油与干雪利酒。脂肪含量很高，这在这个质地等级上是刻意为之，但需限制脂肪或有心血管问题者请留意。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算，假设已去皮并撇掉约三分之一渗出的油脂。五花肉的肥瘦差异极大，因此这里只能作为粗略参考，不宜用于精确计算。",
                      "flag": "每份约 620 毫克，几乎全部来自酱油。可改用低钠生抽，老抽则保持 1 汤匙即可——它的作用是上色，而非调味。自行加盐前请先尝味。"
              }
      },
      "rice-pudding": {
              "title": "经典米布丁",
              "description": "以牛奶慢煮而成的绵密米布丁，带着香草与肉桂的气息——一道温和、可用勺舀食的甜点。",
              "ingredients": [
                      {
                              "amount": "4.5 杯",
                              "item": "全脂牛奶",
                              "note": "1080 毫升"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "细砂糖",
                              "note": "50 克"
                      },
                      {
                              "amount": "一小撮",
                              "item": "盐"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "白米，生米",
                              "note": "短粒米，135 克"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "香草精"
                      },
                      {
                              "amount": "适量",
                              "item": "肉桂粉"
                      }
              ],
              "instructions": [
                      "大号厚底锅中放入牛奶、糖与盐搅匀，中大火煮沸，加入米搅拌。",
                      "转小火并半掩锅盖，不时搅拌，煮至米粒软烂、整体变稠，约 25 至 30 分钟。",
                      "按口味加入香草精与肉桂粉拌匀。继续加热至理想稠度——布丁放凉后会进一步变稠；若过稠可加少许牛奶调稀。",
                      "可温热食用，或放至室温后密封冷藏、冰凉食用。按喜好再撒些肉桂粉。"
              ],
              "servingTips": [
                      "经典米布丁中的葡萄干已被略去。软布丁中散落的耐嚼黏性颗粒，是吞咽困难者风险较高的质地之一；而且与大块蔬菜不同，它无法靠切小来降低风险。",
                      "若希望米粒进一步化开、更融入布丁，接近第 4 级质地，可再多煮一会儿，超过 30 分钟。",
                      "若需完全细滑的第 4 级，请将成品布丁搅打至绵密无颗粒。",
                      "布丁放凉后会明显变稠——若已稠到不易入口，食用前加少许温牛奶调稀即可。"
              ],
              "dietaryNotes": "素食。按原方含乳制品；可用无乳糖牛奶或植物奶替代。上方营养数据为依据食材估算，因原方未提供。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "shepherds-pie": {
              "title": "牧羊人派",
              "description": "羊肉末与胡萝卜、洋葱在浓稠肉汁中焖煮，上面铺一层柔软的黄油马铃薯泥。肉末切得细，从上到下都湿润。",
              "ingredients": [
                      {
                              "amount": "1 汤匙",
                              "item": "油"
                      },
                      {
                              "amount": "500 克",
                              "item": "羊肉末"
                      },
                      {
                              "amount": "1 个中等",
                              "item": "洋葱，切得极细"
                      },
                      {
                              "amount": "2 根中等",
                              "item": "胡萝卜，去皮磨细"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "中筋面粉"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "番茄膏"
                      },
                      {
                              "amount": "1 汤匙",
                              "item": "伍斯特酱"
                      },
                      {
                              "amount": "500 毫升",
                              "item": "低钠羊肉或牛肉高汤"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "干百里香"
                      },
                      {
                              "amount": "900 克",
                              "item": "粉质马铃薯，去皮切块"
                      },
                      {
                              "amount": "50 克",
                              "item": "黄油"
                      },
                      {
                              "amount": "100 毫升",
                              "item": "温牛奶",
                              "note": "另备一些做薯泥用"
                      },
                      {
                              "amount": "适量",
                              "item": "盐和胡椒"
                      }
              ],
              "instructions": [
                      "宽口锅中热油，大火把羊肉末炒至上色，边炒边压散。舀掉多余的油。",
                      "加入洋葱和胡萝卜，转小火炒 10 分钟至软。",
                      "拌入面粉、番茄膏和伍斯特酱，再加高汤和百里香。盖上锅盖小火焖 40 分钟，至肉汁浓稠。",
                      "放凉 5 分钟，再用料理机分几次短促点动，直到没有任何肉粒超过 4 毫米。肉汁应裹住所有食材，锅底不积汁。",
                      "同时把马铃薯煮 20 分钟至一碰就散。沥干，加入黄油和牛奶，压成完全细滑柔软、毫无颗粒的薯泥。",
                      "把肉馅铺在烤盘中，盖上薯泥，盖锡纸以 180°C 烤 20 分钟，让表面热透但不结出硬皮。",
                      "食用前检查肉馅是否湿润、薯泥是否柔软。舀一勺放在叉子上，应能聚成一团，没有东西流下来。"
              ],
              "servingTips": [
                      "两处改动让它达到 5 级。炒好的肉末要打到每粒不超过 4 毫米，因为刚出锅的肉末会有较大的结块。派要盖着烤，因为照片中派顶烤得焦脆的尖角又硬又干。",
                      "牧羊人派常会拌入青豆。青豆皮不会变软，所以这里不放。",
                      "胡萝卜磨细而不是切丁，就能在肉汁中化开，而不会留成一粒粒硬块。",
                      "用叉子检查：肉末应在肉汁中聚在一起，轻轻一压就散，没有稀汁流下。若重新加热后变干，加一点高汤再热透。"
              ],
              "dietaryNotes": "含乳制品和麸质（面粉、伍斯特酱）。改用玉米淀粉和无麸质伍斯特酱即可做无麸质版本。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "spicy-creamy-ditalini": {
              "title": "奶油辣味通心粉粒",
              "description": "短管状的通心粉粒裹在加了奶油的番茄酱汁里，带一点辣意——这是一锅会牢牢抱住每一粒面的酱汁，而不是从上面滑下去。",
              "ingredients": [
                      {
                              "amount": "300 克",
                              "item": "通心粉粒（ditalini）",
                              "note": "或 tubetti。短管的形状正是关键——原因见食用提示"
                      },
                      {
                              "amount": "400 克",
                              "item": "罐装番茄碎",
                              "note": "过筛使用；若用番茄泥则可省略过筛"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "橄榄油"
                      },
                      {
                              "amount": "1 个小",
                              "item": "洋葱，切细丁"
                      },
                      {
                              "amount": "3 瓣",
                              "item": "蒜，切末"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "辣椒碎",
                              "note": "先从这个量开始尝味；另见下方关于辣度的说明"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "番茄膏"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "淡奶油",
                              "note": "正是它让酱汁挂得住，也防止面粒结团"
                      },
                      {
                              "amount": "40 克",
                              "item": "帕玛森芝士，擦成细末"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐",
                              "note": "另需盐用于煮面水"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "煮面水",
                              "note": "沥面前先盛出来"
                      },
                      {
                              "amount": "几片",
                              "item": "新鲜罗勒",
                              "note": "切碎；第 6 级以下请略去"
                      }
              ],
              "instructions": [
                      "宽口锅中以中小火热橄榄油。下洋葱丁，温火炒足 8 分钟，直到完全变软、呈半透明——不要上色，也不要还带脆口。没有炒透的洋葱，是最后碗里唯一可能依然硬着的东西。",
                      "加入蒜末、辣椒碎与番茄膏。翻炒 2 分钟，至番茄膏颜色转深、散发甜香而非生味。",
                      "若用罐装番茄碎，此时过筛，把细滑的果肉加入锅中，皮与籽留在筛上丢掉。加盐，小火慢煮 10 分钟至酱汁变稠。",
                      "同时在加足盐的水中煮通心粉粒，比包装标示多煮 2 分钟，煮到中心完全没有硬芯。沥干前先留出 150 毫升煮面水。",
                      "把淡奶油拌入酱汁，重新加热至微微冒泡。酱汁会由红转为柔和的橙色，并稠到能挂在勺背上。",
                      "放入沥干的通心粉粒与少许煮面水，一起煮 2 分钟，让酱汁灌进管子里，再拌入芝士末与罗勒碎。",
                      "上桌前确认稠度：酱汁应当裹住每一粒面，盘底不应积汁。若变稠了，用少许煮面水调开。"
              ],
              "servingTips": [
                      "这道菜选用通心粉粒不是随意为之。短管状的面不仅外面裹着酱汁，管内也会灌满，每一粒都自带湿润度；管壁够薄，能彻底煮软；而且不到一厘米长，本身就已在第 6 级的小块尺寸范围内，完全不必再切。米形面（orzo）看起来像是合理的替代，其实不是——它表面光滑，酱汁挂不住，而且容易结成一团。",
                      "奶油在这里不只是为了浓郁。小颗粒的面放凉后会变干、彼此粘连，而油脂正是让面粒保持分开、让酱汁附着其上的东西。换成纯油或纯番茄版本的话，过十分钟再看盘子，状态会明显差很多。",
                      "关于辣度：在这里，辣椒并不只是口味偏好的问题。辣椒素会刺激咽喉并引发呛咳，而吞咽过程中的咳嗽正是最该避免的情况。请从 1/4 茶匙开始，尝味后再调整；若对方有反应，就完全不要放。这道菜不加辣一样好吃。",
                      "洋葱一定要炒到真正塌软。是 8 分钟的小火，不是 3 分钟。半生不熟的洋葱会一路挺到最后，成为碗里唯一不合群的那一口。",
                      "若需第 5 级，把做好的成品用料理机短促地打两三下，或直接剁碎，至颗粒不超过 4 毫米，再用温热的煮面水调稀。它比大多数意面菜式更适合这样处理，因为奶油能防止它变得黏糊。",
                      "请马上食用。和所有小颗粒意面一样，它放着会变稠，在锅里刚刚好的一碗，端上桌时可能就需要重新调稀了。"
              ],
              "dietaryNotes": "素食。含麸质与乳制品——可改用无麸质小颗粒意面，植物奶油也可以替代，只是稠度会稍差。对辣味敏感者请略去辣椒。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "split-pea-soup": {
              "title": "青豆瓣浓汤",
              "description": "干青豆瓣与胡萝卜、西芹和烟熏猪肘一起炖到完全化开，再打匀过筛，成为浓稠细滑的汤。",
              "ingredients": [
                      {
                              "amount": "2 汤匙",
                              "item": "黄油或橄榄油"
                      },
                      {
                              "amount": "1 个大",
                              "item": "洋葱，切碎"
                      },
                      {
                              "amount": "2 根中等",
                              "item": "胡萝卜，切碎"
                      },
                      {
                              "amount": "2 根",
                              "item": "西芹，切碎"
                      },
                      {
                              "amount": "2 瓣",
                              "item": "大蒜，切碎"
                      },
                      {
                              "amount": "450 克",
                              "item": "干青豆瓣，洗净"
                      },
                      {
                              "amount": "1 个",
                              "item": "烟熏猪肘",
                              "note": "做素食版可省略"
                      },
                      {
                              "amount": "2 升",
                              "item": "低钠鸡高汤或蔬菜高汤",
                              "note": "另备一些用于调稀"
                      },
                      {
                              "amount": "1 片",
                              "item": "月桂叶"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "干百里香"
                      },
                      {
                              "amount": "适量",
                              "item": "黑胡椒和盐",
                              "note": "盐最后再加"
                      }
              ],
              "instructions": [
                      "大锅中火融化黄油，放入洋葱、胡萝卜和西芹炒 10 分钟，至变软。",
                      "加入蒜，炒 1 分钟。",
                      "加入青豆瓣、猪肘、高汤、月桂叶和百里香。煮沸后撇去浮沫，盖上锅盖小火炖 1 小时 15 分钟，不时搅拌，直到豆瓣完全化开。",
                      "捞出猪肘和月桂叶。肉不放进 3 级的汤里；见食用提示。",
                      "把汤打至完全细滑，再用细筛过滤，去掉残留的豆皮和西芹丝。",
                      "加热高汤调稀，直到汤能从倾斜的勺上缓慢流下。尝过味道后再决定是否加盐，猪肘通常已经够咸。"
              ],
              "servingTips": [
                      "常见做法会留下火腿块和胡萝卜块。这里要么去掉、要么打进汤里，因为细滑汤中的块状物属于混合稠度。猪肘只负责给汤调味，不进碗里。",
                      "若想让汤里也有火腿的蛋白质，可在第 5 步把少许撕碎的肉一起打匀，再一同过筛。",
                      "青豆瓣汤冷藏后几乎会凝固。重新加热时，需要的液体比想象中多得多，才能回到 3 级。每次都要重新测试。",
                      "西芹丝几乎什么都能熬过去。不要省略过筛。照片中的香草和橄榄油也请不要放：两者都会与细滑的汤分离。"
              ],
              "dietaryNotes": "用橄榄油时不含乳制品；天然不含麸质。去掉猪肘、改用蔬菜高汤即为纯素，可加一小撮烟熏红椒粉补回烟熏味。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "stovetop-mac-and-cheese": {
              "title": "免烤芝士通心粉",
              "description": "锅上直接完成的浓郁芝士通心粉，以鸡蛋与切达芝士调成酱汁——无需进烤箱。",
              "ingredients": [
                      {
                              "amount": "3 杯",
                              "item": "通心粉或中号贝壳面"
                      },
                      {
                              "amount": "2 个",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "1 罐（340 克）",
                              "item": "淡炼乳"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "芥末粉"
                      },
                      {
                              "amount": "适量",
                              "item": "盐与胡椒"
                      },
                      {
                              "amount": "4 汤匙",
                              "item": "黄油"
                      },
                      {
                              "amount": "3 杯",
                              "item": "切达芝士，擦丝",
                              "note": "味道越浓越好"
                      }
              ],
              "instructions": [
                      "大锅中将 2 夸脱水烧开，下面条煮至接近软烂——比包装标注的弹牙时间多煮两分钟，口感更柔软。",
                      "同时将鸡蛋、一半淡炼乳、芥末粉、1/2 茶匙盐与 1/4 茶匙胡椒混合拌匀。",
                      "将面条沥干后倒回锅中，小火加热并拌入黄油至完全融化。",
                      "拌入蛋液混合物与一半切达芝士。继续小火加热，分次拌入剩余的炼乳与芝士，直至整体热透、绵密顺滑，约 5 分钟。",
                      "以盐和胡椒调味即可。"
              ],
              "servingTips": [
                      "刚做好时酱汁偏稀——可静置 10 分钟再食用，或直接盛入碗中用勺取食；放凉后酱汁会变稠，通心粉也会吸收部分汤汁。",
                      "面条比包装建议多煮两分钟，盛盘后将贝壳面切开或压碎，更易入口。",
                      "若需更低的质地等级，可将部分成品搅打至细滑——绵密的蛋奶芝士酱很容易打匀。",
                      "不要趁极烫时食用——芝士酱很能保温，容易烫口。"
              ],
              "dietaryNotes": "按原方非无麸质；可改用无麸质意面。素食。",
              "nutrition": {
                      "basis": "每份计；本食谱共 5 份。"
              }
      },
      "strawberry-yogurt-drink": {
              "title": "草莓酸奶饮",
              "description": "草莓与酸奶、牛奶打至细滑，过滤后增稠至微稠饮品。",
              "ingredients": [
                      {
                              "amount": "1/2 杯",
                              "item": "草莓，去蒂",
                              "note": "75 克"
                      },
                      {
                              "amount": "3/4 杯",
                              "item": "原味酸奶",
                              "note": "180 毫升"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "牛奶",
                              "note": "120 毫升"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "糖",
                              "note": "可选"
                      },
                      {
                              "amount": "按说明",
                              "item": "市售增稠剂",
                              "note": "仅在需要达到医嘱的第 2 级时使用"
                      }
              ],
              "instructions": [
                      "将草莓、酸奶、牛奶与糖一同搅打至完全细滑。",
                      "用细网筛过滤，滤去草莓籽。",
                      "若饮品稀于医嘱的第 2 级，请按产品说明加入增稠剂。",
                      "按增稠剂说明静置，再次搅拌，检测稠度后食用。"
              ],
              "servingTips": [
                      "第 2 级指的是饮品的稠度，而非食物的质地。增稠剂的用量取决于所用产品以及医嘱的具体等级，请遵循厂商说明，而非固定的勺数。",
                      "请按增稠剂说明的时间静置后再判断稠度。多数产品会持续增稠数分钟，刚调好时看起来合适的饮品，端上桌时可能已经过稠。",
                      "请以实际食用温度，用 IDDSI 流动测试检测成品。加热或冷藏都会改变其流动性。",
                      "请先过滤再增稠。果籽、果皮与果肉纤维，正是增稠剂无法解决的东西。"
              ],
              "dietaryNotes": "含乳制品。天然无麸质。增稠剂产品各不相同——请查看所用产品的过敏原说明。",
              "nutrition": {
                      "basis": "依所列食材按 2 份估算，含可选的糖。增稠剂所含热量可忽略不计。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "swedish-meatballs": {
              "title": "瑞典肉丸",
              "description": "小巧软嫩的瑞典肉丸，靠泡过牛奶的面包屑保持松软，煎上色后在浓稠的奶油肉汁中炖煮。每颗都不比指尖大。",
              "ingredients": [
                      {
                              "amount": "40 克",
                              "item": "新鲜白面包屑",
                              "note": "去掉面包边"
                      },
                      {
                              "amount": "100 毫升",
                              "item": "牛奶",
                              "note": "泡面包屑用"
                      },
                      {
                              "amount": "250 克",
                              "item": "牛肉末"
                      },
                      {
                              "amount": "250 克",
                              "item": "猪肉末"
                      },
                      {
                              "amount": "1 个小",
                              "item": "洋葱，磨蓉",
                              "note": "要磨蓉，不要切碎"
                      },
                      {
                              "amount": "1 个",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "多香果粉"
                      },
                      {
                              "amount": "1 小撮",
                              "item": "肉豆蔻粉"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "黄油，煎肉丸用"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "中筋面粉"
                      },
                      {
                              "amount": "400 毫升",
                              "item": "低钠牛肉高汤"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "重奶油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "第戎芥末"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "伍斯特酱"
                      }
              ],
              "instructions": [
                      "面包屑用牛奶泡 5 分钟，至完全泡软。",
                      "加入牛肉末、猪肉末、洋葱蓉、鸡蛋、多香果粉、肉豆蔻粉和盐，用手拌至细腻均匀。",
                      "搓成直径约 1.5 厘米的小丸子，大约每颗一满茶匙，共约 50 颗。",
                      "大平底锅中融化黄油，分批用中火煎肉丸 3 至 4 分钟，翻面至各面上色。它们会在肉汁中继续煮熟。",
                      "在锅中剩余的油里拌入面粉，炒 1 分钟。搅入高汤，再加奶油、芥末和伍斯特酱，小火煮 3 分钟至浓稠。",
                      "把肉丸放回肉汁中，盖上锅盖小火炖 10 分钟，至熟透软嫩。",
                      "取一颗做叉压测试：用叉背一压，应压扁散开，肉汁应裹住肉丸而不是流走。"
              ],
              "servingTips": [
                      "肉丸做成 1.5 厘米，正是成人 6 级的尺寸，所以上桌后无需再切。标准的瑞典肉丸是这个大小的两三倍。",
                      "让肉丸保持松软的是泡过的面包屑。不要省略，也不要煎得太焦：脆皮是唯一过不了叉压测试的部分。",
                      "磨成蓉的洋葱会融进肉馅，切碎的洋葱则会留下硬粒。",
                      "请像照片中那样搭配细滑的马铃薯泥。旁边的越橘和黄瓜原样都不适合 6 级；越橘果酱只有在完全细滑无籽时才可以。"
              ],
              "dietaryNotes": "含麸质、乳制品和鸡蛋。可改用无麸质面包屑和玉米淀粉。",
              "nutrition": {
                      "basis": "依所列食材按 4 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "tomato-egg-stir-fry": {
              "title": "番茄炒蛋",
              "description": "中国家庭餐桌上最常见的一道菜，北方多叫西红柿炒鸡蛋，也常是很多人学会的第一道菜。滑嫩的蛋裹着酸甜的番茄汁，十分钟就能端上桌。",
              "ingredients": [
                      {
                              "amount": "4 个",
                              "item": "番茄，去皮",
                              "note": "中小个，约 500 克。去皮是这里唯一的改动——原因见食用提示"
                      },
                      {
                              "amount": "1 根",
                              "item": "小葱，切葱花",
                              "note": "葱在汤汁里会完全变软；不要留生葱花撒面"
                      },
                      {
                              "amount": "4 个",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "3/4 茶匙",
                              "item": "盐",
                              "note": "分次使用。先放一半——另见下方关于钠的说明"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "白胡椒粉"
                      },
                      {
                              "amount": "1/2 茶匙",
                              "item": "香油"
                      },
                      {
                              "amount": "1 茶匙",
                              "item": "绍兴酒"
                      },
                      {
                              "amount": "3 汤匙",
                              "item": "食用油",
                              "note": "分次使用"
                      },
                      {
                              "amount": "2 茶匙",
                              "item": "糖",
                              "note": "用来中和番茄的酸；这道菜里它不是可有可无的"
                      },
                      {
                              "amount": "1/4 杯",
                              "item": "清水",
                              "note": "比原方少，好让汤汁稠到挂得住鸡蛋"
                      }
              ],
              "instructions": [
                      "番茄底部划十字，入沸水烫 30 秒后过凉水，皮一撕就掉。去皮后切成小块，小葱切成葱花。",
                      "鸡蛋打入碗中，加 1/4 茶匙盐、白胡椒粉、香油与绍兴酒。充分搅打一分钟——打得够久，蛋才嫩滑、蛋花细匀。",
                      "锅烧至将要冒烟，中火下 2 汤匙油，立刻倒入蛋液。轻轻推炒，蛋液刚刚凝固、还很滑嫩时就盛出备用。",
                      "锅中再加 1 汤匙油，转大火，下番茄与葱花翻炒 1 分钟，加糖、剩下的盐与 1/4 杯清水，再把鸡蛋倒回锅中。",
                      "加盖焖 1-2 分钟，至番茄彻底软烂，用勺子一压就化开。",
                      "揭盖大火收汁，直到汤汁稠得能裹住鸡蛋，而不是在盘底积成一滩。这一步决定了入口时这道菜能不能聚在一起——汤汁还稀的时候千万别停火。"
              ],
              "servingTips": [
                      "番茄一定要去皮。番茄皮无论炒多久都不会化开，还会散成细长的薄片，正是最容易挂在喉咙里的形状。原方是带皮做的，这个版本不是——对需要调整质地的人来说，这是最重要的一处改动。",
                      "照片中撒在表面的生葱花只是摆盘。生葱圈始终带纤维，不适用于第 6 级及以下——请把葱全部炒进汤汁里，它在锅中会彻底变软。",
                      "务必把汤汁收到能挂住鸡蛋。稀汤配软嫩的蛋块属于混合质地，比单独的任何一样都更难应付。",
                      "第 5 级：把炒好的番茄再切碎，用勺沿把鸡蛋压散，直到看不出明显块状。第 4 级：将成品搅打细滑——去了皮之后很好打匀。",
                      "番茄籽经得住加热。若是为第 5 级及以下做菜，请在第 1 步连皮带籽一起去掉。"
              ],
              "dietaryNotes": "素食。天然不含乳制品。含鸡蛋与麸质——绍兴酒以小麦酿造，若需无麸质可省略，或改用干雪利酒。每份两个鸡蛋，胆固醇含量很高。",
              "nutrition": {
                      "basis": "每份计，数据随原方提供（本食谱可做 2 份）。番茄去皮与减少用水量，对数值影响很小。",
                      "flag": "每份 925 毫克，约为成人每日上限的四成，而且几乎全部来自额外加的盐。请先放一半，最后再按口味调整——这道菜的味道本来主要靠糖和番茄本身。"
              }
      },
      "vanilla-bean-custard": {
              "title": "香草籽蛋奶布丁",
              "description": "丝滑优雅的香草布丁，使用真正的香草荚——细腻顺滑、凝固适度，入口即化。",
              "ingredients": [
                      {
                              "amount": "4 个大",
                              "item": "鸡蛋"
                      },
                      {
                              "amount": "4 个大",
                              "item": "蛋黄"
                      },
                      {
                              "amount": "2/3 杯",
                              "item": "细砂糖"
                      },
                      {
                              "amount": "2 杯",
                              "item": "淡奶油"
                      },
                      {
                              "amount": "1 杯",
                              "item": "全脂牛奶"
                      },
                      {
                              "amount": "1 根",
                              "item": "香草荚，剖开刮籽",
                              "note": "或 2 茶匙香草精"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "细盐"
                      },
                      {
                              "amount": "1/4 茶匙",
                              "item": "肉豆蔻粉",
                              "note": "可选"
                      }
              ],
              "instructions": [
                      "烤箱预热至 165°C。将六个 180 毫升的烤盅放入大号烤盘中。",
                      "中号碗中将鸡蛋、蛋黄与糖搅打至顺滑、颜色略浅。",
                      "小锅中放入淡奶油、牛奶、香草籽与香草荚、盐，中火加热至刚开始冒热气、边缘出现小气泡。切勿煮沸。",
                      "将热奶液缓缓冲入蛋液中，边冲边不停搅打以调温。务必缓慢加入，以免蛋液结块。",
                      "将混合液过细网筛倒入大量杯中。此步可滤除任何熟蛋碎粒，确保绝对细滑。",
                      "将布丁液均匀分入各烤盅。如使用肉豆蔻，可在每盅表面撒上极少许。",
                      "向烤盘中注入热水，至烤盅一半高度。这个水浴能确保温和均匀地受热。",
                      "烘烤 40-45 分钟，至边缘凝固、轻晃时中心仍微微颤动。布丁应已完全熟透，但保持丝滑柔嫩。",
                      "将烤盅从水浴中取出，放至室温后冷藏至少 2 小时，至完全冰凉定型。",
                      "食用前用手指沿布丁边缘划一圈，应能轻松脱模。成品质地应当丝滑、颤巍巍、入口即化。"
              ],
              "servingTips": [
                      "判断布丁是否烤好，看晃动测试：轻敲时中心只应有小幅度的晃动。",
                      "烤过头的布丁会变得粗糙并出水——中心看起来还略显未熟时就该出炉。",
                      "需要细泥质地者，请将冷藏后的布丁搅打至完全细滑再食用。",
                      "以微凉或室温食用——冰凉的布丁在口中更易控制。"
              ],
              "dietaryNotes": "无麸质。可用 2% 低脂牛奶，或牛奶与奶油混合，做成更清爽的版本。",
              "nutrition": {
                      "basis": "依所列食材按 6 盅估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "vichyssoise": {
              "title": "维希冷汤",
              "description": "经典的韭葱马铃薯冷汤，打匀过筛至完全细滑。热着喝同样美味。",
              "ingredients": [
                      {
                              "amount": "30 克",
                              "item": "黄油"
                      },
                      {
                              "amount": "450 克",
                              "item": "韭葱，只用葱白和浅绿部分",
                              "note": "约 3 根中等韭葱，切片后彻底洗净"
                      },
                      {
                              "amount": "450 克",
                              "item": "粉质马铃薯，去皮切片",
                              "note": "如褐皮马铃薯"
                      },
                      {
                              "amount": "1.25 升",
                              "item": "低钠鸡高汤或蔬菜高汤"
                      },
                      {
                              "amount": "150 毫升",
                              "item": "重奶油",
                              "note": "或打发用淡奶油"
                      },
                      {
                              "amount": "适量",
                              "item": "盐和白胡椒"
                      }
              ],
              "instructions": [
                      "大锅中小火融化黄油，放入韭葱和一小撮盐，慢慢炒 10 分钟，不时翻动，至软而不上色。",
                      "加入马铃薯和高汤，煮至微滚，半盖锅盖煮 25 至 30 分钟，直到马铃薯一压就散、韭葱完全没有嚼劲。",
                      "打至细滑。一细滑就停：马铃薯打过头会变黏。",
                      "用汤勺把汤压过细筛。韭葱纤维多，这一步就是为它留下的细丝而设。",
                      "拌入奶油并调味，冷藏至少 4 小时；也可以趁热食用。",
                      "食用前搅匀，并在实际食用的温度下检查稠度。冷藏后会明显变稠；加入冷高汤或牛奶调稀，直到能从勺上缓慢、顺滑地流下。"
              ],
              "servingTips": [
                      "经典法式做法里，这道汤本来就是打匀的，所以改动很小：韭葱煮得更久、汤一定过筛、不放照片中的面包丁和香草。",
                      "韭葱的深绿部分比葱白更硬、纤维更多。只用葱白和浅绿部分。",
                      "冷汤在口中会比同样的热汤显得更稠。请在食用的温度下测试，而不是刚出锅时。",
                      "发黏的马铃薯不只是口感差，吞咽时也更黏。请短促点动搅打，一细滑就停。"
              ],
              "dietaryNotes": "使用蔬菜高汤时为素食。天然不含麸质；请检查高汤。含乳制品。",
              "nutrition": {
                      "basis": "依所列食材按 6 份估算。此为估算值，并非实验室检测的营养标签。"
              }
      },
      "watermelon-sorbet": {
              "title": "西瓜雪葩",
              "description": "仅需四种材料的清爽西瓜雪葩，打匀后冷冻——明亮、简单，自带清甜。",
              "ingredients": [
                      {
                              "amount": "6 杯",
                              "item": "冷冻西瓜块"
                      },
                      {
                              "amount": "1 杯",
                              "item": "西瓜糖浆",
                              "note": "或糖水、龙舌兰糖浆、蜂蜜"
                      },
                      {
                              "amount": "1/2 杯",
                              "item": "清水"
                      },
                      {
                              "amount": "2 汤匙",
                              "item": "鲜青柠汁"
                      }
              ],
              "instructions": [
                      "将 3 杯西瓜、1/2 杯糖浆、1/4 杯清水与 1 汤匙青柠汁放入高速搅拌机，打至细滑；若刀头卡住，暂停并将材料压下。",
                      "将雪葩倒入金属吐司模或其他可冷冻的容器中，放入冷冻室。",
                      "用剩余材料重复一次，之后可立即食用，或密封冷冻保存最多 1 周。"
              ],
              "servingTips": [
                      "冷冻甜点存在一个容易被忽视的质地风险：雪葩在口中融化后会迅速变成稀薄、流速很快的液体，比看上去的冷冻球体更难控制。为第 4 级及以下者提供冷冻甜点前，请先咨询言语治疗师或营养师。",
                      "食用前请在室温下放置几分钟，使其变软成绵沙状而非冻得坚硬——更易舀取，也更安全吞咽。",
                      "请以小勺分次喂食，让每一口在口中稍微软化，而不是一次性提供一大球冷冻雪葩。",
                      "这道食谱不含乳制品、纤维也极少，在确认质地合适之后，是一款不错的冷食选择。"
              ],
              "dietaryNotes": "天然纯素、无麸质、无乳制品。食用前请先参阅上方关于冷冻质地与吞咽安全的说明。",
              "nutrition": {
                      "basis": "每份计；本食谱约可做 6 份。"
              }
      }
    }
    /* /RECIPES:zh */
  }
};

/* Measurement words per language, so the 1x/2x/3x control keeps working after
   a switch. scaleAmount() only rewrites a number when a known unit follows it,
   so an untranslated unit means the amount silently stops scaling.
   `plural` is the French feminine/masculine plural; Chinese measure words do
   not inflect, so zh lists each unit once and pluralises to itself.          */
window.AR_UNITS = {
  fr: ['tasse', 'tasses', 'cuillère à soupe', 'cuillères à soupe', 'c. à soupe',
       'cuillère à café', 'cuillères à café', 'c. à café',
       'litre', 'litres', 'ml', 'g', 'kg', 'gramme', 'grammes',
       'gousse', 'gousses', 'branche', 'branches', 'brin', 'brins',
       'boîte', 'boîtes', 'sachet', 'sachets', 'pincée', 'pincées'],
  zh: ['杯', '汤匙', '茶匙', '大勺', '小勺', '克', '千克', '毫升', '升',
       '瓣', '根', '枝', '罐', '包', '撮', '片', '个', '只', '块']
};
