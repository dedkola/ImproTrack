/**
 * English copy for the landing page and its live mockups. Source of truth:
 * every other locale file has the same shape (see LandingCopy).
 * Placeholders in {braces} are filled by fmt(); **double asterisks** mark bold.
 */
export const en = {
  demo: {
    habits: {
      steps: { name: "10,000 steps", desc: "Walk, not scroll." },
      vitamins: { name: "Take vitamins", desc: "Three small doses through the day." },
      read: { name: "Read 20 pages", desc: "Any book, on paper." },
      gym: { name: "Gym", desc: "Any session counts." },
      phone: { name: "No phone after 11 pm", desc: "The charger stays in the hall." },
      ride: { name: "Take a ride", desc: "Weekend loops." },
    },
    slots: ["Morning", "Midday", "Afternoon", "Evening", "Night", "Late night"],
    slotFallback: "Check-in {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "today",
    noActive: "No active habits. Restore one from the archive below.",
    tabs: ["Dashboard", "Stats", "Archive", "Settings"],
  },

  hero: {
    title: "Tap the day. Watch your month fill in.",
    lead: "ImproTrack is a free habit tracker built around one grid: your habits down the side, the days across the top. Check in with a tap, split a habit into morning and evening, and let streaks and stats show what is really sticking.",
    ctaPrimary: "Start free with Google",
    ctaSecondary: "See how it works",
    facts: [
      "Free",
      "Google sign-in, synced across devices",
      "Installs on phone and desktop",
      "17 languages",
    ],
    gridLabel: "Demo habit grid",
    today: "Today",
    todayValue: "{done} of {total}",
    rate: "14-day hit rate",
    colRate: "Rate",
    hint: "Tap any square. Streaks, the habit page and the charts further down all read the same check-ins.",
  },

  marquee: [
    { k: "Streak", b: "13 days", s: "Today stays open until midnight" },
    { k: "Take vitamins", b: "2 of 3 today", s: "Morning, midday, afternoon" },
    { k: "Weekday rhythm", b: "Weekends dip", s: "Seen across 90 days" },
    { k: "Archive", b: "Restored", s: "With every check-in" },
    { k: "Install", b: "On your home screen", s: "iPhone, Android, desktop" },
    { k: "Leaderboard", b: "Read 20 pages", s: "Strongest this month" },
    { k: "Languages", b: "17", s: "Español to 한국어" },
    { k: "Sync", b: "Synced", s: "Phone and laptop agree" },
  ],

  overview: {
    title: "Check in fast. Read the pattern later.",
    lead: "Everything ImproTrack does serves two moments: the two seconds you spend ticking off today, and the minute you spend later working out what is sticking and what is slipping.",
    cards: [
      {
        title: "The grid",
        body: "Every habit and every day of the month on one screen. Tap a square to check in.",
        stats: [
          { v: "31", l: "days in view" },
          { v: "1 tap", l: "per check-in" },
        ],
      },
      {
        title: "Several times a day",
        body: "Split a habit into up to ten named check-ins. The day counts when they are all in.",
        stats: [
          { v: "1–10", l: "check-ins" },
          { v: "Named", l: "each one" },
        ],
      },
      {
        title: "Fair streaks",
        body: "Today stays open until midnight, so a slow morning never breaks a run.",
        stats: [
          { v: "Current", l: "streak" },
          { v: "Best", l: "streak" },
        ],
      },
      {
        title: "A page per habit",
        body: "Today's status, a rolling seven-day line, six months of completed days, your weekday pattern and every check-in slot.",
        stats: [
          { v: "6", l: "months at a glance" },
          { v: "7-day", l: "rolling line" },
        ],
      },
      {
        title: "Stats with ranges",
        body: "This month, 7, 30 or 90 days, or any dates, with a leaderboard and your weekday rhythm.",
        stats: [
          { v: "5", l: "ranges" },
          { v: "7", l: "weekdays compared" },
        ],
      },
      {
        title: "Archive, don't delete",
        body: "Pause a habit when life changes. Its history waits, and Restore brings it back.",
        stats: [
          { v: "Undo", l: "right away" },
          { v: "0", l: "check-ins lost" },
        ],
      },
      {
        title: "Make it yours",
        body: "27 icons, 8 preset colors or any color, and your own names for each check-in.",
        stats: [
          { v: "27", l: "icons" },
          { v: "8 + any", l: "colors" },
        ],
      },
      {
        title: "On every screen",
        body: "Install it on your phone or desktop, sign in with Google, and it stays in sync.",
        stats: [
          { v: "17", l: "languages" },
          { v: "Light", l: "and dark" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "The grid",
    title: "Your whole month on one screen.",
    lead: "Habits run down the side, days run across the top. Every square is one check-in, so a good week looks like a solid line and a slip is a gap you can see from across the room.",
    viewLabel: "View",
    viewMonth: "Month · desktop",
    viewWeek: "Week · phone",
    prevMonth: "Previous month",
    nextMonth: "Next month",
    latest: "Latest",
    prevWeek: "Previous week",
    nextWeek: "Next week",
    kpiHabits: "Habits",
    kpiRate: "Hit rate",
    kpiTotal: "Total",
    colMonth: "Month",
    reorder: "Reorder {name}",
    phoneTitle: "On a phone it becomes a week.",
    phonePoints: [
      { b: "Seven days at a time.", t: "Page back week by week; today is highlighted in the header." },
      { b: "Thumb-sized squares.", t: "Each habit gets its own row of seven squares." },
      { b: "A tab bar at the bottom.", t: "Dashboard, Stats, Archive and Settings are one tap away." },
    ],
    points: [
      {
        title: "One tap per square",
        body: "No forms, no dialogs. Tap to check in, tap again to undo. Days that have not happened yet stay locked.",
      },
      {
        title: "Drag rows into your order",
        body: "Grab the handle and move what matters most to the top. The order is saved to your account, so every device shows the same list.",
      },
      {
        title: "Any month, back and forth",
        body: "Step through earlier months to see how a habit looked in spring, then jump back with Latest.",
      },
    ],
  },

  builder: {
    eyebrow: "Build a habit",
    title: "Set up a habit the way you actually do it.",
    lead: "Name it, give it an icon and a color, then decide how many times a day it happens. Vitamins three times a day is one habit with three check-ins, not three separate habits.",
    formTitle: "New habit",
    name: "Name",
    defaultName: "Drink water",
    untitled: "Untitled habit",
    icon: "Icon · 27 to choose from",
    color: "Color",
    colorNames: ["Sky", "Emerald", "Violet", "Amber", "Rose", "Teal", "Indigo", "Slate"],
    randomColor: "Random color",
    anyColor: "Any color",
    timesPerDay: "Times per day",
    fewer: "Fewer check-ins",
    more: "More check-ins",
    showStreak: "Show streak",
    slotNames: "Check-in names",
    slotNameAria: "Check-in {n} name",
    oneSlot: "One check-in a day. Add more to split it into named slots.",
    previewTitle: "Preview in your grid",
    today: "Today",
    done: "Done",
    statusDoneOne: "Done for today. It counts toward the streak.",
    statusDoneMany: "All {total} check-ins are in, so today counts.",
    statusOpenOne: "Not done yet. The streak waits until midnight.",
    statusOpenMany: "{done} of {total} done. Today counts once all {total} are in.",
    points: [
      {
        title: "Up to ten check-ins a day",
        body: "Each one gets its own slice of the square. Names start as Morning, Midday, Afternoon, Evening, Night and Late night, and you can rename any of them.",
      },
      {
        title: "A day counts when it is complete",
        body: "Two of three shows as progress, not as a finished day. Streaks and stats count only the days where every check-in is in.",
      },
      {
        title: "Easy to tell apart",
        body: "Eight preset colors, a random-color button, or any color from the picker or a hex code. Add a short description if you like.",
      },
    ],
  },

  streaks: {
    eyebrow: "Streaks",
    title: "A streak that doesn't panic at 9 a.m.",
    lead: "Until today is done, your current streak counts through yesterday, so it never drops to zero over breakfast. Your best run sits right next to it.",
    barTitle: "{name} · last five weeks",
    checkIn: "Check in today",
    undo: "Undo today",
    current: "days in the current streak",
    best: "days in your best streak",
    msgDone: "Today is done and counted.",
    msgOpen: "Today is still open. The streak counts through yesterday and waits until midnight.",
    msgMissed: "Yesterday was missed, so the run starts again with today.",
    msgBest: "This run is your best yet.",
    legendCurrent: "Current run",
    legendBest: "Best run",
    legendOther: "Other check-ins",
    points: [
      {
        title: "Try breaking it",
        body: "Click any day in the calendar above. Miss yesterday and the run restarts; fill a gap and two runs join into one.",
      },
      {
        title: "Turn the counter off",
        body: "Streak badges are optional for each habit. Switch Show streak off where a number would feel like pressure.",
      },
      {
        title: "No separate streak log",
        body: "Streaks come straight from your squares, so fixing a missed tick fixes the streak too, across the habit's whole history.",
      },
    ],
  },

  page: {
    eyebrow: "Habit page",
    title: "Every habit gets a page of its own.",
    lead: "Open any habit from the grid to see whether it is done today, how the last weeks are trending, which months and weekdays carry it, and which check-in you tend to skip.",
    pickLabel: "Habit",
    doneToday: "Completed today",
    notDoneToday: "Not done today",
    slotsToday: "{done}/{total} check-ins today",
    thisMonth: "This month",
    allTime: "All time",
    currentStreak: "Current streak",
    bestStreak: "Best streak",
    days: "{n} days",
    rolling: "Rolling 7-day completion",
    rollingTag: "Last 30 days",
    months: "Completed days per month",
    monthsTag: "Last 6 months",
    weekdays: "Weekday pattern",
    slots: "Slot breakdown",
    weakestSlot: "Weakest slot: **{slot}**",
    oneSlot: "One check-in a day. Give a habit two or more check-ins to see which part of the day slips.",
    points: [
      {
        title: "A rolling line",
        body: "A seven-day rolling average over the last 7 or 30 days, or dates you pick, so one bad day never looks like a trend.",
      },
      {
        title: "Six months at a glance",
        body: "Completed days for each recent month, so a slow fade shows up before the habit quietly disappears.",
      },
      {
        title: "Weekdays and slots",
        body: "Completion by day of the week and, for habits with several check-ins, by slot. If evenings are the problem, it shows.",
      },
    ],
  },

  stats: {
    eyebrow: "Statistics",
    title: "Find the day of the week you drop.",
    lead: "Pick a range and ImproTrack ranks your habits, charts how much of each day you got done, and shows your weekday rhythm across everything you track.",
    rangeLabel: "Range",
    ranges: { month: "This month", d7: "7 days", d30: "30 days", d90: "90 days", custom: "Custom" },
    from: "From",
    to: "To",
    kpiHabits: "Habits in scope",
    kpiRate: "Average hit rate",
    kpiDays: "Completed days",
    kpiDaysValue: "{done} of {total}",
    kpiStreak: "Best live streak",
    daily: "Daily completion",
    dailyMeta: "Peak {peak}% · average {avg}% · best day {date}",
    chartLabel: "Daily completion, {from} to {to}",
    leaderboard: "Leaderboard",
    strongest: "Strongest in range: **{name}**, {rate}%",
    weekday: "Weekday rhythm",
    weakest: "Weakest day: {day}, {rate}%",
    points: [
      {
        title: "Five ranges",
        body: "This month, the last 7, 30 or 90 days, or any start and end date you pick.",
      },
      {
        title: "A leaderboard, not a guilt trip",
        body: "Habits ranked by completion rate, with the strongest one in the range called out by name.",
      },
      {
        title: "Your weekday rhythm",
        body: "Average completion for each day of the week across all your habits. A weak day stops being a feeling and becomes a number.",
      },
    ],
  },

  archive: {
    eyebrow: "Archive",
    title: "Pause a habit. Keep its history.",
    lead: "Finished training for the race? Archive the habit. It leaves your grid and your stats, keeps every check-in, and comes back with one click when you need it again.",
    active: "Active habits",
    activeCount: "{n} active",
    archiveBtn: "Archive",
    completedDays: "{n} completed days",
    archiveTitle: "Archive",
    kept: "{n} completed days kept",
    restore: "Restore",
    deleteAria: "Delete {name} permanently",
    askTitle: "Delete {name} forever?",
    askBody: "Its {n} completed days go too. This can't be undone.",
    cancel: "Cancel",
    delete: "Delete",
    emptyActive: "Everything is archived. Restore a habit to bring it back.",
    emptyArchive: "Nothing archived. Habits you pause wait here with their history.",
    toastArchived: "Archived “{name}”",
    toastUndo: "Undo",
    toastOpen: "Open archive",
    toastRestored: "Restored with its full history",
    toastDeleted: "Deleted permanently",
    points: [
      {
        title: "Undo straight away",
        body: "Archived the wrong one? The confirmation has an Undo button and a shortcut to the archive.",
      },
      {
        title: "Restore with everything",
        body: "A restored habit returns to your grid with its full record, streaks and stats included.",
      },
      {
        title: "Delete only on purpose",
        body: "Permanent deletion lives in the archive and always asks first. Archived habits never count toward your active totals.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Everywhere",
    title: "Same grid on your phone, laptop and tablet.",
    lead: "ImproTrack runs in the browser and installs like an app. Sign in with Google and your habits follow you, in your language and in light or dark.",
    installTitle: "Install it like an app",
    platformLabel: "Platform",
    iphone: "iPhone",
    android: "Android & desktop",
    iosSteps: [
      "Open improtrack.com in Safari and tap **Share**.",
      "Choose **Add to Home Screen**.",
      "Open ImproTrack from your home screen, full screen.",
    ],
    dialogTitle: "Install ImproTrack",
    dialogBody: "Opens in its own window, with an offline page when there is no connection.",
    dialogLater: "Not now",
    dialogInstall: "Install",
    installNote: "The install card appears on its own in supported browsers. Dismiss it once and it stays dismissed.",
    syncTitle: "One account, every device",
    synced: "Synced",
    saving: "Saving…",
    laptop: "Laptop",
    phone: "Phone",
    syncNote: "Tick a square on either screen. Check-ins save to your account and show up wherever you are signed in.",
    langTitle: "Speaks 17 languages",
    langNote: "Pick a language and the app follows, including a right-to-left layout for Arabic.",
    themeTitle: "Light, dark and offline",
    light: "Light",
    dark: "Dark",
    themeNote: "Choose light or dark in Settings. Once installed, screens you have already opened still load without a connection; signing in and saving new check-ins resume when you are back online.",
  },

  more: {
    title: "The small things, done properly.",
    lead: "The parts you notice on day forty, not day one.",
    cards: [
      {
        title: "Find your way fast",
        items: [
          "A sidebar with every active habit",
          "View stats straight from any row",
          "A tab bar for Dashboard, Stats, Archive and Settings on phones",
        ],
      },
      {
        title: "Hard to lose anything",
        items: [
          "Undo right after you archive",
          "Restore brings back every check-in",
          "Permanent delete always asks first",
        ],
      },
      {
        title: "Numbers you can trust",
        items: [
          "Days that have not happened never count against you",
          "A day counts only when every check-in is in",
          "Today stays open until midnight",
        ],
      },
      {
        title: "Sync you can see",
        items: [
          "Settings shows Synced, Saving or Needs attention",
          "Pending saves and the last error, if there is one",
          "Each account reads only its own data",
        ],
      },
      {
        title: "Your profile",
        items: [
          "Display name and photo",
          "Upload a photo, use your Google one, or remove it",
          "Account details and sign-out in Settings",
        ],
      },
      {
        title: "Built for everyone",
        items: [
          "Screen-reader labels on every square",
          "Right-to-left layout for Arabic",
          "Light and dark themes",
        ],
      },
    ],
    tags: [
      "Drag to reorder",
      "Custom check-in names",
      "Random color",
      "Hex color input",
      "Habit descriptions",
      "Month navigation",
      "Week view on phones",
      "Undo archive",
      "Sync status",
      "Profile photo",
      "Install prompt",
      "Offline page",
      "17 languages",
      "Right-to-left",
      "Light and dark",
    ],
  },

  compare: {
    title: "Why a grid beats a list for habits.",
    lead: "To-do apps are built for things you finish once. Habits repeat, and repetition is easiest to read as a pattern.",
    columns: ["ImproTrack", "To-do list", "Spreadsheet", "Streak counter"],
    yes: "Yes",
    no: "No",
    // true = yes, false = no, a string = a qualified answer shown as text.
    rows: [
      { label: "Check in with one tap", cells: [true, true, false, true] },
      { label: "See the whole month at a glance", cells: [true, false, true, false] },
      { label: "Several check-ins a day for one habit", cells: [true, false, "By hand", false] },
      { label: "Stats without writing formulas", cells: [true, false, false, "Streak only"] },
      { label: "Pause a habit and keep its history", cells: [true, false, "By hand", false] },
    ] as { label: string; cells: (boolean | string)[] }[],
    note: "Typical behavior of each kind of tool, not of any particular product.",
  },

  video: {
    eyebrow: "See it in action",
    title: "Watch the tour.",
    lead: "Create a habit, check in from the grid, and read the stats, in one short video.",
    videoTitle: "ImproTrack tour",
    play: "Play the ImproTrack tour",
  },

  faq: {
    title: "Questions, answered.",
    lead: "Still unsure? Open the dashboard; it takes one Google sign-in.",
    items: [
      {
        q: "Is ImproTrack free?",
        a: "Yes. Sign in with Google and start tracking. There is no paid plan and no trial to run out.",
      },
      {
        q: "Why do I sign in with Google?",
        a: "Your habits are saved to your account, so they appear on every device you sign in on. Each account can only read its own data.",
      },
      {
        q: "Can I track something more than once a day?",
        a: "Yes. Set 1 to 10 check-ins per day and name each one. The day counts as done when all of them are checked.",
      },
      {
        q: "Does a half-finished day count?",
        a: "Not yet. With three check-ins and two done, the square shows your progress, and the day counts once the third is in. Your streak waits until midnight.",
      },
      {
        q: "What happens when I archive a habit?",
        a: "It leaves your grid and your stats but keeps every check-in. Restore it any time, or delete it permanently from the archive.",
      },
      {
        q: "Does it work offline?",
        a: "Installed, it opens screens you have already visited without a connection. Signing in and saving new check-ins need you to be online.",
      },
      {
        q: "Can I install it on my phone?",
        a: "Yes. On iPhone, tap Share and then Add to Home Screen. On Android and in desktop Chrome or Edge, use the Install button.",
      },
      {
        q: "Which languages does it speak?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 and 한국어.",
      },
    ],
  },

  cta: {
    title: "Pick one habit. Tap it tonight.",
    lead: "Free, synced across your devices, and ready in your browser right now.",
    button: "Start free with Google",
  },
};
