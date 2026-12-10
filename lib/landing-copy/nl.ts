import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 stappen", desc: "Wandelen, niet scrollen." },
      vitamins: { name: "Vitamines nemen", desc: "Drie kleine doses verspreid over de dag." },
      read: { name: "20 pagina’s lezen", desc: "Elk boek, op papier." },
      gym: { name: "Sportschool", desc: "Elke training telt." },
      phone: { name: "Geen telefoon na 23.00 uur", desc: "De oplader blijft in de gang." },
      ride: { name: "Fietstocht", desc: "Weekendrondjes." },
    },
    slots: ["Ochtend", "Middag", "Namiddag", "Avond", "Nacht", "Laat in de nacht"],
    slotFallback: "Check-in {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "vandaag",
    noActive: "Geen actieve gewoonten. Herstel er een uit het archief hieronder.",
    tabs: ["Dashboard", "Statistieken", "Archief", "Instellingen"],
  },

  hero: {
    title: "Tik op de dag. Zie je maand vollopen.",
    lead: "ImproTrack is een gratis gewoontetracker rond één raster: je gewoonten aan de zijkant, de dagen bovenaan. Vink af met één tik, splits een gewoonte op in ochtend en avond, en laat reeksen en statistieken zien wat echt blijft hangen.",
    ctaPrimary: "Start gratis met Google",
    ctaSecondary: "Zo werkt het",
    facts: [
      "Gratis",
      "Inloggen met Google, gesynchroniseerd op al je apparaten",
      "Te installeren op telefoon en desktop",
      "17 talen",
    ],
    gridLabel: "Demoraster met gewoonten",
    today: "Vandaag",
    todayValue: "{done} van {total}",
    rate: "Succes over 14 dagen",
    colRate: "Score",
    hint: "Tik op een willekeurig vakje. Reeksen, de gewoontepagina en de grafieken verderop lezen dezelfde check-ins.",
  },

  marquee: [
    { k: "Reeks", b: "13 dagen", s: "Vandaag blijft open tot middernacht" },
    { k: "Vitamines nemen", b: "2 van 3 vandaag", s: "Ochtend, middag, namiddag" },
    { k: "Weekritme", b: "Weekenden zakken in", s: "Gezien over 90 dagen" },
    { k: "Archief", b: "Hersteld", s: "Met elke check-in" },
    { k: "Installeren", b: "Op je beginscherm", s: "iPhone, Android, desktop" },
    { k: "Ranglijst", b: "20 pagina’s lezen", s: "Sterkst deze maand" },
    { k: "Talen", b: "17", s: "Van English tot 한국어" },
    { k: "Sync", b: "Gesynchroniseerd", s: "Telefoon en laptop zijn het eens" },
  ],

  overview: {
    title: "Snel afvinken. Het patroon later lezen.",
    lead: "Alles in ImproTrack draait om twee momenten: de twee seconden waarin je vandaag afvinkt, en de minuut waarin je later ziet wat blijft hangen en wat wegglijdt.",
    cards: [
      {
        title: "Het raster",
        body: "Elke gewoonte en elke dag van de maand op één scherm. Tik op een vakje om af te vinken.",
        stats: [
          { v: "31", l: "dagen in beeld" },
          { v: "1 tik", l: "per check-in" },
        ],
      },
      {
        title: "Meerdere keren per dag",
        body: "Splits een gewoonte op in maximaal tien check-ins met een naam. De dag telt als ze allemaal binnen zijn.",
        stats: [
          { v: "1–10", l: "check-ins" },
          { v: "Met naam", l: "elk apart" },
        ],
      },
      {
        title: "Eerlijke reeksen",
        body: "Vandaag blijft open tot middernacht, dus een trage ochtend breekt nooit een reeks.",
        stats: [
          { v: "Huidige", l: "reeks" },
          { v: "Beste", l: "reeks" },
        ],
      },
      {
        title: "Een pagina per gewoonte",
        body: "De status van vandaag, een voortschrijdende lijn over zeven dagen, zes maanden voltooide dagen, je weekpatroon en elke check-in.",
        stats: [
          { v: "6", l: "maanden in één blik" },
          { v: "7 dagen", l: "voortschrijdende lijn" },
        ],
      },
      {
        title: "Statistieken per periode",
        body: "Deze maand, 7, 30 of 90 dagen, of zelfgekozen datums, met een ranglijst en je weekritme.",
        stats: [
          { v: "5", l: "periodes" },
          { v: "7", l: "weekdagen vergeleken" },
        ],
      },
      {
        title: "Archiveren, niet verwijderen",
        body: "Pauzeer een gewoonte als het leven verandert. De geschiedenis wacht, en Herstellen haalt hem terug.",
        stats: [
          { v: "Ongedaan", l: "meteen" },
          { v: "0", l: "check-ins kwijt" },
        ],
      },
      {
        title: "Helemaal van jou",
        body: "27 iconen, 8 vaste kleuren of elke andere kleur, en je eigen namen voor elke check-in.",
        stats: [
          { v: "27", l: "iconen" },
          { v: "8 + elke", l: "kleur" },
        ],
      },
      {
        title: "Op elk scherm",
        body: "Installeer het op je telefoon of desktop, log in met Google en alles blijft gesynchroniseerd.",
        stats: [
          { v: "17", l: "talen" },
          { v: "Licht", l: "en donker" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "Het raster",
    title: "Je hele maand op één scherm.",
    lead: "Gewoonten staan onder elkaar, dagen lopen bovenaan. Elk vakje is één check-in, dus een goede week ziet eruit als een doorlopende lijn en een gemiste dag is een gat dat je van de andere kant van de kamer ziet.",
    viewLabel: "Weergave",
    viewMonth: "Maand · desktop",
    viewWeek: "Week · telefoon",
    prevMonth: "Vorige maand",
    nextMonth: "Volgende maand",
    latest: "Laatste",
    prevWeek: "Vorige week",
    nextWeek: "Volgende week",
    kpiHabits: "Gewoonten",
    kpiRate: "Succespercentage",
    kpiTotal: "Totaal",
    colMonth: "Maand",
    reorder: "{name} verplaatsen",
    phoneTitle: "Op een telefoon wordt het een week.",
    phonePoints: [
      { b: "Zeven dagen tegelijk.", t: "Blader week voor week terug; vandaag is gemarkeerd in de kop." },
      { b: "Vakjes op duimformaat.", t: "Elke gewoonte heeft een eigen rij van zeven vakjes." },
      { b: "Een tabbalk onderaan.", t: "Dashboard, Statistieken, Archief en Instellingen op één tik afstand." },
    ],
    points: [
      {
        title: "Eén tik per vakje",
        body: "Geen formulieren, geen dialogen. Tik om af te vinken, tik nog eens om het ongedaan te maken. Dagen die nog moeten komen blijven vergrendeld.",
      },
      {
        title: "Sleep rijen in jouw volgorde",
        body: "Pak de greep en zet wat het belangrijkst is bovenaan. De volgorde wordt in je account bewaard, dus elk apparaat toont dezelfde lijst.",
      },
      {
        title: "Elke maand, heen en terug",
        body: "Blader door eerdere maanden om te zien hoe een gewoonte er in het voorjaar voor stond, en spring terug met Laatste.",
      },
    ],
  },

  builder: {
    eyebrow: "Een gewoonte maken",
    title: "Stel een gewoonte in zoals je hem echt doet.",
    lead: "Geef hem een naam, een icoon en een kleur, en kies hoe vaak per dag hij voorkomt. Drie keer per dag vitamines is één gewoonte met drie check-ins, niet drie losse gewoonten.",
    formTitle: "Nieuwe gewoonte",
    name: "Naam",
    defaultName: "Water drinken",
    untitled: "Naamloze gewoonte",
    icon: "Icoon · 27 om uit te kiezen",
    color: "Kleur",
    colorNames: ["Hemel", "Smaragd", "Violet", "Amber", "Roos", "Blauwgroen", "Indigo", "Leisteen"],
    randomColor: "Willekeurige kleur",
    anyColor: "Elke kleur",
    timesPerDay: "Keer per dag",
    fewer: "Minder check-ins",
    more: "Meer check-ins",
    showStreak: "Reeks tonen",
    slotNames: "Namen van check-ins",
    slotNameAria: "Naam van check-in {n}",
    oneSlot: "Eén check-in per dag. Voeg er meer toe om de dag op te delen in benoemde momenten.",
    previewTitle: "Voorbeeld in je raster",
    today: "Vandaag",
    done: "Klaar",
    statusDoneOne: "Klaar voor vandaag. Telt mee voor de reeks.",
    statusDoneMany: "Alle {total} check-ins zijn binnen, dus vandaag telt.",
    statusOpenOne: "Nog niet gedaan. De reeks wacht tot middernacht.",
    statusOpenMany: "{done} van {total} gedaan. Vandaag telt zodra alle {total} binnen zijn.",
    points: [
      {
        title: "Tot tien check-ins per dag",
        body: "Elke check-in krijgt een eigen stukje van het vakje en een eigen naam. Laat je een naam leeg, dan wordt een standaardnaam ingevuld.",
      },
      {
        title: "Een dag telt als hij compleet is",
        body: "Twee van drie toont voortgang, geen voltooide dag. Reeksen en statistieken tellen alleen dagen waarop elke check-in binnen is.",
      },
      {
        title: "Makkelijk uit elkaar te houden",
        body: "Acht vaste kleuren, een knop voor een willekeurige kleur, of elke kleur via de kiezer of een hexcode. Voeg desgewenst een korte beschrijving toe.",
      },
    ],
  },

  streaks: {
    eyebrow: "Reeksen",
    title: "Een reeks die om 9 uur ’s ochtends niet in paniek raakt.",
    lead: "Zolang vandaag niet klaar is, telt je huidige reeks tot en met gisteren, dus bij het ontbijt zakt hij nooit naar nul. Je beste reeks staat er vlak naast.",
    barTitle: "{name} · laatste vijf weken",
    checkIn: "Vandaag afvinken",
    undo: "Vandaag terugdraaien",
    current: "dagen in je huidige reeks",
    best: "dagen in je beste reeks",
    msgDone: "Vandaag is klaar en geteld.",
    msgOpen: "Vandaag is nog open. De reeks telt tot en met gisteren en wacht tot middernacht.",
    msgMissed: "Gisteren is gemist, dus de reeks begint vandaag opnieuw.",
    msgBest: "Dit is je beste reeks tot nu toe.",
    legendCurrent: "Huidige reeks",
    legendBest: "Beste reeks",
    legendOther: "Andere check-ins",
    points: [
      {
        title: "Probeer hem te breken",
        body: "Klik op een willekeurige dag in de kalender hierboven. Mis gisteren en de reeks begint opnieuw; vul een gat en twee reeksen worden er één.",
      },
      {
        title: "Zet de teller uit",
        body: "Het reeksbadge is per gewoonte optioneel. Zet Reeks tonen uit waar een getal als druk zou voelen.",
      },
      {
        title: "Geen apart reekslogboek",
        body: "Reeksen komen rechtstreeks uit je vakjes, dus een vergeten vinkje herstellen herstelt ook de reeks, over de hele geschiedenis van de gewoonte.",
      },
    ],
  },

  page: {
    eyebrow: "Gewoontepagina",
    title: "Elke gewoonte krijgt een eigen pagina.",
    lead: "Open een gewoonte vanuit het raster en zie of hij vandaag klaar is, hoe de laatste weken verlopen, welke maanden en weekdagen hem dragen en welke check-in je vaak overslaat.",
    pickLabel: "Gewoonte",
    doneToday: "Vandaag voltooid",
    notDoneToday: "Vandaag niet gedaan",
    slotsToday: "{done}/{total} check-ins vandaag",
    thisMonth: "Deze maand",
    allTime: "Sinds het begin",
    currentStreak: "Huidige reeks",
    bestStreak: "Beste reeks",
    days: "{n} dagen",
    rolling: "Voortschrijdende voltooiing over 7 dagen",
    rollingTag: "Laatste 30 dagen",
    months: "Voltooide dagen per maand",
    monthsTag: "Laatste 6 maanden",
    weekdays: "Weekpatroon",
    slots: "Uitsplitsing per check-in",
    weakestSlot: "Zwakste check-in: **{slot}**",
    oneSlot: "Eén check-in per dag. Geef een gewoonte er twee of meer om te zien welk deel van de dag wegglijdt.",
    points: [
      {
        title: "Een voortschrijdende lijn",
        body: "Een voortschrijdend gemiddelde over zeven dagen voor de laatste 7 of 30 dagen of zelfgekozen datums, zodat één slechte dag nooit op een trend lijkt.",
      },
      {
        title: "Zes maanden in één blik",
        body: "Voltooide dagen voor elke recente maand, zodat een langzame terugval opvalt voordat de gewoonte stilletjes verdwijnt.",
      },
      {
        title: "Weekdagen en check-ins",
        body: "Voltooiing per weekdag en, bij gewoonten met meerdere check-ins, per moment. Als de avonden het probleem zijn, zie je het.",
      },
    ],
  },

  stats: {
    eyebrow: "Statistieken",
    title: "Vind de weekdag waarop je afhaakt.",
    lead: "Kies een periode en ImproTrack rangschikt je gewoonten, laat in een grafiek zien hoeveel van elke dag je deed, en toont je weekritme over alles wat je bijhoudt.",
    rangeLabel: "Periode",
    ranges: { month: "Deze maand", d7: "7 dagen", d30: "30 dagen", d90: "90 dagen", custom: "Aangepast" },
    from: "Van",
    to: "Tot",
    kpiHabits: "Gewoonten in beeld",
    kpiRate: "Gemiddeld succespercentage",
    kpiDays: "Voltooide dagen",
    kpiDaysValue: "{done} van {total}",
    kpiStreak: "Beste lopende reeks",
    daily: "Dagelijkse voltooiing",
    dailyMeta: "Piek {peak}% · gemiddeld {avg}% · beste dag {date}",
    chartLabel: "Dagelijkse voltooiing, {from} tot {to}",
    leaderboard: "Ranglijst",
    strongest: "Sterkste in de periode: **{name}**, {rate}%",
    weekday: "Weekritme",
    weakest: "Zwakste dag: {day}, {rate}%",
    points: [
      {
        title: "Vijf periodes",
        body: "Deze maand, de laatste 7, 30 of 90 dagen, of elke begin- en einddatum die je kiest.",
      },
      {
        title: "Een ranglijst, geen schuldgevoel",
        body: "Gewoonten gerangschikt op voltooiing, met de sterkste van de periode bij naam genoemd.",
      },
      {
        title: "Jouw weekritme",
        body: "De gemiddelde voltooiing per weekdag over al je gewoonten. Een zwakke dag is dan geen gevoel meer, maar een getal.",
      },
    ],
  },

  archive: {
    eyebrow: "Archief",
    title: "Pauzeer een gewoonte. Bewaar de geschiedenis.",
    lead: "Klaar met trainen voor de wedstrijd? Archiveer de gewoonte. Hij verdwijnt uit je raster en statistieken, bewaart elke check-in en komt met één klik terug als je hem weer nodig hebt.",
    active: "Actieve gewoonten",
    activeCount: "{n} actief",
    archiveBtn: "Archiveren",
    completedDays: "{n} voltooide dagen",
    archiveTitle: "Archief",
    kept: "{n} voltooide dagen bewaard",
    restore: "Herstellen",
    deleteAria: "{name} definitief verwijderen",
    askTitle: "{name} voorgoed verwijderen?",
    askBody: "De {n} voltooide dagen gaan ook weg. Dit kan niet ongedaan worden gemaakt.",
    cancel: "Annuleren",
    delete: "Verwijderen",
    emptyActive: "Alles is gearchiveerd. Herstel een gewoonte om hem terug te halen.",
    emptyArchive: "Niets gearchiveerd. Gepauzeerde gewoonten wachten hier met hun geschiedenis.",
    toastArchived: "‘{name}’ gearchiveerd",
    toastUndo: "Ongedaan maken",
    toastOpen: "Archief openen",
    toastRestored: "Hersteld met volledige geschiedenis",
    toastDeleted: "Definitief verwijderd",
    points: [
      {
        title: "Meteen ongedaan maken",
        body: "Verkeerde gearchiveerd? De bevestiging heeft een knop Ongedaan maken en een snelkoppeling naar het archief.",
      },
      {
        title: "Herstellen met alles erop en eraan",
        body: "Een herstelde gewoonte keert terug in je raster met de volledige geschiedenis, inclusief reeksen en statistieken.",
      },
      {
        title: "Alleen bewust verwijderen",
        body: "Definitief verwijderen zit in het archief en vraagt altijd eerst om bevestiging. Gearchiveerde gewoonten tellen nooit mee in je actieve totalen.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Overal",
    title: "Hetzelfde raster op je telefoon, laptop en tablet.",
    lead: "ImproTrack draait in de browser en installeer je als een app. Log in met Google en je gewoonten gaan met je mee, in jouw taal en licht of donker.",
    installTitle: "Installeer het als een app",
    platformLabel: "Platform",
    iphone: "iPhone",
    android: "Android en desktop",
    iosSteps: [
      "Open improtrack.com in Safari en tik op **Deel**.",
      "Kies **Zet op beginscherm**.",
      "Open ImproTrack vanaf je beginscherm, schermvullend.",
    ],
    dialogTitle: "ImproTrack installeren",
    dialogBody: "Opent in een eigen venster, met een offlinepagina als er geen verbinding is.",
    dialogLater: "Niet nu",
    dialogInstall: "Installeren",
    installNote: "De installatiekaart verschijnt vanzelf in ondersteunde browsers. Sluit hem één keer en hij blijft weg.",
    syncTitle: "Eén account, elk apparaat",
    synced: "Gesynchroniseerd",
    saving: "Opslaan…",
    laptop: "Laptop",
    phone: "Telefoon",
    syncNote: "Vink op een van beide schermen een vakje af. Check-ins worden in je account opgeslagen en verschijnen overal waar je bent ingelogd.",
    langTitle: "Spreekt 17 talen",
    langNote: "Kies een taal en de app volgt, inclusief een lay-out van rechts naar links voor Arabisch.",
    themeTitle: "Licht, donker en offline",
    light: "Licht",
    dark: "Donker",
    themeNote: "Kies licht of donker in Instellingen. Na installatie laden schermen die je al hebt geopend ook zonder verbinding; inloggen en nieuwe check-ins opslaan gaan verder zodra je weer online bent.",
  },

  more: {
    title: "De kleine dingen, goed gedaan.",
    lead: "Wat je op dag veertig opvalt, niet op dag één.",
    cards: [
      {
        title: "Snel je weg vinden",
        items: [
          "Een zijbalk met elke actieve gewoonte",
          "Statistieken direct vanuit elke rij",
          "Een tabbalk met Dashboard, Statistieken, Archief en Instellingen op telefoons",
        ],
      },
      {
        title: "Moeilijk om iets kwijt te raken",
        items: [
          "Ongedaan maken direct na archiveren",
          "Herstellen brengt elke check-in terug",
          "Definitief verwijderen vraagt altijd eerst",
        ],
      },
      {
        title: "Cijfers die je kunt vertrouwen",
        items: [
          "Dagen die nog moeten komen tellen nooit tegen je",
          "Een dag telt pas als elke check-in binnen is",
          "Vandaag blijft open tot middernacht",
        ],
      },
      {
        title: "Synchronisatie die je ziet",
        items: [
          "Instellingen toont Gesynchroniseerd, Opslaan of Aandacht vereist",
          "Openstaande opslagacties en de laatste fout, als die er is",
          "Elk account leest alleen zijn eigen gegevens",
        ],
      },
      {
        title: "Je profiel",
        items: [
          "Weergavenaam en foto",
          "Upload een foto, gebruik die van Google of verwijder hem",
          "Accountgegevens en uitloggen in Instellingen",
        ],
      },
      {
        title: "Voor iedereen gemaakt",
        items: [
          "Schermlezerlabels op elk vakje",
          "Lay-out van rechts naar links voor Arabisch",
          "Lichte en donkere thema’s",
        ],
      },
    ],
    tags: [
      "Slepen om te ordenen",
      "Eigen namen voor check-ins",
      "Willekeurige kleur",
      "Hexkleur invoeren",
      "Beschrijvingen",
      "Maandnavigatie",
      "Weekweergave op telefoons",
      "Archiveren ongedaan maken",
      "Synchronisatiestatus",
      "Profielfoto",
      "Installatievoorstel",
      "Offlinepagina",
      "17 talen",
      "Rechts naar links",
      "Licht en donker",
    ],
  },

  compare: {
    title: "Waarom een raster voor gewoonten beter werkt dan een lijst.",
    lead: "To-do-apps zijn gemaakt voor dingen die je één keer afrondt. Gewoonten herhalen zich, en herhaling lees je het makkelijkst als patroon.",
    columns: ["ImproTrack", "To-dolijst", "Spreadsheet", "Reeksteller"],
    yes: "Ja",
    no: "Nee",
    rows: [
      { label: "Afvinken met één tik", cells: [true, true, false, true] },
      { label: "De hele maand in één blik", cells: [true, false, true, false] },
      { label: "Meerdere check-ins per dag voor één gewoonte", cells: [true, false, "Met de hand", false] },
      { label: "Statistieken zonder formules", cells: [true, false, false, "Alleen de reeks"] },
      { label: "Pauzeren en de geschiedenis bewaren", cells: [true, false, "Met de hand", false] },
    ],
    note: "Typisch gedrag van elk soort hulpmiddel, niet van een specifiek product.",
  },

  video: {
    eyebrow: "In actie",
    title: "Bekijk de rondleiding.",
    lead: "Een gewoonte maken, afvinken in het raster en de statistieken lezen, in één korte video.",
    videoTitle: "Rondleiding door ImproTrack",
    play: "Rondleiding door ImproTrack afspelen",
  },

  faq: {
    title: "Vragen, beantwoord.",
    lead: "Nog twijfels? Open het dashboard; inloggen met Google is genoeg.",
    items: [
      {
        q: "Is ImproTrack gratis?",
        a: "Ja. Log in met Google en begin. Er is geen betaald abonnement en geen proefperiode die afloopt.",
      },
      {
        q: "Waarom log ik in met Google?",
        a: "Je gewoonten worden in je account opgeslagen, dus ze verschijnen op elk apparaat waarop je bent ingelogd. Elk account kan alleen zijn eigen gegevens lezen.",
      },
      {
        q: "Kan ik iets vaker dan één keer per dag bijhouden?",
        a: "Ja. Stel 1 tot 10 check-ins per dag in en geef elke check-in een naam. De dag telt als voltooid wanneer ze allemaal zijn afgevinkt.",
      },
      {
        q: "Telt een half voltooide dag?",
        a: "Nog niet. Met drie check-ins waarvan twee gedaan toont het vakje je voortgang, en de dag telt zodra de derde binnen is. Je reeks wacht tot middernacht.",
      },
      {
        q: "Wat gebeurt er als ik een gewoonte archiveer?",
        a: "Hij verdwijnt uit je raster en statistieken, maar elke check-in blijft bewaard. Herstel hem wanneer je wilt, of verwijder hem definitief vanuit het archief.",
      },
      {
        q: "Werkt het offline?",
        a: "Geïnstalleerd opent het schermen die je al hebt bezocht zonder verbinding. Voor inloggen en nieuwe check-ins opslaan moet je online zijn.",
      },
      {
        q: "Kan ik het op mijn telefoon installeren?",
        a: "Ja. Tik op de iPhone op Deel en daarna op Zet op beginscherm. Gebruik op Android en in Chrome of Edge op de desktop de knop Installeren.",
      },
      {
        q: "Welke talen spreekt het?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 en 한국어.",
      },
    ],
  },

  cta: {
    title: "Kies één gewoonte. Vink hem vanavond af.",
    lead: "Gratis, gesynchroniseerd op je apparaten en nu meteen klaar in je browser.",
    button: "Start gratis met Google",
  },
};
