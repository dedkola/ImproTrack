import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 Schritte", desc: "Gehen statt scrollen." },
      vitamins: { name: "Vitamine nehmen", desc: "Drei kleine Dosen über den Tag." },
      read: { name: "20 Seiten lesen", desc: "Irgendein Buch, auf Papier." },
      gym: { name: "Fitnessstudio", desc: "Jede Einheit zählt." },
      phone: { name: "Kein Handy nach 23 Uhr", desc: "Das Ladekabel bleibt im Flur." },
      ride: { name: "Radtour", desc: "Runden am Wochenende." },
    },
    slots: ["Morgens", "Mittags", "Nachmittags", "Abends", "Nachts", "Spät nachts"],
    slotFallback: "Check-in {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "heute",
    noActive: "Keine aktiven Gewohnheiten. Stell unten eine aus dem Archiv wieder her.",
    tabs: ["Dashboard", "Statistiken", "Archiv", "Einstellungen"],
  },

  hero: {
    title: "Tipp auf den Tag. Sieh deinen Monat wachsen.",
    lead: "ImproTrack ist ein kostenloser Gewohnheitstracker rund um ein einziges Raster: deine Gewohnheiten an der Seite, die Tage oben. Hak mit einem Tipp ab, teil eine Gewohnheit in morgens und abends auf und lass Serien und Statistiken zeigen, was wirklich hängen bleibt.",
    ctaPrimary: "Kostenlos mit Google starten",
    ctaSecondary: "So funktioniert’s",
    facts: [
      "Kostenlos",
      "Google-Anmeldung, auf allen Geräten synchron",
      "Installierbar auf Handy und Desktop",
      "17 Sprachen",
    ],
    gridLabel: "Demo-Gewohnheitsraster",
    today: "Heute",
    todayValue: "{done} von {total}",
    rate: "Quote über 14 Tage",
    colRate: "Quote",
    hint: "Tipp auf ein beliebiges Feld. Serien, Gewohnheitsseite und die Diagramme weiter unten lesen dieselben Check-ins.",
  },

  marquee: [
    { k: "Serie", b: "13 Tage", s: "Heute bleibt bis Mitternacht offen" },
    { k: "Vitamine nehmen", b: "2 von 3 heute", s: "Morgens, mittags, nachmittags" },
    { k: "Wochenrhythmus", b: "Wochenenden schwächeln", s: "Über 90 Tage sichtbar" },
    { k: "Archiv", b: "Wiederhergestellt", s: "Mit jedem Check-in" },
    { k: "Installieren", b: "Auf dem Home-Bildschirm", s: "iPhone, Android, Desktop" },
    { k: "Rangliste", b: "20 Seiten lesen", s: "Diesen Monat vorn" },
    { k: "Sprachen", b: "17", s: "Von English bis 한국어" },
    { k: "Sync", b: "Synchronisiert", s: "Handy und Laptop sind sich einig" },
  ],

  overview: {
    title: "Schnell abhaken. Das Muster später lesen.",
    lead: "Alles in ImproTrack dient zwei Momenten: den zwei Sekunden, in denen du heute abhakst, und der Minute, in der du später siehst, was hält und was wegrutscht.",
    cards: [
      {
        title: "Das Raster",
        body: "Jede Gewohnheit und jeder Tag des Monats auf einem Bildschirm. Tipp auf ein Feld zum Abhaken.",
        stats: [
          { v: "31", l: "Tage im Blick" },
          { v: "1 Tipp", l: "pro Check-in" },
        ],
      },
      {
        title: "Mehrmals am Tag",
        body: "Teil eine Gewohnheit in bis zu zehn benannte Check-ins auf. Der Tag zählt, wenn alle erledigt sind.",
        stats: [
          { v: "1–10", l: "Check-ins" },
          { v: "Benannt", l: "jeder einzelne" },
        ],
      },
      {
        title: "Faire Serien",
        body: "Heute bleibt bis Mitternacht offen, ein langsamer Morgen bricht also nie eine Serie.",
        stats: [
          { v: "Aktuelle", l: "Serie" },
          { v: "Beste", l: "Serie" },
        ],
      },
      {
        title: "Eine Seite pro Gewohnheit",
        body: "Der Status von heute, eine gleitende Sieben-Tage-Linie, sechs Monate erledigter Tage, dein Wochenmuster und jeder Check-in.",
        stats: [
          { v: "6", l: "Monate auf einen Blick" },
          { v: "7 Tage", l: "gleitende Linie" },
        ],
      },
      {
        title: "Statistik mit Zeiträumen",
        body: "Dieser Monat, 7, 30 oder 90 Tage oder beliebige Daten, mit Rangliste und Wochenrhythmus.",
        stats: [
          { v: "5", l: "Zeiträume" },
          { v: "7", l: "Wochentage im Vergleich" },
        ],
      },
      {
        title: "Archivieren statt löschen",
        body: "Pausier eine Gewohnheit, wenn sich das Leben ändert. Ihr Verlauf wartet, und Wiederherstellen holt sie zurück.",
        stats: [
          { v: "Rückgängig", l: "sofort" },
          { v: "0", l: "Check-ins verloren" },
        ],
      },
      {
        title: "Ganz nach dir",
        body: "27 Symbole, 8 vordefinierte Farben oder jede beliebige, und eigene Namen für jeden Check-in.",
        stats: [
          { v: "27", l: "Symbole" },
          { v: "8 + jede", l: "Farben" },
        ],
      },
      {
        title: "Auf jedem Bildschirm",
        body: "Installier es auf Handy oder Desktop, melde dich mit Google an, und alles bleibt synchron.",
        stats: [
          { v: "17", l: "Sprachen" },
          { v: "Hell", l: "und dunkel" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "Das Raster",
    title: "Dein ganzer Monat auf einem Bildschirm.",
    lead: "Gewohnheiten stehen an der Seite, die Tage laufen oben entlang. Jedes Feld ist ein Check-in: Eine gute Woche sieht aus wie eine durchgehende Linie, eine Lücke erkennst du quer durchs Zimmer.",
    viewLabel: "Ansicht",
    viewMonth: "Monat · Desktop",
    viewWeek: "Woche · Handy",
    prevMonth: "Vorheriger Monat",
    nextMonth: "Nächster Monat",
    latest: "Neueste",
    prevWeek: "Vorherige Woche",
    nextWeek: "Nächste Woche",
    kpiHabits: "Gewohnheiten",
    kpiRate: "Trefferquote",
    kpiTotal: "Gesamt",
    colMonth: "Monat",
    reorder: "{name} verschieben",
    phoneTitle: "Auf dem Handy wird daraus eine Woche.",
    phonePoints: [
      { b: "Sieben Tage auf einmal.", t: "Blättere Woche für Woche zurück; heute ist in der Kopfzeile hervorgehoben." },
      { b: "Felder in Daumengröße.", t: "Jede Gewohnheit hat ihre eigene Reihe aus sieben Feldern." },
      { b: "Eine Tab-Leiste unten.", t: "Dashboard, Statistiken, Archiv und Einstellungen sind einen Tipp entfernt." },
    ],
    points: [
      {
        title: "Ein Tipp pro Feld",
        body: "Keine Formulare, keine Dialoge. Tippen zum Abhaken, nochmal tippen zum Rückgängigmachen. Tage, die noch nicht da sind, bleiben gesperrt.",
      },
      {
        title: "Zeilen in deine Reihenfolge ziehen",
        body: "Greif den Griff und schieb das Wichtigste nach oben. Die Reihenfolge wird in deinem Konto gespeichert, also zeigt jedes Gerät dieselbe Liste.",
      },
      {
        title: "Jeder Monat, vor und zurück",
        body: "Blättere durch frühere Monate, um zu sehen, wie eine Gewohnheit im Frühling lief, und spring mit Neueste zurück.",
      },
    ],
  },

  builder: {
    eyebrow: "Gewohnheit anlegen",
    title: "Richte eine Gewohnheit so ein, wie du sie wirklich machst.",
    lead: "Gib ihr einen Namen, ein Symbol und eine Farbe und leg fest, wie oft am Tag sie vorkommt. Dreimal täglich Vitamine sind eine Gewohnheit mit drei Check-ins, nicht drei Gewohnheiten.",
    formTitle: "Neue Gewohnheit",
    name: "Name",
    defaultName: "Wasser trinken",
    untitled: "Unbenannte Gewohnheit",
    icon: "Symbol · 27 zur Auswahl",
    color: "Farbe",
    colorNames: ["Himmel", "Smaragd", "Violett", "Bernstein", "Rose", "Petrol", "Indigo", "Schiefer"],
    randomColor: "Zufallsfarbe",
    anyColor: "Beliebige Farbe",
    timesPerDay: "Mal pro Tag",
    fewer: "Weniger Check-ins",
    more: "Mehr Check-ins",
    showStreak: "Serie anzeigen",
    slotNames: "Namen der Check-ins",
    slotNameAria: "Name von Check-in {n}",
    oneSlot: "Ein Check-in pro Tag. Füg weitere hinzu, um den Tag in benannte Abschnitte zu teilen.",
    previewTitle: "Vorschau in deinem Raster",
    today: "Heute",
    done: "Erledigt",
    statusDoneOne: "Für heute erledigt. Zählt für die Serie.",
    statusDoneMany: "Alle {total} Check-ins sind drin, also zählt heute.",
    statusOpenOne: "Noch nicht erledigt. Die Serie wartet bis Mitternacht.",
    statusOpenMany: "{done} von {total} erledigt. Heute zählt, sobald alle {total} drin sind.",
    points: [
      {
        title: "Bis zu zehn Check-ins am Tag",
        body: "Jeder bekommt ein eigenes Stück des Feldes und einen eigenen Namen. Lässt du einen Namen leer, wird ein Standardname eingesetzt.",
      },
      {
        title: "Ein Tag zählt, wenn er komplett ist",
        body: "Zwei von drei zeigen Fortschritt, keinen fertigen Tag. Serien und Statistiken zählen nur Tage, an denen jeder Check-in drin ist.",
      },
      {
        title: "Leicht zu unterscheiden",
        body: "Acht vordefinierte Farben, eine Zufallsfarbe oder jede Farbe aus dem Farbwähler oder per Hex-Code. Auf Wunsch mit kurzer Beschreibung.",
      },
    ],
  },

  streaks: {
    eyebrow: "Serien",
    title: "Eine Serie, die um 9 Uhr nicht in Panik gerät.",
    lead: "Solange heute nicht erledigt ist, zählt deine aktuelle Serie bis gestern. Beim Frühstück fällt sie also nie auf null. Deine beste Serie steht direkt daneben.",
    barTitle: "{name} · letzte fünf Wochen",
    checkIn: "Heute abhaken",
    undo: "Heute zurücknehmen",
    current: "Tage in der aktuellen Serie",
    best: "Tage in deiner besten Serie",
    msgDone: "Heute ist erledigt und gezählt.",
    msgOpen: "Heute ist noch offen. Die Serie zählt bis gestern und wartet bis Mitternacht.",
    msgMissed: "Gestern wurde verpasst, also beginnt die Serie heute neu.",
    msgBest: "Das ist deine bisher beste Serie.",
    legendCurrent: "Aktuelle Serie",
    legendBest: "Beste Serie",
    legendOther: "Andere Check-ins",
    points: [
      {
        title: "Versuch, sie zu brechen",
        body: "Klick auf einen beliebigen Tag im Kalender oben. Verpass gestern, und die Serie startet neu; füll eine Lücke, und zwei Serien werden eine.",
      },
      {
        title: "Den Zähler ausschalten",
        body: "Das Serien-Abzeichen ist für jede Gewohnheit optional. Schalt Serie anzeigen aus, wo eine Zahl nach Druck klingen würde.",
      },
      {
        title: "Kein separates Serien-Log",
        body: "Serien kommen direkt aus deinen Feldern. Wer einen vergessenen Haken nachträgt, repariert damit auch die Serie, über den ganzen Verlauf der Gewohnheit.",
      },
    ],
  },

  page: {
    eyebrow: "Gewohnheitsseite",
    title: "Jede Gewohnheit bekommt ihre eigene Seite.",
    lead: "Öffne eine Gewohnheit aus dem Raster und sieh, ob sie heute erledigt ist, wie die letzten Wochen laufen, welche Monate und Wochentage sie tragen und welchen Check-in du gern auslässt.",
    pickLabel: "Gewohnheit",
    doneToday: "Heute erledigt",
    notDoneToday: "Heute nicht erledigt",
    slotsToday: "{done}/{total} Check-ins heute",
    thisMonth: "Diesen Monat",
    allTime: "Gesamt",
    currentStreak: "Aktuelle Serie",
    bestStreak: "Beste Serie",
    days: "{n} Tage",
    rolling: "Gleitende 7-Tage-Quote",
    rollingTag: "Letzte 30 Tage",
    months: "Erledigte Tage pro Monat",
    monthsTag: "Letzte 6 Monate",
    weekdays: "Wochentagsmuster",
    slots: "Aufschlüsselung nach Check-in",
    weakestSlot: "Schwächster Check-in: **{slot}**",
    oneSlot: "Ein Check-in pro Tag. Gib einer Gewohnheit zwei oder mehr, um zu sehen, welcher Teil des Tages wegrutscht.",
    points: [
      {
        title: "Eine gleitende Linie",
        body: "Ein gleitender Sieben-Tage-Schnitt über die letzten 7 oder 30 Tage oder frei gewählte Daten, damit ein schlechter Tag nie wie ein Trend aussieht.",
      },
      {
        title: "Sechs Monate auf einen Blick",
        body: "Erledigte Tage für jeden der letzten Monate, damit ein langsames Abflauen auffällt, bevor die Gewohnheit still verschwindet.",
      },
      {
        title: "Wochentage und Check-ins",
        body: "Die Quote nach Wochentag und, bei Gewohnheiten mit mehreren Check-ins, nach Abschnitt. Wenn die Abende das Problem sind, siehst du es.",
      },
    ],
  },

  stats: {
    eyebrow: "Statistiken",
    title: "Finde den Wochentag, an dem du nachlässt.",
    lead: "Wähl einen Zeitraum, und ImproTrack ordnet deine Gewohnheiten, zeigt im Diagramm, wie viel du an jedem Tag geschafft hast, und deinen Wochenrhythmus über alles, was du trackst.",
    rangeLabel: "Zeitraum",
    ranges: { month: "Dieser Monat", d7: "7 Tage", d30: "30 Tage", d90: "90 Tage", custom: "Eigener" },
    from: "Von",
    to: "Bis",
    kpiHabits: "Gewohnheiten im Zeitraum",
    kpiRate: "Durchschnittliche Quote",
    kpiDays: "Erledigte Tage",
    kpiDaysValue: "{done} von {total}",
    kpiStreak: "Beste laufende Serie",
    daily: "Tägliche Quote",
    dailyMeta: "Spitze {peak} % · Schnitt {avg} % · bester Tag {date}",
    chartLabel: "Tägliche Quote, {from} bis {to}",
    leaderboard: "Rangliste",
    strongest: "Stärkste im Zeitraum: **{name}**, {rate} %",
    weekday: "Wochenrhythmus",
    weakest: "Schwächster Tag: {day}, {rate} %",
    points: [
      {
        title: "Fünf Zeiträume",
        body: "Dieser Monat, die letzten 7, 30 oder 90 Tage oder beliebige Start- und Enddaten.",
      },
      {
        title: "Eine Rangliste, kein schlechtes Gewissen",
        body: "Gewohnheiten nach Quote sortiert, die stärkste im Zeitraum wird beim Namen genannt.",
      },
      {
        title: "Dein Wochenrhythmus",
        body: "Die durchschnittliche Quote je Wochentag über alle Gewohnheiten. Ein schwacher Tag ist dann kein Gefühl mehr, sondern eine Zahl.",
      },
    ],
  },

  archive: {
    eyebrow: "Archiv",
    title: "Gewohnheit pausieren. Verlauf behalten.",
    lead: "Training für den Lauf vorbei? Archivier die Gewohnheit. Sie verschwindet aus Raster und Statistik, behält jeden Check-in und kommt mit einem Klick zurück, wenn du sie wieder brauchst.",
    active: "Aktive Gewohnheiten",
    activeCount: "{n} aktiv",
    archiveBtn: "Archivieren",
    completedDays: "{n} erledigte Tage",
    archiveTitle: "Archiv",
    kept: "{n} erledigte Tage gespeichert",
    restore: "Wiederherstellen",
    deleteAria: "{name} endgültig löschen",
    askTitle: "{name} für immer löschen?",
    askBody: "Die {n} erledigten Tage gehen mit. Das lässt sich nicht rückgängig machen.",
    cancel: "Abbrechen",
    delete: "Löschen",
    emptyActive: "Alles ist archiviert. Stell eine Gewohnheit wieder her, um sie zurückzuholen.",
    emptyArchive: "Nichts archiviert. Pausierte Gewohnheiten warten hier mit ihrem Verlauf.",
    toastArchived: "„{name}“ archiviert",
    toastUndo: "Rückgängig",
    toastOpen: "Archiv öffnen",
    toastRestored: "Mit vollem Verlauf wiederhergestellt",
    toastDeleted: "Endgültig gelöscht",
    points: [
      {
        title: "Sofort rückgängig",
        body: "Die falsche archiviert? Die Bestätigung hat einen Rückgängig-Button und eine Abkürzung ins Archiv.",
      },
      {
        title: "Mit allem wiederherstellen",
        body: "Eine wiederhergestellte Gewohnheit kehrt mit ihrem vollständigen Verlauf ins Raster zurück, Serien und Statistiken inklusive.",
      },
      {
        title: "Nur absichtlich löschen",
        body: "Endgültiges Löschen gibt es nur im Archiv, und es fragt immer nach. Archivierte Gewohnheiten zählen nie zu deinen aktiven Summen.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Überall",
    title: "Dasselbe Raster auf Handy, Laptop und Tablet.",
    lead: "ImproTrack läuft im Browser und lässt sich wie eine App installieren. Melde dich mit Google an, und deine Gewohnheiten folgen dir, in deiner Sprache und hell oder dunkel.",
    installTitle: "Wie eine App installieren",
    platformLabel: "Plattform",
    iphone: "iPhone",
    android: "Android & Desktop",
    iosSteps: [
      "Öffne improtrack.com in Safari und tippe auf **Teilen**.",
      "Wähle **Zum Home-Bildschirm**.",
      "Öffne ImproTrack vom Home-Bildschirm, im Vollbild.",
    ],
    dialogTitle: "ImproTrack installieren",
    dialogBody: "Öffnet sich in einem eigenen Fenster, mit einer Offline-Seite, wenn keine Verbindung besteht.",
    dialogLater: "Nicht jetzt",
    dialogInstall: "Installieren",
    installNote: "Die Installationskarte erscheint in unterstützten Browsern von selbst. Einmal geschlossen, bleibt sie weg.",
    syncTitle: "Ein Konto, jedes Gerät",
    synced: "Synchronisiert",
    saving: "Speichern…",
    laptop: "Laptop",
    phone: "Handy",
    syncNote: "Hak auf einem der beiden Bildschirme ein Feld ab. Check-ins werden in deinem Konto gespeichert und erscheinen überall, wo du angemeldet bist.",
    langTitle: "Spricht 17 Sprachen",
    langNote: "Wähl eine Sprache, und die App folgt, inklusive Rechts-nach-links-Layout für Arabisch.",
    themeTitle: "Hell, dunkel und offline",
    light: "Hell",
    dark: "Dunkel",
    themeNote: "Hell oder dunkel wählst du in den Einstellungen. Installiert laden bereits geöffnete Bildschirme auch ohne Verbindung; Anmelden und neue Check-ins speichern geht weiter, sobald du wieder online bist.",
  },

  more: {
    title: "Die kleinen Dinge, richtig gemacht.",
    lead: "Das, was dir an Tag vierzig auffällt, nicht an Tag eins.",
    cards: [
      {
        title: "Schnell zurechtfinden",
        items: [
          "Eine Seitenleiste mit allen aktiven Gewohnheiten",
          "Statistiken direkt aus jeder Zeile",
          "Eine Tab-Leiste mit Dashboard, Statistiken, Archiv und Einstellungen auf dem Handy",
        ],
      },
      {
        title: "Schwer, etwas zu verlieren",
        items: [
          "Rückgängig direkt nach dem Archivieren",
          "Wiederherstellen bringt jeden Check-in zurück",
          "Endgültiges Löschen fragt immer nach",
        ],
      },
      {
        title: "Zahlen, denen du trauen kannst",
        items: [
          "Tage, die noch nicht da sind, zählen nie gegen dich",
          "Ein Tag zählt erst, wenn jeder Check-in drin ist",
          "Heute bleibt bis Mitternacht offen",
        ],
      },
      {
        title: "Sync, den du siehst",
        items: [
          "Die Einstellungen zeigen Synchronisiert, Speichern oder Aufmerksamkeit erforderlich",
          "Ausstehende Speichervorgänge und der letzte Fehler, falls es einen gab",
          "Jedes Konto liest nur seine eigenen Daten",
        ],
      },
      {
        title: "Dein Profil",
        items: [
          "Anzeigename und Foto",
          "Foto hochladen, Google-Foto nutzen oder entfernen",
          "Kontodaten und Abmelden in den Einstellungen",
        ],
      },
      {
        title: "Für alle gebaut",
        items: [
          "Screenreader-Beschriftungen auf jedem Feld",
          "Rechts-nach-links-Layout für Arabisch",
          "Helles und dunkles Design",
        ],
      },
    ],
    tags: [
      "Ziehen zum Sortieren",
      "Eigene Check-in-Namen",
      "Zufallsfarbe",
      "Hex-Farbeingabe",
      "Beschreibungen",
      "Monatsnavigation",
      "Wochenansicht auf dem Handy",
      "Archivieren rückgängig",
      "Sync-Status",
      "Profilfoto",
      "Installationshinweis",
      "Offline-Seite",
      "17 Sprachen",
      "Rechts nach links",
      "Hell und dunkel",
    ],
  },

  compare: {
    title: "Warum ein Raster für Gewohnheiten besser ist als eine Liste.",
    lead: "To-do-Apps sind für Dinge gemacht, die man einmal erledigt. Gewohnheiten wiederholen sich, und Wiederholung liest man am leichtesten als Muster.",
    columns: ["ImproTrack", "To-do-Liste", "Tabelle", "Serienzähler"],
    yes: "Ja",
    no: "Nein",
    rows: [
      { label: "Mit einem Tipp abhaken", cells: [true, true, false, true] },
      { label: "Den ganzen Monat auf einen Blick", cells: [true, false, true, false] },
      { label: "Mehrere Check-ins pro Tag für eine Gewohnheit", cells: [true, false, "Von Hand", false] },
      { label: "Statistiken ohne Formeln", cells: [true, false, false, "Nur Serie"] },
      { label: "Gewohnheit pausieren, Verlauf behalten", cells: [true, false, "Von Hand", false] },
    ],
    note: "Typisches Verhalten der jeweiligen Werkzeugart, nicht eines bestimmten Produkts.",
  },

  video: {
    eyebrow: "In Aktion",
    title: "Sieh dir die Tour an.",
    lead: "Gewohnheit anlegen, im Raster abhaken und die Statistik lesen, in einem kurzen Video.",
    videoTitle: "ImproTrack-Tour",
    play: "ImproTrack-Tour abspielen",
  },

  faq: {
    title: "Fragen und Antworten.",
    lead: "Noch unsicher? Öffne das Dashboard; dafür reicht eine Google-Anmeldung.",
    items: [
      {
        q: "Ist ImproTrack kostenlos?",
        a: "Ja. Melde dich mit Google an und leg los. Es gibt keinen Bezahltarif und keine Testphase, die abläuft.",
      },
      {
        q: "Warum melde ich mich mit Google an?",
        a: "Deine Gewohnheiten werden in deinem Konto gespeichert und erscheinen deshalb auf jedem Gerät, auf dem du angemeldet bist. Jedes Konto kann nur seine eigenen Daten lesen.",
      },
      {
        q: "Kann ich etwas mehrmals am Tag tracken?",
        a: "Ja. Stell 1 bis 10 Check-ins pro Tag ein und benenn jeden. Der Tag gilt als erledigt, wenn alle abgehakt sind.",
      },
      {
        q: "Zählt ein halb erledigter Tag?",
        a: "Noch nicht. Bei drei Check-ins und zwei erledigten zeigt das Feld deinen Fortschritt, und der Tag zählt, sobald der dritte drin ist. Deine Serie wartet bis Mitternacht.",
      },
      {
        q: "Was passiert, wenn ich eine Gewohnheit archiviere?",
        a: "Sie verschwindet aus Raster und Statistik, behält aber jeden Check-in. Stell sie jederzeit wieder her oder lösch sie endgültig im Archiv.",
      },
      {
        q: "Funktioniert es offline?",
        a: "Installiert öffnet es bereits besuchte Bildschirme ohne Verbindung. Zum Anmelden und Speichern neuer Check-ins musst du online sein.",
      },
      {
        q: "Kann ich es auf dem Handy installieren?",
        a: "Ja. Auf dem iPhone tippst du auf Teilen und dann auf Zum Home-Bildschirm. Auf Android und in Chrome oder Edge auf dem Desktop nutzt du den Installieren-Button.",
      },
      {
        q: "Welche Sprachen spricht es?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 und 한국어.",
      },
    ],
  },

  cta: {
    title: "Nimm dir eine Gewohnheit vor. Hak sie heute Abend ab.",
    lead: "Kostenlos, auf all deinen Geräten synchron und sofort in deinem Browser bereit.",
    button: "Kostenlos mit Google starten",
  },
};
