import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 passi", desc: "Camminare, non scorrere." },
      vitamins: { name: "Prendere le vitamine", desc: "Tre piccole dosi durante la giornata." },
      read: { name: "Leggere 20 pagine", desc: "Qualsiasi libro, su carta." },
      gym: { name: "Palestra", desc: "Ogni allenamento conta." },
      phone: { name: "Niente telefono dopo le 23", desc: "Il caricabatterie resta in corridoio." },
      ride: { name: "Giro in bici", desc: "Anelli del fine settimana." },
    },
    slots: ["Mattina", "Mezzogiorno", "Pomeriggio", "Sera", "Notte", "Notte fonda"],
    slotFallback: "Spunta {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "oggi",
    noActive: "Nessuna abitudine attiva. Ripristinane una dall’archivio qui sotto.",
    tabs: ["Dashboard", "Statistiche", "Archivio", "Impostazioni"],
  },

  hero: {
    title: "Tocca il giorno. Guarda il mese riempirsi.",
    lead: "ImproTrack è un tracker di abitudini gratuito costruito attorno a un’unica griglia: le abitudini di lato, i giorni in alto. Spunta con un tocco, dividi un’abitudine in mattina e sera e lascia che serie e statistiche mostrino cosa sta davvero attecchendo.",
    ctaPrimary: "Inizia gratis con Google",
    ctaSecondary: "Guarda come funziona",
    facts: [
      "Gratis",
      "Accesso con Google, sincronizzato tra dispositivi",
      "Si installa su telefono e computer",
      "17 lingue",
    ],
    gridLabel: "Griglia di abitudini dimostrativa",
    today: "Oggi",
    todayValue: "{done} su {total}",
    rate: "Riuscita a 14 giorni",
    colRate: "Tasso",
    hint: "Tocca un quadrato qualsiasi. Le serie, la pagina dell’abitudine e i grafici più in basso leggono le stesse spunte.",
  },

  marquee: [
    { k: "Serie", b: "13 giorni", s: "Oggi resta aperto fino a mezzanotte" },
    { k: "Prendere le vitamine", b: "2 su 3 oggi", s: "Mattina, mezzogiorno, pomeriggio" },
    { k: "Ritmo settimanale", b: "Il weekend cala", s: "Visto su 90 giorni" },
    { k: "Archivio", b: "Ripristinata", s: "Con ogni spunta" },
    { k: "Installa", b: "Nella schermata Home", s: "iPhone, Android, computer" },
    { k: "Classifica", b: "Leggere 20 pagine", s: "La più forte del mese" },
    { k: "Lingue", b: "17", s: "Da English a 한국어" },
    { k: "Sincronizzazione", b: "Sincronizzato", s: "Telefono e portatile coincidono" },
  ],

  overview: {
    title: "Spunta in fretta. Leggi lo schema dopo.",
    lead: "Tutto in ImproTrack serve due momenti: i due secondi che impieghi a spuntare la giornata e il minuto in cui, più tardi, capisci cosa regge e cosa scivola.",
    cards: [
      {
        title: "La griglia",
        body: "Ogni abitudine e ogni giorno del mese in una sola schermata. Tocca un quadrato per spuntarlo.",
        stats: [
          { v: "31", l: "giorni in vista" },
          { v: "1 tocco", l: "per spunta" },
        ],
      },
      {
        title: "Più volte al giorno",
        body: "Dividi un’abitudine in un massimo di dieci spunte con nome. Il giorno conta quando ci sono tutte.",
        stats: [
          { v: "1–10", l: "spunte" },
          { v: "Con nome", l: "ognuna" },
        ],
      },
      {
        title: "Serie giuste",
        body: "Oggi resta aperto fino a mezzanotte, così una mattina lenta non spezza mai una serie.",
        stats: [
          { v: "Attuale", l: "serie" },
          { v: "Migliore", l: "serie" },
        ],
      },
      {
        title: "Una pagina per abitudine",
        body: "Lo stato di oggi, una linea mobile a sette giorni, sei mesi di giorni completati, il tuo schema settimanale e ogni spunta.",
        stats: [
          { v: "6", l: "mesi a colpo d’occhio" },
          { v: "7 giorni", l: "linea mobile" },
        ],
      },
      {
        title: "Statistiche per periodo",
        body: "Questo mese, 7, 30 o 90 giorni o date a scelta, con classifica e ritmo settimanale.",
        stats: [
          { v: "5", l: "periodi" },
          { v: "7", l: "giorni a confronto" },
        ],
      },
      {
        title: "Archivia, non eliminare",
        body: "Metti in pausa un’abitudine quando la vita cambia. La sua storia aspetta e Ripristina la riporta indietro.",
        stats: [
          { v: "Annulla", l: "subito" },
          { v: "0", l: "spunte perse" },
        ],
      },
      {
        title: "Su misura per te",
        body: "27 icone, 8 colori predefiniti o qualsiasi colore, e i tuoi nomi per ogni spunta.",
        stats: [
          { v: "27", l: "icone" },
          { v: "8 + libero", l: "colori" },
        ],
      },
      {
        title: "Su ogni schermo",
        body: "Installalo su telefono o computer, accedi con Google e resta tutto sincronizzato.",
        stats: [
          { v: "17", l: "lingue" },
          { v: "Chiaro", l: "e scuro" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "La griglia",
    title: "Tutto il mese in una schermata.",
    lead: "Le abitudini scendono di lato, i giorni scorrono in alto. Ogni quadrato è una spunta: una buona settimana sembra una linea continua e una mancanza è un buco che si vede dall’altra parte della stanza.",
    viewLabel: "Vista",
    viewMonth: "Mese · computer",
    viewWeek: "Settimana · telefono",
    prevMonth: "Mese precedente",
    nextMonth: "Mese successivo",
    latest: "Ultime",
    prevWeek: "Settimana precedente",
    nextWeek: "Settimana successiva",
    kpiHabits: "Abitudini",
    kpiRate: "Tasso di riuscita",
    kpiTotal: "Totale",
    colMonth: "Mese",
    reorder: "Riordina {name}",
    phoneTitle: "Sul telefono diventa una settimana.",
    phonePoints: [
      { b: "Sette giorni alla volta.", t: "Torna indietro settimana per settimana; oggi è evidenziato nell’intestazione." },
      { b: "Quadrati a misura di pollice.", t: "Ogni abitudine ha la sua fila di sette quadrati." },
      { b: "Una barra di schede in basso.", t: "Dashboard, Statistiche, Archivio e Impostazioni a un tocco." },
    ],
    points: [
      {
        title: "Un tocco per quadrato",
        body: "Niente moduli, niente finestre. Tocca per spuntare, tocca di nuovo per annullare. I giorni non ancora arrivati restano bloccati.",
      },
      {
        title: "Trascina le righe nel tuo ordine",
        body: "Afferra la maniglia e porta in cima ciò che conta. L’ordine viene salvato nel tuo account, così ogni dispositivo mostra lo stesso elenco.",
      },
      {
        title: "Qualsiasi mese, avanti e indietro",
        body: "Scorri i mesi precedenti per vedere come andava un’abitudine in primavera, poi torna indietro con Ultime.",
      },
    ],
  },

  builder: {
    eyebrow: "Crea un’abitudine",
    title: "Imposta un’abitudine come la fai davvero.",
    lead: "Dalle un nome, un’icona e un colore, poi decidi quante volte al giorno succede. Le vitamine tre volte al giorno sono un’abitudine con tre spunte, non tre abitudini separate.",
    formTitle: "Nuova abitudine",
    name: "Nome",
    defaultName: "Bere acqua",
    untitled: "Abitudine senza nome",
    icon: "Icona · 27 tra cui scegliere",
    color: "Colore",
    colorNames: ["Cielo", "Smeraldo", "Viola", "Ambra", "Rosa", "Verde acqua", "Indaco", "Ardesia"],
    randomColor: "Colore casuale",
    anyColor: "Qualsiasi colore",
    timesPerDay: "Volte al giorno",
    fewer: "Meno spunte",
    more: "Più spunte",
    showStreak: "Mostra serie",
    slotNames: "Nomi delle spunte",
    slotNameAria: "Nome della spunta {n}",
    oneSlot: "Una spunta al giorno. Aggiungine altre per dividerla in momenti con nome.",
    previewTitle: "Anteprima nella tua griglia",
    today: "Oggi",
    done: "Fatto",
    statusDoneOne: "Fatto per oggi. Conta per la serie.",
    statusDoneMany: "Tutte le {total} spunte ci sono, quindi oggi conta.",
    statusOpenOne: "Non ancora fatto. La serie aspetta fino a mezzanotte.",
    statusOpenMany: "{done} su {total} fatte. Oggi conta quando ci sono tutte le {total}.",
    points: [
      {
        title: "Fino a dieci spunte al giorno",
        body: "Ognuna ha la sua fetta del quadrato e il suo nome. Lascia un nome vuoto e ne viene inserito uno predefinito.",
      },
      {
        title: "Un giorno conta quando è completo",
        body: "Due su tre appaiono come progresso, non come giorno finito. Serie e statistiche contano solo i giorni con tutte le spunte.",
      },
      {
        title: "Facili da distinguere",
        body: "Otto colori predefiniti, un pulsante per il colore casuale o qualsiasi colore dal selettore o in esadecimale. Aggiungi una breve descrizione, se vuoi.",
      },
    ],
  },

  streaks: {
    eyebrow: "Serie",
    title: "Una serie che non va nel panico alle 9 del mattino.",
    lead: "Finché oggi non è fatto, la serie attuale conta fino a ieri, quindi non crolla mai a zero a colazione. La tua serie migliore è proprio accanto.",
    barTitle: "{name} · ultime cinque settimane",
    checkIn: "Spunta oggi",
    undo: "Annulla oggi",
    current: "giorni di serie attuale",
    best: "giorni della tua serie migliore",
    msgDone: "Oggi è fatto e conteggiato.",
    msgOpen: "Oggi è ancora aperto. La serie conta fino a ieri e aspetta fino a mezzanotte.",
    msgMissed: "Ieri è saltato, quindi la serie riparte da oggi.",
    msgBest: "Questa è la tua serie migliore finora.",
    legendCurrent: "Serie attuale",
    legendBest: "Serie migliore",
    legendOther: "Altre spunte",
    points: [
      {
        title: "Prova a spezzarla",
        body: "Clicca un giorno qualsiasi nel calendario qui sopra. Salta ieri e la serie riparte; riempi un buco e due serie diventano una.",
      },
      {
        title: "Spegni il contatore",
        body: "Il badge della serie è facoltativo per ogni abitudine. Disattiva Mostra serie dove un numero sembrerebbe una pressione.",
      },
      {
        title: "Nessun registro separato",
        body: "Le serie nascono direttamente dai tuoi quadrati: correggere una spunta dimenticata corregge anche la serie, su tutta la storia dell’abitudine.",
      },
    ],
  },

  page: {
    eyebrow: "Pagina dell’abitudine",
    title: "Ogni abitudine ha la sua pagina.",
    lead: "Apri un’abitudine dalla griglia per vedere se è fatta oggi, come vanno le ultime settimane, quali mesi e giorni la sostengono e quale spunta tendi a saltare.",
    pickLabel: "Abitudine",
    doneToday: "Completata oggi",
    notDoneToday: "Non fatta oggi",
    slotsToday: "{done}/{total} spunte oggi",
    thisMonth: "Questo mese",
    allTime: "Da sempre",
    currentStreak: "Serie attuale",
    bestStreak: "Serie migliore",
    days: "{n} giorni",
    rolling: "Completamento mobile a 7 giorni",
    rollingTag: "Ultimi 30 giorni",
    months: "Giorni completati al mese",
    monthsTag: "Ultimi 6 mesi",
    weekdays: "Schema settimanale",
    slots: "Dettaglio per spunta",
    weakestSlot: "Spunta più debole: **{slot}**",
    oneSlot: "Una spunta al giorno. Dai a un’abitudine due o più spunte per vedere quale parte della giornata cede.",
    points: [
      {
        title: "Una linea mobile",
        body: "Una media mobile a sette giorni sugli ultimi 7 o 30 giorni, o sulle date che scegli, così un giorno storto non sembra mai una tendenza.",
      },
      {
        title: "Sei mesi a colpo d’occhio",
        body: "I giorni completati di ogni mese recente, così un calo lento si nota prima che l’abitudine sparisca in silenzio.",
      },
      {
        title: "Giorni e spunte",
        body: "Il completamento per giorno della settimana e, per le abitudini con più spunte, per singola spunta. Se il problema sono le sere, si vede.",
      },
    ],
  },

  stats: {
    eyebrow: "Statistiche",
    title: "Trova il giorno della settimana in cui molli.",
    lead: "Scegli un periodo e ImproTrack mette in classifica le abitudini, traccia quanto di ogni giorno hai completato e mostra il tuo ritmo settimanale su tutto ciò che segui.",
    rangeLabel: "Periodo",
    ranges: { month: "Questo mese", d7: "7 giorni", d30: "30 giorni", d90: "90 giorni", custom: "Personalizzato" },
    from: "Dal",
    to: "Al",
    kpiHabits: "Abitudini incluse",
    kpiRate: "Tasso medio di riuscita",
    kpiDays: "Giorni completati",
    kpiDaysValue: "{done} su {total}",
    kpiStreak: "Miglior serie in corso",
    daily: "Completamento giornaliero",
    dailyMeta: "Picco {peak}% · media {avg}% · giorno migliore {date}",
    chartLabel: "Completamento giornaliero, dal {from} al {to}",
    leaderboard: "Classifica",
    strongest: "La più forte nel periodo: **{name}**, {rate}%",
    weekday: "Ritmo settimanale",
    weakest: "Giorno più debole: {day}, {rate}%",
    points: [
      {
        title: "Cinque periodi",
        body: "Questo mese, gli ultimi 7, 30 o 90 giorni, o qualsiasi data di inizio e fine.",
      },
      {
        title: "Una classifica, non un rimprovero",
        body: "Abitudini ordinate per tasso di completamento, con la più forte del periodo citata per nome.",
      },
      {
        title: "Il tuo ritmo settimanale",
        body: "Il completamento medio di ogni giorno della settimana su tutte le abitudini. Un giorno debole smette di essere una sensazione e diventa un numero.",
      },
    ],
  },

  archive: {
    eyebrow: "Archivio",
    title: "Metti in pausa un’abitudine. Tieni la sua storia.",
    lead: "Finito l’allenamento per la gara? Archivia l’abitudine. Esce dalla griglia e dalle statistiche, conserva ogni spunta e torna con un clic quando ti serve di nuovo.",
    active: "Abitudini attive",
    activeCount: "{n} attive",
    archiveBtn: "Archivia",
    completedDays: "{n} giorni completati",
    archiveTitle: "Archivio",
    kept: "{n} giorni completati conservati",
    restore: "Ripristina",
    deleteAria: "Elimina {name} definitivamente",
    askTitle: "Eliminare {name} per sempre?",
    askBody: "Se ne vanno anche i suoi {n} giorni completati. Non si può annullare.",
    cancel: "Annulla",
    delete: "Elimina",
    emptyActive: "È tutto archiviato. Ripristina un’abitudine per riaverla.",
    emptyArchive: "Niente in archivio. Le abitudini in pausa aspettano qui con la loro storia.",
    toastArchived: "“{name}” archiviata",
    toastUndo: "Annulla",
    toastOpen: "Apri archivio",
    toastRestored: "Ripristinata con tutta la sua storia",
    toastDeleted: "Eliminata definitivamente",
    points: [
      {
        title: "Annulla subito",
        body: "Archiviata quella sbagliata? La conferma ha un pulsante Annulla e una scorciatoia per l’archivio.",
      },
      {
        title: "Ripristina con tutto",
        body: "Un’abitudine ripristinata torna nella griglia con tutta la sua storia, serie e statistiche comprese.",
      },
      {
        title: "Elimina solo di proposito",
        body: "L’eliminazione definitiva sta nell’archivio e chiede sempre conferma. Le abitudini archiviate non contano mai nei totali attivi.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Ovunque",
    title: "La stessa griglia su telefono, portatile e tablet.",
    lead: "ImproTrack funziona nel browser e si installa come un’app. Accedi con Google e le tue abitudini ti seguono, nella tua lingua e in chiaro o scuro.",
    installTitle: "Installalo come un’app",
    platformLabel: "Piattaforma",
    iphone: "iPhone",
    android: "Android e computer",
    iosSteps: [
      "Apri improtrack.com in Safari e tocca **Condividi**.",
      "Scegli **Aggiungi a schermata Home**.",
      "Apri ImproTrack dalla schermata Home, a schermo intero.",
    ],
    dialogTitle: "Installa ImproTrack",
    dialogBody: "Si apre in una finestra tutta sua, con una pagina offline quando manca la connessione.",
    dialogLater: "Non ora",
    dialogInstall: "Installa",
    installNote: "La scheda di installazione compare da sola nei browser supportati. Chiudila una volta e non torna più.",
    syncTitle: "Un account, ogni dispositivo",
    synced: "Sincronizzato",
    saving: "Salvataggio…",
    laptop: "Portatile",
    phone: "Telefono",
    syncNote: "Spunta un quadrato su uno dei due schermi. Le spunte vengono salvate nel tuo account e compaiono ovunque tu abbia effettuato l’accesso.",
    langTitle: "Parla 17 lingue",
    langNote: "Scegli una lingua e l’app si adegua, incluso il layout da destra a sinistra per l’arabo.",
    themeTitle: "Chiaro, scuro e offline",
    light: "Chiaro",
    dark: "Scuro",
    themeNote: "Scegli chiaro o scuro nelle Impostazioni. Una volta installata, le schermate già aperte si caricano senza connessione; accesso e salvataggio di nuove spunte riprendono quando torni online.",
  },

  more: {
    title: "Le piccole cose, fatte bene.",
    lead: "Quelle che noti al quarantesimo giorno, non al primo.",
    cards: [
      {
        title: "Ti orienti subito",
        items: [
          "Una barra laterale con tutte le abitudini attive",
          "Statistiche direttamente da ogni riga",
          "Una barra di schede con Dashboard, Statistiche, Archivio e Impostazioni sul telefono",
        ],
      },
      {
        title: "Difficile perdere qualcosa",
        items: [
          "Annulla subito dopo l’archiviazione",
          "Ripristina riporta ogni spunta",
          "L’eliminazione definitiva chiede sempre conferma",
        ],
      },
      {
        title: "Numeri affidabili",
        items: [
          "I giorni non ancora arrivati non contano mai contro di te",
          "Un giorno conta solo quando ci sono tutte le spunte",
          "Oggi resta aperto fino a mezzanotte",
        ],
      },
      {
        title: "Sincronizzazione visibile",
        items: [
          "Le Impostazioni mostrano Sincronizzato, Salvataggio o Richiede attenzione",
          "Salvataggi in sospeso e l’ultimo errore, se c’è",
          "Ogni account legge solo i propri dati",
        ],
      },
      {
        title: "Il tuo profilo",
        items: [
          "Nome visualizzato e foto",
          "Carica una foto, usa quella di Google o rimuovila",
          "Dati dell’account e uscita nelle Impostazioni",
        ],
      },
      {
        title: "Pensato per tutti",
        items: [
          "Etichette per screen reader su ogni quadrato",
          "Layout da destra a sinistra per l’arabo",
          "Temi chiaro e scuro",
        ],
      },
    ],
    tags: [
      "Trascina per riordinare",
      "Nomi delle spunte personalizzati",
      "Colore casuale",
      "Colore esadecimale",
      "Descrizioni delle abitudini",
      "Navigazione per mesi",
      "Vista settimanale sul telefono",
      "Annulla archiviazione",
      "Stato della sincronizzazione",
      "Foto profilo",
      "Invito all’installazione",
      "Pagina offline",
      "17 lingue",
      "Da destra a sinistra",
      "Chiaro e scuro",
    ],
  },

  compare: {
    title: "Perché per le abitudini una griglia batte una lista.",
    lead: "Le app di cose da fare sono pensate per ciò che finisci una volta. Le abitudini si ripetono, e la ripetizione si legge meglio come uno schema.",
    columns: ["ImproTrack", "Lista di cose da fare", "Foglio di calcolo", "Contatore di serie"],
    yes: "Sì",
    no: "No",
    rows: [
      { label: "Spunta con un tocco", cells: [true, true, false, true] },
      { label: "Tutto il mese a colpo d’occhio", cells: [true, false, true, false] },
      { label: "Più spunte al giorno per un’abitudine", cells: [true, false, "A mano", false] },
      { label: "Statistiche senza scrivere formule", cells: [true, false, false, "Solo la serie"] },
      { label: "Pausa mantenendo la storia", cells: [true, false, "A mano", false] },
    ],
    note: "Comportamento tipico di ogni tipo di strumento, non di un prodotto specifico.",
  },

  video: {
    eyebrow: "Guardalo in azione",
    title: "Guarda il tour.",
    lead: "Crea un’abitudine, spunta dalla griglia e leggi le statistiche, in un breve video.",
    videoTitle: "Tour di ImproTrack",
    play: "Riproduci il tour di ImproTrack",
  },

  faq: {
    title: "Domande e risposte.",
    lead: "Ancora dubbi? Apri la dashboard; basta un accesso con Google.",
    items: [
      {
        q: "ImproTrack è gratis?",
        a: "Sì. Accedi con Google e inizia. Non c’è un piano a pagamento né una prova che scade.",
      },
      {
        q: "Perché accedo con Google?",
        a: "Le tue abitudini sono salvate nel tuo account, quindi compaiono su ogni dispositivo in cui accedi. Ogni account può leggere solo i propri dati.",
      },
      {
        q: "Posso tracciare qualcosa più volte al giorno?",
        a: "Sì. Imposta da 1 a 10 spunte al giorno e dai un nome a ciascuna. Il giorno conta come fatto quando sono tutte spuntate.",
      },
      {
        q: "Un giorno fatto a metà conta?",
        a: "Non ancora. Con tre spunte e due fatte, il quadrato mostra i tuoi progressi e il giorno conta quando arriva la terza. La serie aspetta fino a mezzanotte.",
      },
      {
        q: "Cosa succede quando archivio un’abitudine?",
        a: "Esce dalla griglia e dalle statistiche ma conserva ogni spunta. Ripristinala quando vuoi o eliminala definitivamente dall’archivio.",
      },
      {
        q: "Funziona offline?",
        a: "Installata, apre senza connessione le schermate che hai già visitato. Per accedere e salvare nuove spunte devi essere online.",
      },
      {
        q: "Posso installarla sul telefono?",
        a: "Sì. Su iPhone tocca Condividi e poi Aggiungi a schermata Home. Su Android e in Chrome o Edge su computer usa il pulsante Installa.",
      },
      {
        q: "Quali lingue parla?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 e 한국어.",
      },
    ],
  },

  cta: {
    title: "Scegli un’abitudine. Spuntala stasera.",
    lead: "Gratis, sincronizzato tra i tuoi dispositivi e pronto nel tuo browser adesso.",
    button: "Inizia gratis con Google",
  },
};
