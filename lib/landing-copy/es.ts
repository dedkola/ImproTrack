import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 pasos", desc: "Caminar, no hacer scroll." },
      vitamins: { name: "Tomar vitaminas", desc: "Tres dosis pequeñas a lo largo del día." },
      read: { name: "Leer 20 páginas", desc: "Cualquier libro, en papel." },
      gym: { name: "Gimnasio", desc: "Cualquier sesión cuenta." },
      phone: { name: "Sin móvil después de las 23:00", desc: "El cargador se queda en el pasillo." },
      ride: { name: "Salir en bici", desc: "Rutas de fin de semana." },
    },
    slots: ["Mañana", "Mediodía", "Tarde", "Noche", "Medianoche", "Madrugada"],
    slotFallback: "Registro {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "hoy",
    noActive: "No hay hábitos activos. Restaura uno desde el archivo de abajo.",
    tabs: ["Panel", "Estadísticas", "Archivo", "Configuración"],
  },

  hero: {
    title: "Marca el día. Mira cómo se llena tu mes.",
    lead: "ImproTrack es un registro de hábitos gratuito construido alrededor de una sola cuadrícula: tus hábitos a un lado y los días arriba. Marca con un toque, divide un hábito en mañana y noche, y deja que las rachas y las estadísticas te muestren qué se está quedando de verdad.",
    ctaPrimary: "Empieza gratis con Google",
    ctaSecondary: "Mira cómo funciona",
    facts: [
      "Gratis",
      "Acceso con Google, sincronizado entre dispositivos",
      "Se instala en el móvil y el ordenador",
      "17 idiomas",
    ],
    gridLabel: "Cuadrícula de hábitos de demostración",
    today: "Hoy",
    todayValue: "{done} de {total}",
    rate: "Cumplimiento en 14 días",
    colRate: "Tasa",
    hint: "Toca cualquier casilla. Las rachas, la página del hábito y los gráficos de más abajo leen los mismos registros.",
  },

  marquee: [
    { k: "Racha", b: "13 días", s: "Hoy sigue abierto hasta medianoche" },
    { k: "Tomar vitaminas", b: "2 de 3 hoy", s: "Mañana, mediodía, tarde" },
    { k: "Ritmo semanal", b: "Los fines de semana bajan", s: "Visto en 90 días" },
    { k: "Archivo", b: "Restaurado", s: "Con cada registro" },
    { k: "Instalar", b: "En tu pantalla de inicio", s: "iPhone, Android, ordenador" },
    { k: "Clasificación", b: "Leer 20 páginas", s: "El más fuerte del mes" },
    { k: "Idiomas", b: "17", s: "De English a 한국어" },
    { k: "Sincronización", b: "Sincronizado", s: "Móvil y portátil coinciden" },
  ],

  overview: {
    title: "Marca rápido. Lee el patrón después.",
    lead: "Todo en ImproTrack sirve a dos momentos: los dos segundos que tardas en marcar el día y el minuto que dedicas después a ver qué se mantiene y qué se escapa.",
    cards: [
      {
        title: "La cuadrícula",
        body: "Todos tus hábitos y todos los días del mes en una pantalla. Toca una casilla para marcarla.",
        stats: [
          { v: "31", l: "días a la vista" },
          { v: "1 toque", l: "por registro" },
        ],
      },
      {
        title: "Varias veces al día",
        body: "Divide un hábito en hasta diez registros con nombre. El día cuenta cuando están todos.",
        stats: [
          { v: "1–10", l: "registros" },
          { v: "Con nombre", l: "cada uno" },
        ],
      },
      {
        title: "Rachas justas",
        body: "Hoy sigue abierto hasta medianoche, así que una mañana lenta nunca rompe la racha.",
        stats: [
          { v: "Actual", l: "racha" },
          { v: "Mejor", l: "racha" },
        ],
      },
      {
        title: "Una página por hábito",
        body: "El estado de hoy, una línea móvil de siete días, seis meses de días completados, tu patrón semanal y cada registro.",
        stats: [
          { v: "6", l: "meses de un vistazo" },
          { v: "7 días", l: "línea móvil" },
        ],
      },
      {
        title: "Estadísticas por periodo",
        body: "Este mes, 7, 30 o 90 días, o las fechas que quieras, con clasificación y tu ritmo semanal.",
        stats: [
          { v: "5", l: "periodos" },
          { v: "7", l: "días comparados" },
        ],
      },
      {
        title: "Archiva, no borres",
        body: "Pausa un hábito cuando cambie tu vida. Su historial espera y Restaurar lo trae de vuelta.",
        stats: [
          { v: "Deshacer", l: "al instante" },
          { v: "0", l: "registros perdidos" },
        ],
      },
      {
        title: "A tu manera",
        body: "27 iconos, 8 colores predefinidos o cualquier color, y tus propios nombres para cada registro.",
        stats: [
          { v: "27", l: "iconos" },
          { v: "8 + otro", l: "colores" },
        ],
      },
      {
        title: "En cualquier pantalla",
        body: "Instálalo en el móvil o el ordenador, entra con Google y todo queda sincronizado.",
        stats: [
          { v: "17", l: "idiomas" },
          { v: "Claro", l: "y oscuro" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "La cuadrícula",
    title: "Todo tu mes en una pantalla.",
    lead: "Los hábitos van hacia abajo y los días hacia la derecha. Cada casilla es un registro, así que una buena semana parece una línea continua y un fallo es un hueco que se ve desde el otro lado de la habitación.",
    viewLabel: "Vista",
    viewMonth: "Mes · ordenador",
    viewWeek: "Semana · móvil",
    prevMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    latest: "Último",
    prevWeek: "Semana anterior",
    nextWeek: "Semana siguiente",
    kpiHabits: "Hábitos",
    kpiRate: "Tasa de acierto",
    kpiTotal: "Total",
    colMonth: "Mes",
    reorder: "Reordenar {name}",
    phoneTitle: "En el móvil se convierte en una semana.",
    phonePoints: [
      { b: "Siete días cada vez.", t: "Retrocede semana a semana; hoy aparece resaltado en la cabecera." },
      { b: "Casillas a la medida del pulgar.", t: "Cada hábito tiene su propia fila de siete casillas." },
      { b: "Una barra de pestañas abajo.", t: "Panel, Estadísticas, Archivo y Configuración a un toque." },
    ],
    points: [
      {
        title: "Un toque por casilla",
        body: "Sin formularios ni diálogos. Toca para marcar y vuelve a tocar para deshacer. Los días que aún no han llegado siguen bloqueados.",
      },
      {
        title: "Arrastra las filas a tu orden",
        body: "Agarra el asa y sube lo más importante. El orden se guarda en tu cuenta, así que todos tus dispositivos muestran la misma lista.",
      },
      {
        title: "Cualquier mes, adelante y atrás",
        body: "Recorre meses anteriores para ver cómo iba un hábito en primavera y vuelve con Último.",
      },
    ],
  },

  builder: {
    eyebrow: "Crea un hábito",
    title: "Configura un hábito tal como lo haces de verdad.",
    lead: "Ponle nombre, un icono y un color, y decide cuántas veces al día ocurre. Tomar vitaminas tres veces al día es un hábito con tres registros, no tres hábitos distintos.",
    formTitle: "Nuevo hábito",
    name: "Nombre",
    defaultName: "Beber agua",
    untitled: "Hábito sin nombre",
    icon: "Icono · 27 para elegir",
    color: "Color",
    colorNames: ["Cielo", "Esmeralda", "Violeta", "Ámbar", "Rosa", "Turquesa", "Índigo", "Pizarra"],
    randomColor: "Color aleatorio",
    anyColor: "Cualquier color",
    timesPerDay: "Veces por día",
    fewer: "Menos registros",
    more: "Más registros",
    showStreak: "Mostrar racha",
    slotNames: "Nombres de los registros",
    slotNameAria: "Nombre del registro {n}",
    oneSlot: "Un registro al día. Añade más para dividirlo en franjas con nombre.",
    previewTitle: "Vista previa en tu cuadrícula",
    today: "Hoy",
    done: "Hecho",
    statusDoneOne: "Hecho por hoy. Cuenta para la racha.",
    statusDoneMany: "Los {total} registros están hechos, así que hoy cuenta.",
    statusOpenOne: "Aún no está hecho. La racha espera hasta medianoche.",
    statusOpenMany: "{done} de {total} hechos. Hoy cuenta cuando estén los {total}.",
    points: [
      {
        title: "Hasta diez registros al día",
        body: "Cada uno ocupa su porción de la casilla y lleva su propio nombre. Si dejas uno en blanco, se rellena con un nombre predeterminado.",
      },
      {
        title: "Un día cuenta cuando está completo",
        body: "Dos de tres se ven como progreso, no como un día terminado. Las rachas y las estadísticas solo cuentan los días con todos los registros.",
      },
      {
        title: "Fáciles de distinguir",
        body: "Ocho colores predefinidos, un botón de color aleatorio o cualquier color del selector o en código hex. Añade una breve descripción si quieres.",
      },
    ],
  },

  streaks: {
    eyebrow: "Rachas",
    title: "Una racha que no entra en pánico a las 9 de la mañana.",
    lead: "Mientras hoy no esté hecho, tu racha actual cuenta hasta ayer, así que nunca cae a cero durante el desayuno. Tu mejor racha está justo al lado.",
    barTitle: "{name} · últimas cinco semanas",
    checkIn: "Marcar hoy",
    undo: "Deshacer hoy",
    current: "días de racha actual",
    best: "días de tu mejor racha",
    msgDone: "Hoy está hecho y contado.",
    msgOpen: "Hoy sigue abierto. La racha cuenta hasta ayer y espera hasta medianoche.",
    msgMissed: "Ayer se perdió, así que la racha vuelve a empezar hoy.",
    msgBest: "Esta es tu mejor racha hasta ahora.",
    legendCurrent: "Racha actual",
    legendBest: "Mejor racha",
    legendOther: "Otros registros",
    points: [
      {
        title: "Intenta romperla",
        body: "Haz clic en cualquier día del calendario. Si fallas ayer, la racha se reinicia; si rellenas un hueco, dos rachas se unen en una.",
      },
      {
        title: "Apaga el contador",
        body: "La insignia de racha es opcional en cada hábito. Desactiva Mostrar racha donde un número se sentiría como presión.",
      },
      {
        title: "Sin registro aparte de rachas",
        body: "Las rachas salen directamente de tus casillas, así que corregir un registro olvidado corrige también la racha, en todo el historial del hábito.",
      },
    ],
  },

  page: {
    eyebrow: "Página del hábito",
    title: "Cada hábito tiene su propia página.",
    lead: "Abre cualquier hábito desde la cuadrícula para ver si está hecho hoy, cómo van las últimas semanas, qué meses y días de la semana lo sostienen y qué registro sueles saltarte.",
    pickLabel: "Hábito",
    doneToday: "Completado hoy",
    notDoneToday: "Sin hacer hoy",
    slotsToday: "{done}/{total} registros hoy",
    thisMonth: "Este mes",
    allTime: "Desde el inicio",
    currentStreak: "Racha actual",
    bestStreak: "Mejor racha",
    days: "{n} días",
    rolling: "Cumplimiento móvil de 7 días",
    rollingTag: "Últimos 30 días",
    months: "Días completados por mes",
    monthsTag: "Últimos 6 meses",
    weekdays: "Patrón semanal",
    slots: "Desglose por registro",
    weakestSlot: "Registro más flojo: **{slot}**",
    oneSlot: "Un registro al día. Dale dos o más a un hábito para ver qué parte del día falla.",
    points: [
      {
        title: "Una línea móvil",
        body: "Una media móvil de siete días sobre los últimos 7 o 30 días, o las fechas que elijas, para que un mal día nunca parezca una tendencia.",
      },
      {
        title: "Seis meses de un vistazo",
        body: "Días completados en cada mes reciente, para que un declive lento se vea antes de que el hábito desaparezca sin hacer ruido.",
      },
      {
        title: "Días de la semana y registros",
        body: "Cumplimiento por día de la semana y, en hábitos con varios registros, por cada uno. Si el problema son las noches, se nota.",
      },
    ],
  },

  stats: {
    eyebrow: "Estadísticas",
    title: "Descubre qué día de la semana flojeas.",
    lead: "Elige un periodo y ImproTrack ordena tus hábitos, muestra en un gráfico cuánto de cada día completaste y te enseña tu ritmo semanal en todo lo que registras.",
    rangeLabel: "Periodo",
    ranges: { month: "Este mes", d7: "7 días", d30: "30 días", d90: "90 días", custom: "Personalizado" },
    from: "Desde",
    to: "Hasta",
    kpiHabits: "Hábitos incluidos",
    kpiRate: "Tasa media de acierto",
    kpiDays: "Días completados",
    kpiDaysValue: "{done} de {total}",
    kpiStreak: "Mejor racha activa",
    daily: "Cumplimiento diario",
    dailyMeta: "Máximo {peak}% · media {avg}% · mejor día {date}",
    chartLabel: "Cumplimiento diario, del {from} al {to}",
    leaderboard: "Clasificación",
    strongest: "El más fuerte del periodo: **{name}**, {rate}%",
    weekday: "Ritmo semanal",
    weakest: "Día más flojo: {day}, {rate}%",
    points: [
      {
        title: "Cinco periodos",
        body: "Este mes, los últimos 7, 30 o 90 días, o cualquier fecha de inicio y fin que elijas.",
      },
      {
        title: "Una clasificación, no un reproche",
        body: "Hábitos ordenados por tasa de cumplimiento, con el más fuerte del periodo destacado por su nombre.",
      },
      {
        title: "Tu ritmo semanal",
        body: "El cumplimiento medio de cada día de la semana en todos tus hábitos. Un día flojo deja de ser una sensación y se convierte en un número.",
      },
    ],
  },

  archive: {
    eyebrow: "Archivo",
    title: "Pausa un hábito. Conserva su historial.",
    lead: "¿Terminaste de entrenar para la carrera? Archiva el hábito. Sale de tu cuadrícula y de tus estadísticas, conserva cada registro y vuelve con un clic cuando lo necesites.",
    active: "Hábitos activos",
    activeCount: "{n} activos",
    archiveBtn: "Archivar",
    completedDays: "{n} días completados",
    archiveTitle: "Archivo",
    kept: "{n} días completados guardados",
    restore: "Restaurar",
    deleteAria: "Eliminar {name} para siempre",
    askTitle: "¿Eliminar {name} para siempre?",
    askBody: "Sus {n} días completados también se borran. No se puede deshacer.",
    cancel: "Cancelar",
    delete: "Eliminar",
    emptyActive: "Todo está archivado. Restaura un hábito para recuperarlo.",
    emptyArchive: "No hay nada archivado. Los hábitos en pausa esperan aquí con su historial.",
    toastArchived: "Se archivó «{name}»",
    toastUndo: "Deshacer",
    toastOpen: "Abrir archivo",
    toastRestored: "Restaurado con todo su historial",
    toastDeleted: "Eliminado para siempre",
    points: [
      {
        title: "Deshaz al momento",
        body: "¿Archivaste el que no era? El aviso trae un botón Deshacer y un acceso directo al archivo.",
      },
      {
        title: "Restaura con todo",
        body: "Un hábito restaurado vuelve a tu cuadrícula con su historial completo, rachas y estadísticas incluidas.",
      },
      {
        title: "Borra solo a propósito",
        body: "El borrado definitivo vive en el archivo y siempre pregunta antes. Los hábitos archivados nunca cuentan en tus totales activos.",
      },
    ],
  },

  everywhere: {
    eyebrow: "En todas partes",
    title: "La misma cuadrícula en el móvil, el portátil y la tableta.",
    lead: "ImproTrack funciona en el navegador y se instala como una app. Entra con Google y tus hábitos te siguen, en tu idioma y en modo claro u oscuro.",
    installTitle: "Instálalo como una app",
    platformLabel: "Plataforma",
    iphone: "iPhone",
    android: "Android y ordenador",
    iosSteps: [
      "Abre improtrack.com en Safari y toca **Compartir**.",
      "Elige **Añadir a pantalla de inicio**.",
      "Abre ImproTrack desde tu pantalla de inicio, a pantalla completa.",
    ],
    dialogTitle: "Instalar ImproTrack",
    dialogBody: "Se abre en su propia ventana, con una página sin conexión cuando no hay red.",
    dialogLater: "Ahora no",
    dialogInstall: "Instalar",
    installNote: "La tarjeta de instalación aparece sola en los navegadores compatibles. Si la cierras una vez, no vuelve a salir.",
    syncTitle: "Una cuenta, todos tus dispositivos",
    synced: "Sincronizado",
    saving: "Guardando…",
    laptop: "Portátil",
    phone: "Móvil",
    syncNote: "Marca una casilla en cualquiera de las dos pantallas. Los registros se guardan en tu cuenta y aparecen dondequiera que hayas iniciado sesión.",
    langTitle: "Habla 17 idiomas",
    langNote: "Elige un idioma y la app lo sigue, incluido el diseño de derecha a izquierda para el árabe.",
    themeTitle: "Claro, oscuro y sin conexión",
    light: "Claro",
    dark: "Oscuro",
    themeNote: "Elige claro u oscuro en Configuración. Una vez instalado, las pantallas que ya abriste cargan sin conexión; el inicio de sesión y el guardado de nuevos registros se reanudan cuando vuelves a estar en línea.",
  },

  more: {
    title: "Los detalles, bien hechos.",
    lead: "Lo que notas el día cuarenta, no el primero.",
    cards: [
      {
        title: "Te orientas rápido",
        items: [
          "Una barra lateral con todos tus hábitos activos",
          "Estadísticas directamente desde cualquier fila",
          "Una barra de pestañas con Panel, Estadísticas, Archivo y Configuración en el móvil",
        ],
      },
      {
        title: "Difícil perder algo",
        items: [
          "Deshacer justo después de archivar",
          "Restaurar recupera cada registro",
          "El borrado definitivo siempre pregunta antes",
        ],
      },
      {
        title: "Números fiables",
        items: [
          "Los días que aún no han llegado nunca cuentan en tu contra",
          "Un día cuenta solo cuando están todos los registros",
          "Hoy sigue abierto hasta medianoche",
        ],
      },
      {
        title: "Sincronización a la vista",
        items: [
          "Configuración muestra Sincronizado, Guardando o Requiere atención",
          "Guardados pendientes y el último error, si lo hay",
          "Cada cuenta solo lee sus propios datos",
        ],
      },
      {
        title: "Tu perfil",
        items: [
          "Nombre visible y foto",
          "Sube una foto, usa la de Google o quítala",
          "Datos de la cuenta y cierre de sesión en Configuración",
        ],
      },
      {
        title: "Pensado para todos",
        items: [
          "Etiquetas para lector de pantalla en cada casilla",
          "Diseño de derecha a izquierda para el árabe",
          "Temas claro y oscuro",
        ],
      },
    ],
    tags: [
      "Arrastrar para reordenar",
      "Nombres de registro propios",
      "Color aleatorio",
      "Color en hex",
      "Descripción del hábito",
      "Navegación por meses",
      "Vista semanal en el móvil",
      "Deshacer archivado",
      "Estado de sincronización",
      "Foto de perfil",
      "Aviso de instalación",
      "Página sin conexión",
      "17 idiomas",
      "De derecha a izquierda",
      "Claro y oscuro",
    ],
  },

  compare: {
    title: "Por qué una cuadrícula supera a una lista para los hábitos.",
    lead: "Las apps de tareas están hechas para cosas que terminas una vez. Los hábitos se repiten, y la repetición se lee mejor como un patrón.",
    columns: ["ImproTrack", "Lista de tareas", "Hoja de cálculo", "Contador de rachas"],
    yes: "Sí",
    no: "No",
    rows: [
      { label: "Marcar con un toque", cells: [true, true, false, true] },
      { label: "Ver todo el mes de un vistazo", cells: [true, false, true, false] },
      { label: "Varios registros al día para un hábito", cells: [true, false, "A mano", false] },
      { label: "Estadísticas sin escribir fórmulas", cells: [true, false, false, "Solo la racha"] },
      { label: "Pausar un hábito y conservar su historial", cells: [true, false, "A mano", false] },
    ],
    note: "Comportamiento típico de cada tipo de herramienta, no de un producto concreto.",
  },

  video: {
    eyebrow: "Míralo en acción",
    title: "Mira el recorrido.",
    lead: "Crea un hábito, marca desde la cuadrícula y consulta las estadísticas, en un vídeo corto.",
    videoTitle: "Recorrido por ImproTrack",
    play: "Reproducir el recorrido por ImproTrack",
  },

  faq: {
    title: "Preguntas y respuestas.",
    lead: "¿Aún con dudas? Abre el panel; solo hace falta iniciar sesión con Google.",
    items: [
      {
        q: "¿ImproTrack es gratis?",
        a: "Sí. Inicia sesión con Google y empieza a registrar. No hay plan de pago ni prueba que caduque.",
      },
      {
        q: "¿Por qué inicio sesión con Google?",
        a: "Tus hábitos se guardan en tu cuenta, así que aparecen en cada dispositivo donde inicies sesión. Cada cuenta solo puede leer sus propios datos.",
      },
      {
        q: "¿Puedo registrar algo más de una vez al día?",
        a: "Sí. Elige de 1 a 10 registros al día y ponle nombre a cada uno. El día cuenta como hecho cuando están todos marcados.",
      },
      {
        q: "¿Cuenta un día a medias?",
        a: "Todavía no. Con tres registros y dos hechos, la casilla muestra tu progreso y el día cuenta cuando llega el tercero. Tu racha espera hasta medianoche.",
      },
      {
        q: "¿Qué pasa cuando archivo un hábito?",
        a: "Sale de tu cuadrícula y de tus estadísticas, pero conserva cada registro. Restáuralo cuando quieras o elimínalo para siempre desde el archivo.",
      },
      {
        q: "¿Funciona sin conexión?",
        a: "Instalado, abre sin conexión las pantallas que ya visitaste. Para iniciar sesión y guardar nuevos registros necesitas estar en línea.",
      },
      {
        q: "¿Puedo instalarlo en el móvil?",
        a: "Sí. En iPhone, toca Compartir y luego Añadir a pantalla de inicio. En Android y en Chrome o Edge de escritorio, usa el botón Instalar.",
      },
      {
        q: "¿En qué idiomas está?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 y 한국어.",
      },
    ],
  },

  cta: {
    title: "Elige un hábito. Márcalo esta noche.",
    lead: "Gratis, sincronizado entre tus dispositivos y listo ahora mismo en tu navegador.",
    button: "Empieza gratis con Google",
  },
};
