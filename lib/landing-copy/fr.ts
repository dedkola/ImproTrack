import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10 000 pas", desc: "Marcher, pas scroller." },
      vitamins: { name: "Prendre ses vitamines", desc: "Trois petites doses dans la journée." },
      read: { name: "Lire 20 pages", desc: "N’importe quel livre, sur papier." },
      gym: { name: "Salle de sport", desc: "Chaque séance compte." },
      phone: { name: "Pas de téléphone après 23 h", desc: "Le chargeur reste dans l’entrée." },
      ride: { name: "Sortie à vélo", desc: "Boucles du week-end." },
    },
    slots: ["Matin", "Midi", "Après-midi", "Soir", "Nuit", "Tard dans la nuit"],
    slotFallback: "Pointage {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "aujourd’hui",
    noActive: "Aucune habitude active. Restaurez-en une depuis l’archive ci-dessous.",
    tabs: ["Tableau de bord", "Statistiques", "Archive", "Paramètres"],
  },

  hero: {
    title: "Touchez le jour. Regardez votre mois se remplir.",
    lead: "ImproTrack est un suivi d’habitudes gratuit construit autour d’une seule grille : vos habitudes sur le côté, les jours en haut. Pointez d’un geste, découpez une habitude en matin et soir, et laissez les séries et les statistiques montrer ce qui tient vraiment.",
    ctaPrimary: "Commencer gratuitement avec Google",
    ctaSecondary: "Voir comment ça marche",
    facts: [
      "Gratuit",
      "Connexion Google, synchronisé entre vos appareils",
      "S’installe sur téléphone et ordinateur",
      "17 langues",
    ],
    gridLabel: "Grille d’habitudes de démonstration",
    today: "Aujourd’hui",
    todayValue: "{done} sur {total}",
    rate: "Réussite sur 14 jours",
    colRate: "Taux",
    hint: "Touchez n’importe quelle case. Les séries, la page de l’habitude et les graphiques plus bas lisent les mêmes pointages.",
  },

  marquee: [
    { k: "Série", b: "13 jours", s: "Aujourd’hui reste ouvert jusqu’à minuit" },
    { k: "Prendre ses vitamines", b: "2 sur 3 aujourd’hui", s: "Matin, midi, après-midi" },
    { k: "Rythme de la semaine", b: "Les week-ends faiblissent", s: "Vu sur 90 jours" },
    { k: "Archive", b: "Restaurée", s: "Avec chaque pointage" },
    { k: "Installer", b: "Sur l’écran d’accueil", s: "iPhone, Android, ordinateur" },
    { k: "Classement", b: "Lire 20 pages", s: "La plus solide ce mois-ci" },
    { k: "Langues", b: "17", s: "De English à 한국어" },
    { k: "Synchro", b: "Synchronisé", s: "Téléphone et portable d’accord" },
  ],

  overview: {
    title: "Pointez vite. Lisez la tendance ensuite.",
    lead: "Tout dans ImproTrack sert deux moments : les deux secondes pour cocher aujourd’hui, et la minute passée plus tard à voir ce qui tient et ce qui glisse.",
    cards: [
      {
        title: "La grille",
        body: "Toutes vos habitudes et tous les jours du mois sur un seul écran. Touchez une case pour pointer.",
        stats: [
          { v: "31", l: "jours affichés" },
          { v: "1 geste", l: "par pointage" },
        ],
      },
      {
        title: "Plusieurs fois par jour",
        body: "Découpez une habitude en dix pointages nommés au maximum. Le jour compte quand ils sont tous faits.",
        stats: [
          { v: "1–10", l: "pointages" },
          { v: "Nommés", l: "chacun" },
        ],
      },
      {
        title: "Des séries justes",
        body: "Aujourd’hui reste ouvert jusqu’à minuit : une matinée lente ne casse jamais une série.",
        stats: [
          { v: "Actuelle", l: "série" },
          { v: "Meilleure", l: "série" },
        ],
      },
      {
        title: "Une page par habitude",
        body: "Le statut du jour, une courbe glissante sur sept jours, six mois de jours réussis, votre profil de semaine et chaque pointage.",
        stats: [
          { v: "6", l: "mois d’un coup d’œil" },
          { v: "7 jours", l: "courbe glissante" },
        ],
      },
      {
        title: "Des stats par période",
        body: "Ce mois-ci, 7, 30 ou 90 jours, ou les dates de votre choix, avec un classement et votre rythme de la semaine.",
        stats: [
          { v: "5", l: "périodes" },
          { v: "7", l: "jours comparés" },
        ],
      },
      {
        title: "Archivez, ne supprimez pas",
        body: "Mettez une habitude en pause quand la vie change. Son historique attend, et Restaurer la ramène.",
        stats: [
          { v: "Annuler", l: "tout de suite" },
          { v: "0", l: "pointage perdu" },
        ],
      },
      {
        title: "À votre façon",
        body: "27 icônes, 8 couleurs prédéfinies ou n’importe laquelle, et vos propres noms pour chaque pointage.",
        stats: [
          { v: "27", l: "icônes" },
          { v: "8 + libre", l: "couleurs" },
        ],
      },
      {
        title: "Sur tous les écrans",
        body: "Installez-le sur téléphone ou ordinateur, connectez-vous avec Google, et tout reste synchronisé.",
        stats: [
          { v: "17", l: "langues" },
          { v: "Clair", l: "et sombre" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "La grille",
    title: "Tout votre mois sur un seul écran.",
    lead: "Les habitudes descendent sur le côté, les jours défilent en haut. Chaque case est un pointage : une bonne semaine ressemble à une ligne pleine, et un oubli se voit depuis l’autre bout de la pièce.",
    viewLabel: "Vue",
    viewMonth: "Mois · ordinateur",
    viewWeek: "Semaine · téléphone",
    prevMonth: "Mois précédent",
    nextMonth: "Mois suivant",
    latest: "Récent",
    prevWeek: "Semaine précédente",
    nextWeek: "Semaine suivante",
    kpiHabits: "Habitudes",
    kpiRate: "Taux de réussite",
    kpiTotal: "Total",
    colMonth: "Mois",
    reorder: "Déplacer {name}",
    phoneTitle: "Sur téléphone, elle devient une semaine.",
    phonePoints: [
      { b: "Sept jours à la fois.", t: "Remontez semaine par semaine ; aujourd’hui est mis en avant dans l’en-tête." },
      { b: "Des cases à la taille du pouce.", t: "Chaque habitude a sa propre ligne de sept cases." },
      { b: "Une barre d’onglets en bas.", t: "Tableau de bord, Statistiques, Archive et Paramètres à portée de doigt." },
    ],
    points: [
      {
        title: "Un geste par case",
        body: "Pas de formulaire, pas de boîte de dialogue. Touchez pour pointer, touchez encore pour annuler. Les jours à venir restent verrouillés.",
      },
      {
        title: "Glissez les lignes dans votre ordre",
        body: "Attrapez la poignée et montez l’essentiel en haut. L’ordre est enregistré dans votre compte, donc chaque appareil affiche la même liste.",
      },
      {
        title: "N’importe quel mois, dans les deux sens",
        body: "Parcourez les mois précédents pour voir où en était une habitude au printemps, puis revenez avec Récent.",
      },
    ],
  },

  builder: {
    eyebrow: "Créer une habitude",
    title: "Réglez une habitude comme vous la vivez vraiment.",
    lead: "Donnez-lui un nom, une icône et une couleur, puis choisissez combien de fois par jour elle revient. Des vitamines trois fois par jour, c’est une habitude avec trois pointages, pas trois habitudes.",
    formTitle: "Nouvelle habitude",
    name: "Nom",
    defaultName: "Boire de l’eau",
    untitled: "Habitude sans nom",
    icon: "Icône · 27 au choix",
    color: "Couleur",
    colorNames: ["Ciel", "Émeraude", "Violet", "Ambre", "Rose", "Sarcelle", "Indigo", "Ardoise"],
    randomColor: "Couleur aléatoire",
    anyColor: "Couleur libre",
    timesPerDay: "Fois par jour",
    fewer: "Moins de pointages",
    more: "Plus de pointages",
    showStreak: "Afficher la série",
    slotNames: "Noms des pointages",
    slotNameAria: "Nom du pointage {n}",
    oneSlot: "Un pointage par jour. Ajoutez-en pour découper la journée en créneaux nommés.",
    previewTitle: "Aperçu dans votre grille",
    today: "Aujourd’hui",
    done: "Fait",
    statusDoneOne: "Fait pour aujourd’hui. Ça compte pour la série.",
    statusDoneMany: "Les {total} pointages sont faits, donc aujourd’hui compte.",
    statusOpenOne: "Pas encore fait. La série attend jusqu’à minuit.",
    statusOpenMany: "{done} sur {total} faits. Aujourd’hui compte une fois les {total} faits.",
    points: [
      {
        title: "Jusqu’à dix pointages par jour",
        body: "Chacun a sa part de la case et son propre nom. Laissez un nom vide et un nom par défaut le remplace.",
      },
      {
        title: "Un jour compte quand il est complet",
        body: "Deux sur trois s’affiche comme une progression, pas comme un jour terminé. Séries et stats ne comptent que les jours où tout est pointé.",
      },
      {
        title: "Faciles à distinguer",
        body: "Huit couleurs prédéfinies, un bouton couleur aléatoire, ou n’importe quelle couleur via le sélecteur ou un code hex. Ajoutez une courte description si vous voulez.",
      },
    ],
  },

  streaks: {
    eyebrow: "Séries",
    title: "Une série qui ne panique pas à 9 h.",
    lead: "Tant qu’aujourd’hui n’est pas fait, votre série actuelle compte jusqu’à hier : elle ne tombe jamais à zéro au petit-déjeuner. Votre meilleure série est juste à côté.",
    barTitle: "{name} · cinq dernières semaines",
    checkIn: "Pointer aujourd’hui",
    undo: "Annuler aujourd’hui",
    current: "jours de série actuelle",
    best: "jours de votre meilleure série",
    msgDone: "Aujourd’hui est fait et compté.",
    msgOpen: "Aujourd’hui est encore ouvert. La série compte jusqu’à hier et attend minuit.",
    msgMissed: "Hier a été manqué, donc la série repart d’aujourd’hui.",
    msgBest: "C’est votre meilleure série à ce jour.",
    legendCurrent: "Série actuelle",
    legendBest: "Meilleure série",
    legendOther: "Autres pointages",
    points: [
      {
        title: "Essayez de la casser",
        body: "Cliquez sur n’importe quel jour du calendrier. Manquez hier et la série repart ; comblez un trou et deux séries n’en font qu’une.",
      },
      {
        title: "Coupez le compteur",
        body: "Le badge de série est facultatif pour chaque habitude. Désactivez Afficher la série là où un chiffre mettrait la pression.",
      },
      {
        title: "Pas de journal de séries à part",
        body: "Les séries viennent directement de vos cases : corriger un pointage oublié corrige aussi la série, sur tout l’historique de l’habitude.",
      },
    ],
  },

  page: {
    eyebrow: "Page d’habitude",
    title: "Chaque habitude a sa propre page.",
    lead: "Ouvrez une habitude depuis la grille pour voir si elle est faite aujourd’hui, comment évoluent les dernières semaines, quels mois et jours la portent, et quel pointage vous sautez le plus.",
    pickLabel: "Habitude",
    doneToday: "Fait aujourd’hui",
    notDoneToday: "Pas fait aujourd’hui",
    slotsToday: "{done}/{total} pointages aujourd’hui",
    thisMonth: "Ce mois-ci",
    allTime: "Depuis le début",
    currentStreak: "Série actuelle",
    bestStreak: "Meilleure série",
    days: "{n} jours",
    rolling: "Réussite glissante sur 7 jours",
    rollingTag: "30 derniers jours",
    months: "Jours réussis par mois",
    monthsTag: "6 derniers mois",
    weekdays: "Profil de la semaine",
    slots: "Détail par pointage",
    weakestSlot: "Pointage le plus faible : **{slot}**",
    oneSlot: "Un pointage par jour. Donnez-en deux ou plus à une habitude pour voir quel moment de la journée décroche.",
    points: [
      {
        title: "Une courbe glissante",
        body: "Une moyenne glissante sur sept jours, sur les 7 ou 30 derniers jours ou les dates choisies, pour qu’un mauvais jour ne ressemble jamais à une tendance.",
      },
      {
        title: "Six mois d’un coup d’œil",
        body: "Les jours réussis de chaque mois récent, pour repérer un lent déclin avant que l’habitude ne disparaisse en silence.",
      },
      {
        title: "Jours de la semaine et pointages",
        body: "La réussite par jour de la semaine et, pour les habitudes à plusieurs pointages, par créneau. Si les soirs posent problème, ça se voit.",
      },
    ],
  },

  stats: {
    eyebrow: "Statistiques",
    title: "Trouvez le jour où vous lâchez.",
    lead: "Choisissez une période : ImproTrack classe vos habitudes, trace la part de chaque journée accomplie et montre votre rythme de la semaine sur tout ce que vous suivez.",
    rangeLabel: "Période",
    ranges: { month: "Ce mois-ci", d7: "7 jours", d30: "30 jours", d90: "90 jours", custom: "Personnalisé" },
    from: "Du",
    to: "Au",
    kpiHabits: "Habitudes concernées",
    kpiRate: "Taux de réussite moyen",
    kpiDays: "Jours réussis",
    kpiDaysValue: "{done} sur {total}",
    kpiStreak: "Meilleure série en cours",
    daily: "Réussite quotidienne",
    dailyMeta: "Pic {peak} % · moyenne {avg} % · meilleur jour {date}",
    chartLabel: "Réussite quotidienne, du {from} au {to}",
    leaderboard: "Classement",
    strongest: "La plus solide sur la période : **{name}**, {rate} %",
    weekday: "Rythme de la semaine",
    weakest: "Jour le plus faible : {day}, {rate} %",
    points: [
      {
        title: "Cinq périodes",
        body: "Ce mois-ci, les 7, 30 ou 90 derniers jours, ou les dates de début et de fin de votre choix.",
      },
      {
        title: "Un classement, pas un reproche",
        body: "Les habitudes classées par taux de réussite, avec la plus solide de la période citée par son nom.",
      },
      {
        title: "Votre rythme de la semaine",
        body: "La réussite moyenne de chaque jour de la semaine sur toutes vos habitudes. Un jour faible cesse d’être une impression et devient un chiffre.",
      },
    ],
  },

  archive: {
    eyebrow: "Archive",
    title: "Mettez une habitude en pause. Gardez son historique.",
    lead: "Fini l’entraînement pour la course ? Archivez l’habitude. Elle quitte votre grille et vos stats, garde chaque pointage, et revient d’un clic quand vous en avez de nouveau besoin.",
    active: "Habitudes actives",
    activeCount: "{n} actives",
    archiveBtn: "Archiver",
    completedDays: "{n} jours réussis",
    archiveTitle: "Archive",
    kept: "{n} jours réussis conservés",
    restore: "Restaurer",
    deleteAria: "Supprimer {name} définitivement",
    askTitle: "Supprimer {name} pour toujours ?",
    askBody: "Ses {n} jours réussis partent aussi. C’est irréversible.",
    cancel: "Annuler",
    delete: "Supprimer",
    emptyActive: "Tout est archivé. Restaurez une habitude pour la récupérer.",
    emptyArchive: "Rien d’archivé. Les habitudes en pause attendent ici avec leur historique.",
    toastArchived: "« {name} » archivée",
    toastUndo: "Annuler",
    toastOpen: "Ouvrir l’archive",
    toastRestored: "Restaurée avec tout son historique",
    toastDeleted: "Supprimée définitivement",
    points: [
      {
        title: "Annulez tout de suite",
        body: "Archivé la mauvaise ? La confirmation propose un bouton Annuler et un raccourci vers l’archive.",
      },
      {
        title: "Restaurez avec tout",
        body: "Une habitude restaurée revient dans votre grille avec son historique complet, séries et stats comprises.",
      },
      {
        title: "Supprimez seulement exprès",
        body: "La suppression définitive se trouve dans l’archive et demande toujours confirmation. Les habitudes archivées ne comptent jamais dans vos totaux actifs.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Partout",
    title: "La même grille sur téléphone, ordinateur et tablette.",
    lead: "ImproTrack tourne dans le navigateur et s’installe comme une app. Connectez-vous avec Google et vos habitudes vous suivent, dans votre langue, en clair ou en sombre.",
    installTitle: "Installez-le comme une app",
    platformLabel: "Plateforme",
    iphone: "iPhone",
    android: "Android et ordinateur",
    iosSteps: [
      "Ouvrez improtrack.com dans Safari et touchez **Partager**.",
      "Choisissez **Sur l’écran d’accueil**.",
      "Ouvrez ImproTrack depuis l’écran d’accueil, en plein écran.",
    ],
    dialogTitle: "Installer ImproTrack",
    dialogBody: "S’ouvre dans sa propre fenêtre, avec une page hors ligne quand il n’y a pas de connexion.",
    dialogLater: "Plus tard",
    dialogInstall: "Installer",
    installNote: "La carte d’installation apparaît d’elle-même dans les navigateurs compatibles. Fermez-la une fois et elle ne revient plus.",
    syncTitle: "Un compte, tous vos appareils",
    synced: "Synchronisé",
    saving: "Enregistrement…",
    laptop: "Ordinateur",
    phone: "Téléphone",
    syncNote: "Cochez une case sur l’un ou l’autre écran. Les pointages sont enregistrés dans votre compte et apparaissent partout où vous êtes connecté.",
    langTitle: "Parle 17 langues",
    langNote: "Choisissez une langue et l’app suit, y compris la mise en page de droite à gauche pour l’arabe.",
    themeTitle: "Clair, sombre et hors ligne",
    light: "Clair",
    dark: "Sombre",
    themeNote: "Choisissez clair ou sombre dans les Paramètres. Une fois l’app installée, les écrans déjà ouverts se chargent sans connexion ; la connexion au compte et l’enregistrement des nouveaux pointages reprennent quand vous êtes de retour en ligne.",
  },

  more: {
    title: "Les petites choses, bien faites.",
    lead: "Ce qu’on remarque au quarantième jour, pas au premier.",
    cards: [
      {
        title: "On s’y retrouve vite",
        items: [
          "Une barre latérale avec toutes les habitudes actives",
          "Les stats depuis n’importe quelle ligne",
          "Une barre d’onglets Tableau de bord, Statistiques, Archive et Paramètres sur téléphone",
        ],
      },
      {
        title: "Difficile de perdre quoi que ce soit",
        items: [
          "Annuler juste après l’archivage",
          "Restaurer ramène chaque pointage",
          "La suppression définitive demande toujours confirmation",
        ],
      },
      {
        title: "Des chiffres fiables",
        items: [
          "Les jours à venir ne comptent jamais contre vous",
          "Un jour compte seulement quand tout est pointé",
          "Aujourd’hui reste ouvert jusqu’à minuit",
        ],
      },
      {
        title: "Une synchro visible",
        items: [
          "Les Paramètres affichent Synchronisé, Enregistrement ou Attention requise",
          "Les enregistrements en attente et la dernière erreur, s’il y en a une",
          "Chaque compte ne lit que ses propres données",
        ],
      },
      {
        title: "Votre profil",
        items: [
          "Nom affiché et photo",
          "Importez une photo, utilisez celle de Google ou retirez-la",
          "Détails du compte et déconnexion dans les Paramètres",
        ],
      },
      {
        title: "Pensé pour tous",
        items: [
          "Des libellés pour lecteur d’écran sur chaque case",
          "Mise en page de droite à gauche pour l’arabe",
          "Thèmes clair et sombre",
        ],
      },
    ],
    tags: [
      "Glisser pour réordonner",
      "Noms de pointage personnalisés",
      "Couleur aléatoire",
      "Couleur en hex",
      "Description d’habitude",
      "Navigation par mois",
      "Vue semaine sur téléphone",
      "Annuler l’archivage",
      "État de la synchro",
      "Photo de profil",
      "Invitation à installer",
      "Page hors ligne",
      "17 langues",
      "De droite à gauche",
      "Clair et sombre",
    ],
  },

  compare: {
    title: "Pourquoi une grille vaut mieux qu’une liste pour les habitudes.",
    lead: "Les apps de tâches sont faites pour ce qu’on termine une fois. Les habitudes se répètent, et la répétition se lit mieux comme un motif.",
    columns: ["ImproTrack", "Liste de tâches", "Tableur", "Compteur de séries"],
    yes: "Oui",
    no: "Non",
    rows: [
      { label: "Pointer d’un seul geste", cells: [true, true, false, true] },
      { label: "Voir tout le mois d’un coup d’œil", cells: [true, false, true, false] },
      { label: "Plusieurs pointages par jour pour une habitude", cells: [true, false, "À la main", false] },
      { label: "Des stats sans écrire de formules", cells: [true, false, false, "Série seulement"] },
      { label: "Mettre en pause en gardant l’historique", cells: [true, false, "À la main", false] },
    ],
    note: "Comportement typique de chaque type d’outil, pas d’un produit en particulier.",
  },

  video: {
    eyebrow: "En action",
    title: "Regardez la visite.",
    lead: "Créer une habitude, pointer dans la grille et lire les stats, en une courte vidéo.",
    videoTitle: "Visite d’ImproTrack",
    play: "Lancer la visite d’ImproTrack",
  },

  faq: {
    title: "Vos questions, nos réponses.",
    lead: "Encore un doute ? Ouvrez le tableau de bord ; une connexion Google suffit.",
    items: [
      {
        q: "ImproTrack est-il gratuit ?",
        a: "Oui. Connectez-vous avec Google et commencez. Il n’y a ni offre payante ni essai qui expire.",
      },
      {
        q: "Pourquoi se connecter avec Google ?",
        a: "Vos habitudes sont enregistrées dans votre compte, elles apparaissent donc sur chaque appareil où vous êtes connecté. Chaque compte ne peut lire que ses propres données.",
      },
      {
        q: "Puis-je suivre quelque chose plusieurs fois par jour ?",
        a: "Oui. Choisissez de 1 à 10 pointages par jour et nommez-les. Le jour est réussi quand ils sont tous cochés.",
      },
      {
        q: "Une journée à moitié faite compte-t-elle ?",
        a: "Pas encore. Avec trois pointages dont deux faits, la case montre votre progression et le jour compte une fois le troisième fait. Votre série attend jusqu’à minuit.",
      },
      {
        q: "Que se passe-t-il quand j’archive une habitude ?",
        a: "Elle quitte votre grille et vos stats mais garde chaque pointage. Restaurez-la quand vous voulez, ou supprimez-la définitivement depuis l’archive.",
      },
      {
        q: "Ça marche hors ligne ?",
        a: "Installée, l’app ouvre sans connexion les écrans déjà visités. La connexion au compte et l’enregistrement de nouveaux pointages demandent d’être en ligne.",
      },
      {
        q: "Puis-je l’installer sur mon téléphone ?",
        a: "Oui. Sur iPhone, touchez Partager puis Sur l’écran d’accueil. Sur Android et dans Chrome ou Edge sur ordinateur, utilisez le bouton Installer.",
      },
      {
        q: "Quelles langues parle-t-il ?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 et 한국어.",
      },
    ],
  },

  cta: {
    title: "Choisissez une habitude. Pointez-la ce soir.",
    lead: "Gratuit, synchronisé sur vos appareils, et prêt dans votre navigateur dès maintenant.",
    button: "Commencer gratuitement avec Google",
  },
};
