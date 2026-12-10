import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 passos", desc: "Caminhar, não rolar a tela." },
      vitamins: { name: "Tomar vitaminas", desc: "Três pequenas doses ao longo do dia." },
      read: { name: "Ler 20 páginas", desc: "Qualquer livro, no papel." },
      gym: { name: "Academia", desc: "Qualquer treino vale." },
      phone: { name: "Sem celular depois das 23h", desc: "O carregador fica no corredor." },
      ride: { name: "Pedalar", desc: "Voltas no fim de semana." },
    },
    slots: ["Manhã", "Meio-dia", "Tarde", "Noite", "Madrugada", "Fim da madrugada"],
    slotFallback: "Marcação {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "hoje",
    noActive: "Nenhum hábito ativo. Restaure um a partir do arquivo abaixo.",
    tabs: ["Painel", "Estatísticas", "Arquivo", "Configurações"],
  },

  hero: {
    title: "Marque o dia. Veja seu mês se preencher.",
    lead: "ImproTrack é um rastreador de hábitos gratuito construído em torno de uma única grade: seus hábitos na lateral, os dias no topo. Marque com um toque, divida um hábito em manhã e noite e deixe as sequências e as estatísticas mostrarem o que está realmente pegando.",
    ctaPrimary: "Comece grátis com o Google",
    ctaSecondary: "Veja como funciona",
    facts: [
      "Grátis",
      "Login com Google, sincronizado entre dispositivos",
      "Instala no celular e no computador",
      "17 idiomas",
    ],
    gridLabel: "Grade de hábitos de demonstração",
    today: "Hoje",
    todayValue: "{done} de {total}",
    rate: "Taxa de acerto em 14 dias",
    colRate: "Taxa",
    hint: "Toque em qualquer quadrado. As sequências, a página do hábito e os gráficos mais abaixo leem as mesmas marcações.",
  },

  marquee: [
    { k: "Sequência", b: "13 dias", s: "Hoje fica aberto até a meia-noite" },
    { k: "Tomar vitaminas", b: "2 de 3 hoje", s: "Manhã, meio-dia, tarde" },
    { k: "Ritmo semanal", b: "Fins de semana caem", s: "Visto em 90 dias" },
    { k: "Arquivo", b: "Restaurado", s: "Com todas as marcações" },
    { k: "Instalar", b: "Na sua tela inicial", s: "iPhone, Android, computador" },
    { k: "Ranking", b: "Ler 20 páginas", s: "O mais forte do mês" },
    { k: "Idiomas", b: "17", s: "Do English ao 한국어" },
    { k: "Sincronização", b: "Sincronizado", s: "Celular e notebook batem" },
  ],

  overview: {
    title: "Marque rápido. Leia o padrão depois.",
    lead: "Tudo no ImproTrack serve a dois momentos: os dois segundos que você leva para marcar o dia e o minuto que passa depois entendendo o que está pegando e o que está escapando.",
    cards: [
      {
        title: "A grade",
        body: "Todos os hábitos e todos os dias do mês em uma tela. Toque em um quadrado para marcar.",
        stats: [
          { v: "31", l: "dias à vista" },
          { v: "1 toque", l: "por marcação" },
        ],
      },
      {
        title: "Várias vezes ao dia",
        body: "Divida um hábito em até dez marcações com nome. O dia conta quando todas estão feitas.",
        stats: [
          { v: "1–10", l: "marcações" },
          { v: "Com nome", l: "cada uma" },
        ],
      },
      {
        title: "Sequências justas",
        body: "Hoje fica aberto até a meia-noite, então uma manhã lenta nunca quebra a sequência.",
        stats: [
          { v: "Atual", l: "sequência" },
          { v: "Melhor", l: "sequência" },
        ],
      },
      {
        title: "Uma página por hábito",
        body: "O status de hoje, uma linha móvel de sete dias, seis meses de dias concluídos, seu padrão semanal e cada marcação.",
        stats: [
          { v: "6", l: "meses num relance" },
          { v: "7 dias", l: "linha móvel" },
        ],
      },
      {
        title: "Estatísticas por período",
        body: "Este mês, 7, 30 ou 90 dias, ou qualquer data, com ranking e seu ritmo semanal.",
        stats: [
          { v: "5", l: "períodos" },
          { v: "7", l: "dias da semana comparados" },
        ],
      },
      {
        title: "Arquive, não apague",
        body: "Pause um hábito quando a vida mudar. O histórico espera, e Restaurar o traz de volta.",
        stats: [
          { v: "Desfazer", l: "na hora" },
          { v: "0", l: "marcações perdidas" },
        ],
      },
      {
        title: "Do seu jeito",
        body: "27 ícones, 8 cores prontas ou qualquer cor, e seus próprios nomes para cada marcação.",
        stats: [
          { v: "27", l: "ícones" },
          { v: "8 + qualquer", l: "cor" },
        ],
      },
      {
        title: "Em qualquer tela",
        body: "Instale no celular ou no computador, entre com o Google e tudo fica sincronizado.",
        stats: [
          { v: "17", l: "idiomas" },
          { v: "Claro", l: "e escuro" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "A grade",
    title: "Seu mês inteiro em uma tela.",
    lead: "Os hábitos descem pela lateral, os dias correm pelo topo. Cada quadrado é uma marcação, então uma boa semana parece uma linha contínua e uma falha é um buraco que dá para ver do outro lado da sala.",
    viewLabel: "Visualização",
    viewMonth: "Mês · computador",
    viewWeek: "Semana · celular",
    prevMonth: "Mês anterior",
    nextMonth: "Próximo mês",
    latest: "Mais recente",
    prevWeek: "Semana anterior",
    nextWeek: "Próxima semana",
    kpiHabits: "Hábitos",
    kpiRate: "Taxa de acerto",
    kpiTotal: "Total",
    colMonth: "Mês",
    reorder: "Reordenar {name}",
    phoneTitle: "No celular, vira uma semana.",
    phonePoints: [
      { b: "Sete dias por vez.", t: "Volte semana a semana; hoje aparece destacado no cabeçalho." },
      { b: "Quadrados do tamanho do polegar.", t: "Cada hábito tem sua própria fileira de sete quadrados." },
      { b: "Uma barra de abas embaixo.", t: "Painel, Estatísticas, Arquivo e Configurações a um toque." },
    ],
    points: [
      {
        title: "Um toque por quadrado",
        body: "Sem formulários, sem diálogos. Toque para marcar e toque de novo para desfazer. Dias que ainda não chegaram ficam bloqueados.",
      },
      {
        title: "Arraste as linhas para sua ordem",
        body: "Pegue a alça e leve o que importa para o topo. A ordem fica salva na sua conta, então todo dispositivo mostra a mesma lista.",
      },
      {
        title: "Qualquer mês, para trás e para frente",
        body: "Volte aos meses anteriores para ver como um hábito estava na primavera e retorne com Mais recente.",
      },
    ],
  },

  builder: {
    eyebrow: "Crie um hábito",
    title: "Configure um hábito do jeito que você realmente faz.",
    lead: "Dê um nome, um ícone e uma cor e decida quantas vezes por dia ele acontece. Vitaminas três vezes ao dia é um hábito com três marcações, não três hábitos separados.",
    formTitle: "Novo hábito",
    name: "Nome",
    defaultName: "Beber água",
    untitled: "Hábito sem nome",
    icon: "Ícone · 27 para escolher",
    color: "Cor",
    colorNames: ["Céu", "Esmeralda", "Violeta", "Âmbar", "Rosa", "Verde-azulado", "Índigo", "Ardósia"],
    randomColor: "Cor aleatória",
    anyColor: "Qualquer cor",
    timesPerDay: "Vezes por dia",
    fewer: "Menos marcações",
    more: "Mais marcações",
    showStreak: "Mostrar sequência",
    slotNames: "Nomes das marcações",
    slotNameAria: "Nome da marcação {n}",
    oneSlot: "Uma marcação por dia. Adicione mais para dividir o dia em horários com nome.",
    previewTitle: "Prévia na sua grade",
    today: "Hoje",
    done: "Feito",
    statusDoneOne: "Feito por hoje. Conta para a sequência.",
    statusDoneMany: "As {total} marcações estão feitas, então hoje conta.",
    statusOpenOne: "Ainda não feito. A sequência espera até a meia-noite.",
    statusOpenMany: "{done} de {total} feitas. Hoje conta quando todas as {total} estiverem feitas.",
    points: [
      {
        title: "Até dez marcações por dia",
        body: "Cada uma ganha sua fatia do quadrado e seu próprio nome. Deixe um nome em branco e um padrão é preenchido.",
      },
      {
        title: "O dia conta quando está completo",
        body: "Duas de três aparecem como progresso, não como dia concluído. Sequências e estatísticas só contam os dias com todas as marcações feitas.",
      },
      {
        title: "Fácil de distinguir",
        body: "Oito cores prontas, um botão de cor aleatória ou qualquer cor do seletor ou por código hex. Adicione uma descrição curta, se quiser.",
      },
    ],
  },

  streaks: {
    eyebrow: "Sequências",
    title: "Uma sequência que não entra em pânico às 9 da manhã.",
    lead: "Enquanto hoje não estiver feito, sua sequência atual conta até ontem, então ela nunca cai para zero no café da manhã. Sua melhor sequência fica logo ao lado.",
    barTitle: "{name} · últimas cinco semanas",
    checkIn: "Marcar hoje",
    undo: "Desfazer hoje",
    current: "dias na sequência atual",
    best: "dias na sua melhor sequência",
    msgDone: "Hoje está feito e contado.",
    msgOpen: "Hoje ainda está aberto. A sequência conta até ontem e espera até a meia-noite.",
    msgMissed: "Ontem ficou sem marcação, então a sequência recomeça hoje.",
    msgBest: "Esta é sua melhor sequência até agora.",
    legendCurrent: "Sequência atual",
    legendBest: "Melhor sequência",
    legendOther: "Outras marcações",
    points: [
      {
        title: "Tente quebrá-la",
        body: "Clique em qualquer dia do calendário acima. Perca ontem e a sequência recomeça; preencha um buraco e duas sequências viram uma.",
      },
      {
        title: "Desligue o contador",
        body: "O selo de sequência é opcional em cada hábito. Desative Mostrar sequência onde um número pareceria pressão.",
      },
      {
        title: "Sem registro separado de sequências",
        body: "As sequências vêm direto dos seus quadrados, então corrigir uma marcação esquecida corrige a sequência também, em todo o histórico do hábito.",
      },
    ],
  },

  page: {
    eyebrow: "Página do hábito",
    title: "Cada hábito ganha uma página própria.",
    lead: "Abra qualquer hábito pela grade para ver se ele está feito hoje, como andam as últimas semanas, quais meses e dias da semana o sustentam e qual marcação você costuma pular.",
    pickLabel: "Hábito",
    doneToday: "Concluído hoje",
    notDoneToday: "Não feito hoje",
    slotsToday: "{done}/{total} marcações hoje",
    thisMonth: "Este mês",
    allTime: "Desde o início",
    currentStreak: "Sequência atual",
    bestStreak: "Melhor sequência",
    days: "{n} dias",
    rolling: "Conclusão móvel de 7 dias",
    rollingTag: "Últimos 30 dias",
    months: "Dias concluídos por mês",
    monthsTag: "Últimos 6 meses",
    weekdays: "Padrão semanal",
    slots: "Divisão por marcação",
    weakestSlot: "Marcação mais fraca: **{slot}**",
    oneSlot: "Uma marcação por dia. Dê duas ou mais a um hábito para ver qual parte do dia escorrega.",
    points: [
      {
        title: "Uma linha móvel",
        body: "Uma média móvel de sete dias nos últimos 7 ou 30 dias, ou nas datas que você escolher, para que um dia ruim nunca pareça tendência.",
      },
      {
        title: "Seis meses num relance",
        body: "Dias concluídos em cada mês recente, para que uma queda lenta apareça antes de o hábito sumir em silêncio.",
      },
      {
        title: "Dias da semana e marcações",
        body: "Conclusão por dia da semana e, para hábitos com várias marcações, por marcação. Se o problema são as noites, aparece.",
      },
    ],
  },

  stats: {
    eyebrow: "Estatísticas",
    title: "Descubra em que dia da semana você vacila.",
    lead: "Escolha um período e o ImproTrack classifica seus hábitos, mostra num gráfico quanto de cada dia você cumpriu e revela seu ritmo semanal em tudo o que você acompanha.",
    rangeLabel: "Período",
    ranges: { month: "Este mês", d7: "7 dias", d30: "30 dias", d90: "90 dias", custom: "Personalizado" },
    from: "De",
    to: "Até",
    kpiHabits: "Hábitos no escopo",
    kpiRate: "Taxa média de acerto",
    kpiDays: "Dias concluídos",
    kpiDaysValue: "{done} de {total}",
    kpiStreak: "Melhor sequência ativa",
    daily: "Conclusão diária",
    dailyMeta: "Pico {peak}% · média {avg}% · melhor dia {date}",
    chartLabel: "Conclusão diária, de {from} a {to}",
    leaderboard: "Ranking",
    strongest: "Mais forte no período: **{name}**, {rate}%",
    weekday: "Ritmo semanal",
    weakest: "Dia mais fraco: {day}, {rate}%",
    points: [
      {
        title: "Cinco períodos",
        body: "Este mês, os últimos 7, 30 ou 90 dias, ou qualquer data de início e fim que você escolher.",
      },
      {
        title: "Um ranking, não uma cobrança",
        body: "Hábitos ordenados por taxa de conclusão, com o mais forte do período destacado pelo nome.",
      },
      {
        title: "Seu ritmo semanal",
        body: "A conclusão média de cada dia da semana em todos os seus hábitos. Um dia fraco deixa de ser impressão e vira número.",
      },
    ],
  },

  archive: {
    eyebrow: "Arquivo",
    title: "Pause um hábito. Mantenha o histórico.",
    lead: "Terminou o treino para a corrida? Arquive o hábito. Ele sai da grade e das estatísticas, mantém cada marcação e volta com um clique quando você precisar de novo.",
    active: "Hábitos ativos",
    activeCount: "{n} ativos",
    archiveBtn: "Arquivar",
    completedDays: "{n} dias concluídos",
    archiveTitle: "Arquivo",
    kept: "{n} dias concluídos guardados",
    restore: "Restaurar",
    deleteAria: "Excluir {name} permanentemente",
    askTitle: "Excluir {name} para sempre?",
    askBody: "Os {n} dias concluídos vão junto. Isso não pode ser desfeito.",
    cancel: "Cancelar",
    delete: "Excluir",
    emptyActive: "Tudo está arquivado. Restaure um hábito para trazê-lo de volta.",
    emptyArchive: "Nada arquivado. Hábitos pausados esperam aqui com o histórico.",
    toastArchived: "“{name}” arquivado",
    toastUndo: "Desfazer",
    toastOpen: "Abrir arquivo",
    toastRestored: "Restaurado com todo o histórico",
    toastDeleted: "Excluído permanentemente",
    points: [
      {
        title: "Desfaça na hora",
        body: "Arquivou o hábito errado? O aviso traz um botão Desfazer e um atalho para o arquivo.",
      },
      {
        title: "Restaure com tudo",
        body: "Um hábito restaurado volta para a grade com o registro completo, sequências e estatísticas incluídas.",
      },
      {
        title: "Exclua só de propósito",
        body: "A exclusão permanente fica no arquivo e sempre pergunta antes. Hábitos arquivados nunca contam nos totais ativos.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Em todo lugar",
    title: "A mesma grade no celular, no notebook e no tablet.",
    lead: "O ImproTrack roda no navegador e se instala como um app. Entre com o Google e seus hábitos vão com você, no seu idioma e no modo claro ou escuro.",
    installTitle: "Instale como um app",
    platformLabel: "Plataforma",
    iphone: "iPhone",
    android: "Android e computador",
    iosSteps: [
      "Abra improtrack.com no Safari e toque em **Compartilhar**.",
      "Escolha **Adicionar à Tela de Início**.",
      "Abra o ImproTrack pela tela inicial, em tela cheia.",
    ],
    dialogTitle: "Instalar o ImproTrack",
    dialogBody: "Abre em uma janela própria, com uma página offline quando não há conexão.",
    dialogLater: "Agora não",
    dialogInstall: "Instalar",
    installNote: "O cartão de instalação aparece sozinho nos navegadores compatíveis. Dispense uma vez e ele não volta.",
    syncTitle: "Uma conta, todos os dispositivos",
    synced: "Sincronizado",
    saving: "Salvando…",
    laptop: "Notebook",
    phone: "Celular",
    syncNote: "Marque um quadrado em qualquer uma das telas. As marcações são salvas na sua conta e aparecem onde você estiver conectado.",
    langTitle: "Fala 17 idiomas",
    langNote: "Escolha um idioma e o app acompanha, incluindo o layout da direita para a esquerda para o árabe.",
    themeTitle: "Claro, escuro e offline",
    light: "Claro",
    dark: "Escuro",
    themeNote: "Escolha claro ou escuro em Configurações. Depois de instalado, as telas que você já abriu carregam sem conexão; o login e o salvamento de novas marcações voltam quando você estiver online.",
  },

  more: {
    title: "Os detalhes, bem feitos.",
    lead: "As coisas que você nota no dia quarenta, não no primeiro.",
    cards: [
      {
        title: "Navegação rápida",
        items: [
          "Uma barra lateral com todos os hábitos ativos",
          "Estatísticas direto de qualquer linha",
          "Uma barra de abas com Painel, Estatísticas, Arquivo e Configurações no celular",
        ],
      },
      {
        title: "Difícil perder algo",
        items: [
          "Desfazer logo depois de arquivar",
          "Restaurar traz de volta cada marcação",
          "A exclusão permanente sempre pergunta antes",
        ],
      },
      {
        title: "Números confiáveis",
        items: [
          "Dias que ainda não chegaram nunca contam contra você",
          "Um dia só conta quando todas as marcações estão feitas",
          "Hoje fica aberto até a meia-noite",
        ],
      },
      {
        title: "Sincronização à vista",
        items: [
          "Configurações mostra Sincronizado, Salvando ou Precisa de atenção",
          "Salvamentos pendentes e o último erro, se houver",
          "Cada conta lê apenas os próprios dados",
        ],
      },
      {
        title: "Seu perfil",
        items: [
          "Nome de exibição e foto",
          "Envie uma foto, use a do Google ou remova",
          "Dados da conta e saída em Configurações",
        ],
      },
      {
        title: "Feito para todos",
        items: [
          "Rótulos para leitor de tela em cada quadrado",
          "Layout da direita para a esquerda para o árabe",
          "Temas claro e escuro",
        ],
      },
    ],
    tags: [
      "Arrastar para reordenar",
      "Nomes de marcação próprios",
      "Cor aleatória",
      "Cor em hex",
      "Descrição do hábito",
      "Navegação por meses",
      "Visão semanal no celular",
      "Desfazer arquivamento",
      "Status de sincronização",
      "Foto de perfil",
      "Convite para instalar",
      "Página offline",
      "17 idiomas",
      "Direita para a esquerda",
      "Claro e escuro",
    ],
  },

  compare: {
    title: "Por que uma grade é melhor que uma lista para hábitos.",
    lead: "Apps de tarefas são feitos para coisas que você termina uma vez. Hábitos se repetem, e repetição é mais fácil de ler como padrão.",
    columns: ["ImproTrack", "Lista de tarefas", "Planilha", "Contador de sequência"],
    yes: "Sim",
    no: "Não",
    rows: [
      { label: "Marcar com um toque", cells: [true, true, false, true] },
      { label: "Ver o mês inteiro num relance", cells: [true, false, true, false] },
      { label: "Várias marcações por dia em um hábito", cells: [true, false, "À mão", false] },
      { label: "Estatísticas sem escrever fórmulas", cells: [true, false, false, "Só a sequência"] },
      { label: "Pausar um hábito e manter o histórico", cells: [true, false, "À mão", false] },
    ],
    note: "Comportamento típico de cada tipo de ferramenta, não de um produto específico.",
  },

  video: {
    eyebrow: "Veja em ação",
    title: "Assista ao tour.",
    lead: "Crie um hábito, marque pela grade e leia as estatísticas, em um vídeo curto.",
    videoTitle: "Tour do ImproTrack",
    play: "Assistir ao tour do ImproTrack",
  },

  faq: {
    title: "Perguntas respondidas.",
    lead: "Ainda em dúvida? Abra o painel; basta entrar com o Google.",
    items: [
      {
        q: "O ImproTrack é grátis?",
        a: "Sim. Entre com o Google e comece a acompanhar. Não há plano pago nem período de teste para acabar.",
      },
      {
        q: "Por que eu entro com o Google?",
        a: "Seus hábitos ficam salvos na sua conta, então aparecem em todo dispositivo em que você entrar. Cada conta só pode ler os próprios dados.",
      },
      {
        q: "Posso marcar algo mais de uma vez por dia?",
        a: "Sim. Defina de 1 a 10 marcações por dia e dê um nome a cada uma. O dia conta como feito quando todas estão marcadas.",
      },
      {
        q: "Um dia pela metade conta?",
        a: "Ainda não. Com três marcações e duas feitas, o quadrado mostra seu progresso e o dia conta quando a terceira entra. Sua sequência espera até a meia-noite.",
      },
      {
        q: "O que acontece quando arquivo um hábito?",
        a: "Ele sai da grade e das estatísticas, mas mantém cada marcação. Restaure quando quiser ou exclua para sempre pelo arquivo.",
      },
      {
        q: "Funciona offline?",
        a: "Instalado, ele abre sem conexão as telas que você já visitou. Para entrar e salvar novas marcações, é preciso estar online.",
      },
      {
        q: "Posso instalar no celular?",
        a: "Sim. No iPhone, toque em Compartilhar e depois em Adicionar à Tela de Início. No Android e no Chrome ou Edge do computador, use o botão Instalar.",
      },
      {
        q: "Em quais idiomas ele está?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 e 한국어.",
      },
    ],
  },

  cta: {
    title: "Escolha um hábito. Marque hoje à noite.",
    lead: "Grátis, sincronizado entre seus dispositivos e pronto no seu navegador agora mesmo.",
    button: "Comece grátis com o Google",
  },
};
