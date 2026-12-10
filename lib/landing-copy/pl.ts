import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10 000 kroków", desc: "Chodzić, nie scrollować." },
      vitamins: { name: "Brać witaminy", desc: "Trzy małe dawki w ciągu dnia." },
      read: { name: "Czytać 20 stron", desc: "Dowolna książka, na papierze." },
      gym: { name: "Siłownia", desc: "Liczy się każdy trening." },
      phone: { name: "Bez telefonu po 23:00", desc: "Ładowarka zostaje w przedpokoju." },
      ride: { name: "Przejażdżka rowerem", desc: "Weekendowe pętle." },
    },
    slots: ["Rano", "Południe", "Popołudnie", "Wieczór", "Noc", "Późna noc"],
    slotFallback: "Odhaczenie {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "dziś",
    noActive: "Brak aktywnych nawyków. Przywróć jeden z archiwum poniżej.",
    tabs: ["Pulpit", "Statystyki", "Archiwum", "Ustawienia"],
  },

  hero: {
    title: "Stuknij dzień. Patrz, jak wypełnia się miesiąc.",
    lead: "ImproTrack to darmowy tracker nawyków zbudowany wokół jednej siatki: nawyki z boku, dni u góry. Odhaczaj jednym stuknięciem, dziel nawyk na rano i wieczór, a passy i statystyki pokażą, co naprawdę się przyjmuje.",
    ctaPrimary: "Zacznij za darmo z Google",
    ctaSecondary: "Zobacz, jak to działa",
    facts: [
      "Za darmo",
      "Logowanie Google, synchronizacja między urządzeniami",
      "Instaluje się na telefonie i komputerze",
      "17 języków",
    ],
    gridLabel: "Demonstracyjna siatka nawyków",
    today: "Dziś",
    todayValue: "{done} z {total}",
    rate: "Skuteczność z 14 dni",
    colRate: "Wynik",
    hint: "Stuknij dowolny kwadrat. Passy, strona nawyku i wykresy niżej czytają te same odhaczenia.",
  },

  marquee: [
    { k: "Passa", b: "13 dni", s: "Dziś jest otwarte do północy" },
    { k: "Brać witaminy", b: "2 z 3 dziś", s: "Rano, południe, popołudnie" },
    { k: "Rytm tygodnia", b: "Weekendy słabną", s: "Widać w 90 dniach" },
    { k: "Archiwum", b: "Przywrócono", s: "Z każdym odhaczeniem" },
    { k: "Instalacja", b: "Na ekranie głównym", s: "iPhone, Android, komputer" },
    { k: "Ranking", b: "Czytać 20 stron", s: "Najmocniejszy w tym miesiącu" },
    { k: "Języki", b: "17", s: "Od English po 한국어" },
    { k: "Synchronizacja", b: "Zsynchronizowano", s: "Telefon i laptop się zgadzają" },
  ],

  overview: {
    title: "Odhacz szybko. Wzór odczytaj później.",
    lead: "Wszystko w ImproTrack służy dwóm chwilom: dwóm sekundom, w których odhaczasz dzisiejszy dzień, i minucie, w której później sprawdzasz, co się trzyma, a co się wymyka.",
    cards: [
      {
        title: "Siatka",
        body: "Wszystkie nawyki i wszystkie dni miesiąca na jednym ekranie. Stuknij kwadrat, by odhaczyć.",
        stats: [
          { v: "31", l: "dni na ekranie" },
          { v: "1 stuknięcie", l: "na odhaczenie" },
        ],
      },
      {
        title: "Kilka razy dziennie",
        body: "Podziel nawyk na maksymalnie dziesięć nazwanych odhaczeń. Dzień się liczy, gdy są wszystkie.",
        stats: [
          { v: "1–10", l: "odhaczeń" },
          { v: "Z nazwą", l: "każde" },
        ],
      },
      {
        title: "Uczciwe passy",
        body: "Dziś jest otwarte do północy, więc powolny poranek nigdy nie przerywa passy.",
        stats: [
          { v: "Aktualna", l: "passa" },
          { v: "Najlepsza", l: "passa" },
        ],
      },
      {
        title: "Strona dla każdego nawyku",
        body: "Stan na dziś, krocząca linia z siedmiu dni, pół roku ukończonych dni, rozkład tygodnia i każde odhaczenie.",
        stats: [
          { v: "6", l: "miesięcy w jednym widoku" },
          { v: "7 dni", l: "krocząca linia" },
        ],
      },
      {
        title: "Statystyki z zakresami",
        body: "Ten miesiąc, 7, 30 lub 90 dni albo dowolne daty, z rankingiem i rytmem tygodnia.",
        stats: [
          { v: "5", l: "zakresów" },
          { v: "7", l: "dni tygodnia w porównaniu" },
        ],
      },
      {
        title: "Archiwizuj, nie usuwaj",
        body: "Wstrzymaj nawyk, gdy życie się zmienia. Historia czeka, a Przywróć sprowadza go z powrotem.",
        stats: [
          { v: "Cofnij", l: "od razu" },
          { v: "0", l: "utraconych odhaczeń" },
        ],
      },
      {
        title: "Po swojemu",
        body: "27 ikon, 8 gotowych kolorów lub dowolny inny i własne nazwy dla każdego odhaczenia.",
        stats: [
          { v: "27", l: "ikon" },
          { v: "8 + dowolny", l: "kolor" },
        ],
      },
      {
        title: "Na każdym ekranie",
        body: "Zainstaluj na telefonie lub komputerze, zaloguj się przez Google i wszystko pozostaje zsynchronizowane.",
        stats: [
          { v: "17", l: "języków" },
          { v: "Jasny", l: "i ciemny" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "Siatka",
    title: "Cały miesiąc na jednym ekranie.",
    lead: "Nawyki biegną w dół, dni w poprzek. Każdy kwadrat to jedno odhaczenie, więc dobry tydzień wygląda jak ciągła linia, a pominięty dzień to dziura widoczna z drugiego końca pokoju.",
    viewLabel: "Widok",
    viewMonth: "Miesiąc · komputer",
    viewWeek: "Tydzień · telefon",
    prevMonth: "Poprzedni miesiąc",
    nextMonth: "Następny miesiąc",
    latest: "Najnowsze",
    prevWeek: "Poprzedni tydzień",
    nextWeek: "Następny tydzień",
    kpiHabits: "Nawyki",
    kpiRate: "Skuteczność",
    kpiTotal: "Razem",
    colMonth: "Miesiąc",
    reorder: "Przenieś: {name}",
    phoneTitle: "Na telefonie to tydzień.",
    phonePoints: [
      { b: "Siedem dni naraz.", t: "Cofaj się tydzień po tygodniu; dziś jest wyróżnione w nagłówku." },
      { b: "Kwadraty na kciuk.", t: "Każdy nawyk ma własny rząd siedmiu kwadratów." },
      { b: "Pasek kart na dole.", t: "Pulpit, Statystyki, Archiwum i Ustawienia na jedno stuknięcie." },
    ],
    points: [
      {
        title: "Jedno stuknięcie na kwadrat",
        body: "Bez formularzy i okien dialogowych. Stuknij, by odhaczyć, stuknij ponownie, by cofnąć. Dni, które jeszcze nie nadeszły, są zablokowane.",
      },
      {
        title: "Przeciągaj wiersze po swojemu",
        body: "Chwyć uchwyt i przenieś najważniejsze na górę. Kolejność zapisuje się na koncie, więc każde urządzenie pokazuje tę samą listę.",
      },
      {
        title: "Dowolny miesiąc, tam i z powrotem",
        body: "Przeglądaj wcześniejsze miesiące, by zobaczyć, jak nawyk wyglądał wiosną, a potem wróć przyciskiem Najnowsze.",
      },
    ],
  },

  builder: {
    eyebrow: "Nowy nawyk",
    title: "Ustaw nawyk tak, jak naprawdę go robisz.",
    lead: "Nadaj mu nazwę, ikonę i kolor, a potem zdecyduj, ile razy dziennie się zdarza. Witaminy trzy razy dziennie to jeden nawyk z trzema odhaczeniami, a nie trzy osobne nawyki.",
    formTitle: "Nowy nawyk",
    name: "Nazwa",
    defaultName: "Pić wodę",
    untitled: "Nawyk bez nazwy",
    icon: "Ikona · 27 do wyboru",
    color: "Kolor",
    colorNames: ["Niebo", "Szmaragd", "Fiolet", "Bursztyn", "Róż", "Morski", "Indygo", "Łupek"],
    randomColor: "Losowy kolor",
    anyColor: "Dowolny kolor",
    timesPerDay: "Razy dziennie",
    fewer: "Mniej odhaczeń",
    more: "Więcej odhaczeń",
    showStreak: "Pokaż passę",
    slotNames: "Nazwy odhaczeń",
    slotNameAria: "Nazwa odhaczenia {n}",
    oneSlot: "Jedno odhaczenie dziennie. Dodaj więcej, by podzielić dzień na nazwane pory.",
    previewTitle: "Podgląd w siatce",
    today: "Dziś",
    done: "Zrobione",
    statusDoneOne: "Na dziś zrobione. Liczy się do passy.",
    statusDoneMany: "Wszystkie odhaczenia ({total}) są, więc dziś się liczy.",
    statusOpenOne: "Jeszcze nie zrobione. Passa czeka do północy.",
    statusOpenMany: "Zrobione {done} z {total}. Dziś się liczy, gdy będą wszystkie.",
    points: [
      {
        title: "Do dziesięciu odhaczeń dziennie",
        body: "Każde dostaje swój kawałek kwadratu i własną nazwę. Zostaw nazwę pustą, a wstawi się domyślna.",
      },
      {
        title: "Dzień liczy się, gdy jest pełny",
        body: "Dwa z trzech to postęp, a nie ukończony dzień. Passy i statystyki liczą tylko dni, w których jest każde odhaczenie.",
      },
      {
        title: "Łatwo je odróżnić",
        body: "Osiem gotowych kolorów, przycisk losowego koloru albo dowolny kolor z próbnika lub kodu hex. Jeśli chcesz, dodaj krótki opis.",
      },
    ],
  },

  streaks: {
    eyebrow: "Passy",
    title: "Passa, która nie panikuje o 9 rano.",
    lead: "Dopóki dziś nie jest zrobione, aktualna passa liczy się do wczoraj, więc przy śniadaniu nigdy nie spada do zera. Najlepsza passa jest tuż obok.",
    barTitle: "{name} · ostatnie pięć tygodni",
    checkIn: "Odhacz dziś",
    undo: "Cofnij dziś",
    current: "dni aktualnej passy",
    best: "dni najlepszej passy",
    msgDone: "Dziś zrobione i policzone.",
    msgOpen: "Dziś jest jeszcze otwarte. Passa liczy się do wczoraj i czeka do północy.",
    msgMissed: "Wczoraj pominięto, więc passa zaczyna się od nowa od dziś.",
    msgBest: "To twoja najlepsza passa.",
    legendCurrent: "Aktualna passa",
    legendBest: "Najlepsza passa",
    legendOther: "Inne odhaczenia",
    points: [
      {
        title: "Spróbuj ją przerwać",
        body: "Kliknij dowolny dzień w kalendarzu powyżej. Pomiń wczoraj, a passa zacznie się od nowa; wypełnij lukę, a dwie passy połączą się w jedną.",
      },
      {
        title: "Wyłącz licznik",
        body: "Odznaka passy jest opcjonalna dla każdego nawyku. Wyłącz Pokaż passę tam, gdzie liczba byłaby presją.",
      },
      {
        title: "Bez osobnego dziennika pass",
        body: "Passy wynikają wprost z kwadratów, więc poprawienie zapomnianego odhaczenia poprawia też passę, w całej historii nawyku.",
      },
    ],
  },

  page: {
    eyebrow: "Strona nawyku",
    title: "Każdy nawyk ma własną stronę.",
    lead: "Otwórz dowolny nawyk z siatki i zobacz, czy jest dziś zrobiony, jak idą ostatnie tygodnie, na których miesiącach i dniach tygodnia się opiera i które odhaczenie najczęściej pomijasz.",
    pickLabel: "Nawyk",
    doneToday: "Zrobione dziś",
    notDoneToday: "Dziś niezrobione",
    slotsToday: "Odhaczenia dziś: {done}/{total}",
    thisMonth: "Ten miesiąc",
    allTime: "Od początku",
    currentStreak: "Aktualna passa",
    bestStreak: "Najlepsza passa",
    days: "{n} dni",
    rolling: "Krocząca realizacja z 7 dni",
    rollingTag: "Ostatnie 30 dni",
    months: "Ukończone dni w miesiącach",
    monthsTag: "Ostatnie 6 miesięcy",
    weekdays: "Rozkład tygodnia",
    slots: "Podział na odhaczenia",
    weakestSlot: "Najsłabsze odhaczenie: **{slot}**",
    oneSlot: "Jedno odhaczenie dziennie. Daj nawykowi dwa lub więcej, by zobaczyć, która pora dnia słabnie.",
    points: [
      {
        title: "Krocząca linia",
        body: "Siedmiodniowa średnia krocząca z ostatnich 7 lub 30 dni albo z wybranych dat, więc jeden zły dzień nigdy nie wygląda jak trend.",
      },
      {
        title: "Pół roku w jednym widoku",
        body: "Ukończone dni w każdym z ostatnich miesięcy, więc powolny spadek widać, zanim nawyk po cichu zniknie.",
      },
      {
        title: "Dni tygodnia i odhaczenia",
        body: "Realizacja według dnia tygodnia, a w nawykach z kilkoma odhaczeniami według pory dnia. Jeśli problemem są wieczory, to widać.",
      },
    ],
  },

  stats: {
    eyebrow: "Statystyki",
    title: "Znajdź dzień tygodnia, w którym odpuszczasz.",
    lead: "Wybierz zakres, a ImproTrack uszereguje nawyki, pokaże na wykresie, ile z każdego dnia udało się zrobić, i wyznaczy rytm tygodnia dla wszystkiego, co śledzisz.",
    rangeLabel: "Zakres",
    ranges: { month: "Ten miesiąc", d7: "7 dni", d30: "30 dni", d90: "90 dni", custom: "Własny" },
    from: "Od",
    to: "Do",
    kpiHabits: "Nawyki w zakresie",
    kpiRate: "Średnia skuteczność",
    kpiDays: "Ukończone dni",
    kpiDaysValue: "{done} z {total}",
    kpiStreak: "Najlepsza trwająca passa",
    daily: "Realizacja dzienna",
    dailyMeta: "Szczyt {peak}% · średnio {avg}% · najlepszy dzień {date}",
    chartLabel: "Realizacja dzienna, od {from} do {to}",
    leaderboard: "Ranking",
    strongest: "Najmocniejszy w zakresie: **{name}**, {rate}%",
    weekday: "Rytm tygodnia",
    weakest: "Najsłabszy dzień: {day}, {rate}%",
    points: [
      {
        title: "Pięć zakresów",
        body: "Ten miesiąc, ostatnie 7, 30 lub 90 dni albo dowolna data początkowa i końcowa.",
      },
      {
        title: "Ranking, a nie wyrzut",
        body: "Nawyki uszeregowane według realizacji, a najmocniejszy w zakresie wymieniony z nazwy.",
      },
      {
        title: "Twój rytm tygodnia",
        body: "Średnia realizacja w każdym dniu tygodnia dla wszystkich nawyków. Słaby dzień przestaje być odczuciem i staje się liczbą.",
      },
    ],
  },

  archive: {
    eyebrow: "Archiwum",
    title: "Wstrzymaj nawyk. Zachowaj historię.",
    lead: "Koniec treningów do biegu? Zarchiwizuj nawyk. Zniknie z siatki i statystyk, zachowa każde odhaczenie i wróci jednym kliknięciem, gdy znów będzie potrzebny.",
    active: "Aktywne nawyki",
    activeCount: "Aktywne: {n}",
    archiveBtn: "Archiwizuj",
    completedDays: "Ukończone dni: {n}",
    archiveTitle: "Archiwum",
    kept: "Zachowane ukończone dni: {n}",
    restore: "Przywróć",
    deleteAria: "Usuń trwale: {name}",
    askTitle: "Usunąć „{name}” na zawsze?",
    askBody: "Znikną też ukończone dni ({n}). Tego nie można cofnąć.",
    cancel: "Anuluj",
    delete: "Usuń",
    emptyActive: "Wszystko jest w archiwum. Przywróć nawyk, aby go odzyskać.",
    emptyArchive: "Archiwum jest puste. Wstrzymane nawyki czekają tu razem z historią.",
    toastArchived: "Zarchiwizowano „{name}”",
    toastUndo: "Cofnij",
    toastOpen: "Otwórz archiwum",
    toastRestored: "Przywrócono z pełną historią",
    toastDeleted: "Usunięto trwale",
    points: [
      {
        title: "Cofnij od razu",
        body: "Zarchiwizowany nie ten nawyk? Potwierdzenie ma przycisk Cofnij i skrót do archiwum.",
      },
      {
        title: "Przywróć ze wszystkim",
        body: "Przywrócony nawyk wraca do siatki z pełną historią, łącznie z passami i statystykami.",
      },
      {
        title: "Usuwaj tylko celowo",
        body: "Trwałe usuwanie jest tylko w archiwum i zawsze pyta o potwierdzenie. Zarchiwizowane nawyki nigdy nie liczą się do aktywnych sum.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Wszędzie",
    title: "Ta sama siatka na telefonie, laptopie i tablecie.",
    lead: "ImproTrack działa w przeglądarce i instaluje się jak aplikacja. Zaloguj się przez Google, a nawyki pójdą za tobą, w twoim języku, w jasnym lub ciemnym motywie.",
    installTitle: "Zainstaluj jak aplikację",
    platformLabel: "Platforma",
    iphone: "iPhone",
    android: "Android i komputer",
    iosSteps: [
      "Otwórz improtrack.com w Safari i stuknij **Udostępnij**.",
      "Wybierz **Do ekranu początkowego**.",
      "Otwieraj ImproTrack z ekranu głównego, na pełnym ekranie.",
    ],
    dialogTitle: "Zainstaluj ImproTrack",
    dialogBody: "Otwiera się we własnym oknie i pokazuje stronę offline, gdy nie ma połączenia.",
    dialogLater: "Nie teraz",
    dialogInstall: "Zainstaluj",
    installNote: "Karta instalacji pojawia się sama w obsługiwanych przeglądarkach. Zamknij ją raz, a więcej się nie pokaże.",
    syncTitle: "Jedno konto, każde urządzenie",
    synced: "Zsynchronizowano",
    saving: "Zapisywanie…",
    laptop: "Laptop",
    phone: "Telefon",
    syncNote: "Odhacz kwadrat na dowolnym ekranie. Odhaczenia zapisują się na koncie i pojawiają wszędzie, gdzie jesteś zalogowany.",
    langTitle: "Mówi w 17 językach",
    langNote: "Wybierz język, a aplikacja się dostosuje, łącznie z układem od prawej do lewej dla arabskiego.",
    themeTitle: "Jasny, ciemny i offline",
    light: "Jasny",
    dark: "Ciemny",
    themeNote: "Jasny lub ciemny motyw wybierzesz w Ustawieniach. Po instalacji już otwarte ekrany ładują się bez połączenia; logowanie i zapisywanie nowych odhaczeń wznawia się po powrocie do sieci.",
  },

  more: {
    title: "Drobiazgi zrobione porządnie.",
    lead: "To, co zauważasz czterdziestego dnia, a nie pierwszego.",
    cards: [
      {
        title: "Szybka nawigacja",
        items: [
          "Pasek boczny ze wszystkimi aktywnymi nawykami",
          "Statystyki prosto z każdego wiersza",
          "Pasek kart z Pulpitem, Statystykami, Archiwum i Ustawieniami na telefonie",
        ],
      },
      {
        title: "Trudno coś zgubić",
        items: [
          "Cofnięcie zaraz po archiwizacji",
          "Przywrócenie oddaje każde odhaczenie",
          "Trwałe usunięcie zawsze pyta o zgodę",
        ],
      },
      {
        title: "Liczby, którym można ufać",
        items: [
          "Dni, które jeszcze nie nadeszły, nigdy nie liczą się przeciwko tobie",
          "Dzień liczy się dopiero, gdy jest każde odhaczenie",
          "Dziś jest otwarte do północy",
        ],
      },
      {
        title: "Widoczna synchronizacja",
        items: [
          "Ustawienia pokazują Zsynchronizowano, Zapisywanie lub Wymaga uwagi",
          "Oczekujące zapisy i ostatni błąd, jeśli wystąpił",
          "Każde konto czyta tylko własne dane",
        ],
      },
      {
        title: "Twój profil",
        items: [
          "Nazwa wyświetlana i zdjęcie",
          "Prześlij zdjęcie, użyj zdjęcia z Google lub je usuń",
          "Dane konta i wylogowanie w Ustawieniach",
        ],
      },
      {
        title: "Dla wszystkich",
        items: [
          "Etykiety dla czytnika ekranu na każdym kwadracie",
          "Układ od prawej do lewej dla arabskiego",
          "Jasny i ciemny motyw",
        ],
      },
    ],
    tags: [
      "Przeciąganie wierszy",
      "Własne nazwy odhaczeń",
      "Losowy kolor",
      "Kolor w hex",
      "Opisy nawyków",
      "Nawigacja po miesiącach",
      "Widok tygodnia na telefonie",
      "Cofnięcie archiwizacji",
      "Stan synchronizacji",
      "Zdjęcie profilowe",
      "Propozycja instalacji",
      "Strona offline",
      "17 języków",
      "Od prawej do lewej",
      "Jasny i ciemny",
    ],
  },

  compare: {
    title: "Dlaczego do nawyków siatka jest lepsza niż lista.",
    lead: "Aplikacje do zadań są dla rzeczy, które kończysz raz. Nawyki się powtarzają, a powtórzenia najłatwiej czytać jako wzór.",
    columns: ["ImproTrack", "Lista zadań", "Arkusz", "Licznik passy"],
    yes: "Tak",
    no: "Nie",
    rows: [
      { label: "Odhaczanie jednym stuknięciem", cells: [true, true, false, true] },
      { label: "Cały miesiąc w jednym widoku", cells: [true, false, true, false] },
      { label: "Kilka odhaczeń dziennie dla jednego nawyku", cells: [true, false, "Ręcznie", false] },
      { label: "Statystyki bez pisania formuł", cells: [true, false, false, "Tylko passa"] },
      { label: "Wstrzymanie nawyku z zachowaniem historii", cells: [true, false, "Ręcznie", false] },
    ],
    note: "Typowe zachowanie narzędzi danego rodzaju, a nie konkretnego produktu.",
  },

  video: {
    eyebrow: "Zobacz w działaniu",
    title: "Obejrzyj prezentację.",
    lead: "Tworzenie nawyku, odhaczanie w siatce i statystyki w jednym krótkim filmie.",
    videoTitle: "Prezentacja ImproTrack",
    play: "Odtwórz prezentację ImproTrack",
  },

  faq: {
    title: "Pytania i odpowiedzi.",
    lead: "Nadal masz wątpliwości? Otwórz pulpit; wystarczy logowanie przez Google.",
    items: [
      {
        q: "Czy ImproTrack jest darmowy?",
        a: "Tak. Zaloguj się przez Google i zacznij. Nie ma płatnego planu ani okresu próbnego, który się skończy.",
      },
      {
        q: "Dlaczego logowanie przez Google?",
        a: "Nawyki zapisują się na twoim koncie, więc pojawiają się na każdym urządzeniu, na którym się zalogujesz. Każde konto może czytać tylko własne dane.",
      },
      {
        q: "Czy mogę odhaczać coś kilka razy dziennie?",
        a: "Tak. Ustaw od 1 do 10 odhaczeń dziennie i nazwij każde z nich. Dzień jest zrobiony, gdy wszystkie są odhaczone.",
      },
      {
        q: "Czy dzień zrobiony w połowie się liczy?",
        a: "Jeszcze nie. Przy trzech odhaczeniach i dwóch zrobionych kwadrat pokazuje postęp, a dzień liczy się po trzecim. Passa czeka do północy.",
      },
      {
        q: "Co się dzieje, gdy archiwizuję nawyk?",
        a: "Znika z siatki i statystyk, ale zachowuje każde odhaczenie. Przywróć go w dowolnej chwili albo usuń trwale z archiwum.",
      },
      {
        q: "Czy działa offline?",
        a: "Po instalacji otwiera bez połączenia ekrany, które już odwiedziłeś. Do logowania i zapisywania nowych odhaczeń potrzebny jest internet.",
      },
      {
        q: "Czy mogę zainstalować go na telefonie?",
        a: "Tak. Na iPhonie stuknij Udostępnij, a potem Do ekranu początkowego. Na Androidzie oraz w Chrome lub Edge na komputerze użyj przycisku Zainstaluj.",
      },
      {
        q: "W jakich językach działa?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 i 한국어.",
      },
    ],
  },

  cta: {
    title: "Wybierz jeden nawyk. Odhacz go dziś wieczorem.",
    lead: "Za darmo, z synchronizacją między urządzeniami i gotowe w przeglądarce od razu.",
    button: "Zacznij za darmo z Google",
  },
};
