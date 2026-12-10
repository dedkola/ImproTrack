import type { LandingCopy } from "@/lib/landing-copy";

export const copy: LandingCopy = {
  demo: {
    habits: {
      steps: { name: "10.000 adım", desc: "Kaydırmak değil, yürümek." },
      vitamins: { name: "Vitamin al", desc: "Gün boyunca üç küçük doz." },
      read: { name: "20 sayfa oku", desc: "Herhangi bir kitap, kâğıtta." },
      gym: { name: "Spor salonu", desc: "Her antrenman sayılır." },
      phone: { name: "23.00’ten sonra telefon yok", desc: "Şarj aleti koridorda kalır." },
      ride: { name: "Bisiklet turu", desc: "Hafta sonu turları." },
    },
    slots: ["Sabah", "Öğle", "Öğleden sonra", "Akşam", "Gece", "Gece geç"],
    slotFallback: "İşaret {n}",
    cellAria: "{name}, {date}",
    cellSlotAria: "{name}, {slot}, {date}",
    todaySuffix: "bugün",
    noActive: "Aktif alışkanlık yok. Aşağıdaki arşivden birini geri yükle.",
    tabs: ["Pano", "İstatistikler", "Arşiv", "Ayarlar"],
  },

  hero: {
    title: "Güne dokun. Ayının dolduğunu izle.",
    lead: "ImproTrack, tek bir ızgara üzerine kurulu ücretsiz bir alışkanlık takipçisi: alışkanlıkların yanda, günler üstte. Tek dokunuşla işaretle, bir alışkanlığı sabah ve akşam diye böl; seriler ve istatistikler neyin gerçekten oturduğunu göstersin.",
    ctaPrimary: "Google ile ücretsiz başla",
    ctaSecondary: "Nasıl çalıştığını gör",
    facts: [
      "Ücretsiz",
      "Google ile giriş, cihazlar arasında senkron",
      "Telefona ve bilgisayara kurulur",
      "17 dil",
    ],
    gridLabel: "Örnek alışkanlık ızgarası",
    today: "Bugün",
    todayValue: "{done} / {total}",
    rate: "14 günlük tamamlama",
    colRate: "Oran",
    hint: "Herhangi bir kareye dokun. Seriler, alışkanlık sayfası ve aşağıdaki grafikler aynı işaretleri okur.",
  },

  marquee: [
    { k: "Seri", b: "13 gün", s: "Bugün gece yarısına kadar açık" },
    { k: "Vitamin al", b: "Bugün 2 / 3", s: "Sabah, öğle, öğleden sonra" },
    { k: "Haftalık ritim", b: "Hafta sonları düşüyor", s: "90 günde görülüyor" },
    { k: "Arşiv", b: "Geri yüklendi", s: "Tüm işaretleriyle" },
    { k: "Kurulum", b: "Ana ekranında", s: "iPhone, Android, bilgisayar" },
    { k: "Sıralama", b: "20 sayfa oku", s: "Bu ayın en güçlüsü" },
    { k: "Diller", b: "17", s: "English’ten 한국어’ya" },
    { k: "Senkron", b: "Senkronize edildi", s: "Telefon ve dizüstü aynı" },
  ],

  overview: {
    title: "Hızlı işaretle. Deseni sonra oku.",
    lead: "ImproTrack’teki her şey iki ana hizmet eder: bugünü işaretlediğin iki saniye ve sonra neyin tuttuğunu, neyin kaydığını anlamaya ayırdığın bir dakika.",
    cards: [
      {
        title: "Izgara",
        body: "Her alışkanlık ve ayın her günü tek ekranda. İşaretlemek için bir kareye dokun.",
        stats: [
          { v: "31", l: "gün görünür" },
          { v: "1 dokunuş", l: "işaret başına" },
        ],
      },
      {
        title: "Günde birkaç kez",
        body: "Bir alışkanlığı en fazla on adlandırılmış işarete böl. Hepsi tamamlanınca gün sayılır.",
        stats: [
          { v: "1–10", l: "işaret" },
          { v: "Adlı", l: "her biri" },
        ],
      },
      {
        title: "Adil seriler",
        body: "Bugün gece yarısına kadar açık kalır; ağır geçen bir sabah seriyi asla bozmaz.",
        stats: [
          { v: "Mevcut", l: "seri" },
          { v: "En iyi", l: "seri" },
        ],
      },
      {
        title: "Her alışkanlığa bir sayfa",
        body: "Bugünün durumu, yedi günlük kayan çizgi, altı ayın tamamlanan günleri, haftalık desenin ve her işaret.",
        stats: [
          { v: "6", l: "ay tek bakışta" },
          { v: "7 gün", l: "kayan çizgi" },
        ],
      },
      {
        title: "Aralıklı istatistikler",
        body: "Bu ay, 7, 30 ya da 90 gün veya istediğin tarihler; sıralama ve haftalık ritimle birlikte.",
        stats: [
          { v: "5", l: "aralık" },
          { v: "7", l: "gün karşılaştırılır" },
        ],
      },
      {
        title: "Silme, arşivle",
        body: "Hayat değişince bir alışkanlığı duraklat. Geçmişi bekler, Geri yükle onu geri getirir.",
        stats: [
          { v: "Geri al", l: "hemen" },
          { v: "0", l: "kayıp işaret" },
        ],
      },
      {
        title: "Sana göre",
        body: "27 simge, 8 hazır renk ya da istediğin herhangi bir renk ve her işaret için kendi adların.",
        stats: [
          { v: "27", l: "simge" },
          { v: "8 + serbest", l: "renk" },
        ],
      },
      {
        title: "Her ekranda",
        body: "Telefona ya da bilgisayara kur, Google ile giriş yap; her şey senkron kalsın.",
        stats: [
          { v: "17", l: "dil" },
          { v: "Açık", l: "ve koyu" },
        ],
      },
    ],
  },

  grid: {
    eyebrow: "Izgara",
    title: "Bütün ayın tek ekranda.",
    lead: "Alışkanlıklar yanda alt alta, günler üstte yan yana. Her kare bir işaret; iyi bir hafta kesintisiz bir çizgi gibi görünür, kaçırılan gün ise odanın öbür ucundan fark edilen bir boşluktur.",
    viewLabel: "Görünüm",
    viewMonth: "Ay · bilgisayar",
    viewWeek: "Hafta · telefon",
    prevMonth: "Önceki ay",
    nextMonth: "Sonraki ay",
    latest: "En son",
    prevWeek: "Önceki hafta",
    nextWeek: "Sonraki hafta",
    kpiHabits: "Alışkanlıklar",
    kpiRate: "Tamamlama oranı",
    kpiTotal: "Toplam",
    colMonth: "Ay",
    reorder: "Sırasını değiştir: {name}",
    phoneTitle: "Telefonda bir haftaya dönüşür.",
    phonePoints: [
      { b: "Bir seferde yedi gün.", t: "Hafta hafta geri git; bugün başlıkta vurgulanır." },
      { b: "Başparmak boyu kareler.", t: "Her alışkanlığın yedi karelik kendi satırı var." },
      { b: "Altta sekme çubuğu.", t: "Pano, İstatistikler, Arşiv ve Ayarlar bir dokunuş uzakta." },
    ],
    points: [
      {
        title: "Kare başına bir dokunuş",
        body: "Form yok, pencere yok. İşaretlemek için dokun, geri almak için tekrar dokun. Henüz gelmemiş günler kilitli kalır.",
      },
      {
        title: "Satırları kendi sırana sürükle",
        body: "Tutamacı tut ve en önemliyi en üste taşı. Sıra hesabına kaydedilir, böylece her cihaz aynı listeyi gösterir.",
      },
      {
        title: "Herhangi bir ay, ileri geri",
        body: "Bir alışkanlığın baharda nasıl gittiğini görmek için önceki aylara git, sonra En son ile geri dön.",
      },
    ],
  },

  builder: {
    eyebrow: "Alışkanlık oluştur",
    title: "Alışkanlığı gerçekten yaptığın gibi kur.",
    lead: "Bir ad, simge ve renk ver, ardından günde kaç kez olduğunu seç. Günde üç kez vitamin almak üç işaretli tek bir alışkanlıktır, üç ayrı alışkanlık değil.",
    formTitle: "Yeni alışkanlık",
    name: "Ad",
    defaultName: "Su iç",
    untitled: "Adsız alışkanlık",
    icon: "Simge · 27 seçenek",
    color: "Renk",
    colorNames: ["Gök", "Zümrüt", "Mor", "Kehribar", "Gül", "Deniz mavisi", "Çivit", "Arduvaz"],
    randomColor: "Rastgele renk",
    anyColor: "Herhangi bir renk",
    timesPerDay: "Günde kaç kez",
    fewer: "Daha az işaret",
    more: "Daha fazla işaret",
    showStreak: "Seriyi göster",
    slotNames: "İşaret adları",
    slotNameAria: "{n}. işaretin adı",
    oneSlot: "Günde bir işaret. Günü adlandırılmış dilimlere bölmek için daha fazla ekle.",
    previewTitle: "Izgarandaki önizleme",
    today: "Bugün",
    done: "Tamam",
    statusDoneOne: "Bugünlük tamam. Seriye sayılır.",
    statusDoneMany: "{total} işaretin hepsi tamam, bugün sayılır.",
    statusOpenOne: "Henüz yapılmadı. Seri gece yarısına kadar bekler.",
    statusOpenMany: "{total} işaretten {done} tamam. Hepsi tamamlanınca bugün sayılır.",
    points: [
      {
        title: "Günde en fazla on işaret",
        body: "Her biri karenin kendi dilimini ve kendi adını alır. Bir adı boş bırakırsan varsayılan bir ad gelir.",
      },
      {
        title: "Gün tamamlanınca sayılır",
        body: "Üçte iki, bitmiş gün değil ilerleme olarak görünür. Seriler ve istatistikler yalnızca her işaretin tamamlandığı günleri sayar.",
      },
      {
        title: "Ayırt etmesi kolay",
        body: "Sekiz hazır renk, rastgele renk düğmesi ya da renk seçiciden veya hex koduyla herhangi bir renk. İstersen kısa bir açıklama ekle.",
      },
    ],
  },

  streaks: {
    eyebrow: "Seriler",
    title: "Sabah 9’da paniğe kapılmayan bir seri.",
    lead: "Bugün tamamlanana kadar mevcut serin dünü dahil sayar; kahvaltıda asla sıfıra düşmez. En iyi serin hemen yanında.",
    barTitle: "{name} · son beş hafta",
    checkIn: "Bugünü işaretle",
    undo: "Bugünü geri al",
    current: "günlük mevcut seri",
    best: "günlük en iyi seri",
    msgDone: "Bugün tamam ve sayıldı.",
    msgOpen: "Bugün hâlâ açık. Seri dünü dahil sayar ve gece yarısına kadar bekler.",
    msgMissed: "Dün kaçırıldı, bu yüzden seri bugünden yeniden başlıyor.",
    msgBest: "Bu şimdiye kadarki en iyi serin.",
    legendCurrent: "Mevcut seri",
    legendBest: "En iyi seri",
    legendOther: "Diğer işaretler",
    points: [
      {
        title: "Bozmayı dene",
        body: "Yukarıdaki takvimde herhangi bir güne tıkla. Dünü kaçır, seri yeniden başlar; bir boşluğu doldur, iki seri birleşir.",
      },
      {
        title: "Sayacı kapat",
        body: "Seri rozeti her alışkanlık için isteğe bağlıdır. Bir sayının baskı gibi hissettireceği yerde Seriyi göster’i kapat.",
      },
      {
        title: "Ayrı bir seri kaydı yok",
        body: "Seriler doğrudan karelerinden gelir; unutulan bir işareti düzeltmek, alışkanlığın tüm geçmişi boyunca seriyi de düzeltir.",
      },
    ],
  },

  page: {
    eyebrow: "Alışkanlık sayfası",
    title: "Her alışkanlığın kendine ait bir sayfası var.",
    lead: "Izgaradan herhangi bir alışkanlığı aç; bugün yapılıp yapılmadığını, son haftaların gidişatını, hangi ayların ve hafta günlerinin onu taşıdığını ve hangi işareti atlama eğiliminde olduğunu gör.",
    pickLabel: "Alışkanlık",
    doneToday: "Bugün tamamlandı",
    notDoneToday: "Bugün yapılmadı",
    slotsToday: "Bugün {done}/{total} işaret",
    thisMonth: "Bu ay",
    allTime: "Tüm zamanlar",
    currentStreak: "Mevcut seri",
    bestStreak: "En iyi seri",
    days: "{n} gün",
    rolling: "7 günlük kayan tamamlama",
    rollingTag: "Son 30 gün",
    months: "Aylara göre tamamlanan günler",
    monthsTag: "Son 6 ay",
    weekdays: "Haftalık desen",
    slots: "İşaret dökümü",
    weakestSlot: "En zayıf işaret: **{slot}**",
    oneSlot: "Günde bir işaret. Günün hangi kısmının kaydığını görmek için bir alışkanlığa iki veya daha fazla işaret ver.",
    points: [
      {
        title: "Kayan bir çizgi",
        body: "Son 7 ya da 30 gün veya seçtiğin tarihler için yedi günlük kayan ortalama; tek bir kötü gün asla trend gibi görünmez.",
      },
      {
        title: "Altı ay tek bakışta",
        body: "Son ayların her biri için tamamlanan günler; yavaş bir düşüş, alışkanlık sessizce kaybolmadan fark edilir.",
      },
      {
        title: "Hafta günleri ve işaretler",
        body: "Haftanın günlerine göre tamamlama ve birden çok işaretli alışkanlıklarda işarete göre. Sorun akşamlarsa, görünür.",
      },
    ],
  },

  stats: {
    eyebrow: "İstatistikler",
    title: "Gevşediğin hafta gününü bul.",
    lead: "Bir aralık seç; ImproTrack alışkanlıklarını sıralar, her günün ne kadarını tamamladığını grafikte gösterir ve takip ettiğin her şeyde haftalık ritmini ortaya koyar.",
    rangeLabel: "Aralık",
    ranges: { month: "Bu ay", d7: "7 gün", d30: "30 gün", d90: "90 gün", custom: "Özel" },
    from: "Başlangıç",
    to: "Bitiş",
    kpiHabits: "Kapsamdaki alışkanlıklar",
    kpiRate: "Ortalama tamamlama oranı",
    kpiDays: "Tamamlanan günler",
    kpiDaysValue: "{done} / {total}",
    kpiStreak: "En iyi süren seri",
    daily: "Günlük tamamlama",
    dailyMeta: "Zirve %{peak} · ortalama %{avg} · en iyi gün {date}",
    chartLabel: "Günlük tamamlama, {from} – {to}",
    leaderboard: "Sıralama",
    strongest: "Aralıktaki en güçlü: **{name}**, %{rate}",
    weekday: "Haftalık ritim",
    weakest: "En zayıf gün: {day}, %{rate}",
    points: [
      {
        title: "Beş aralık",
        body: "Bu ay, son 7, 30 veya 90 gün ya da seçtiğin herhangi bir başlangıç ve bitiş tarihi.",
      },
      {
        title: "Suçluluk değil, sıralama",
        body: "Alışkanlıklar tamamlama oranına göre sıralanır, aralığın en güçlüsü adıyla öne çıkar.",
      },
      {
        title: "Haftalık ritmin",
        body: "Tüm alışkanlıklarında haftanın her günü için ortalama tamamlama. Zayıf gün bir his olmaktan çıkar, bir sayıya dönüşür.",
      },
    ],
  },

  archive: {
    eyebrow: "Arşiv",
    title: "Alışkanlığı duraklat. Geçmişini koru.",
    lead: "Yarış antrenmanı bitti mi? Alışkanlığı arşivle. Izgaradan ve istatistiklerden çıkar, her işaretini korur ve yeniden ihtiyacın olduğunda tek tıkla geri gelir.",
    active: "Aktif alışkanlıklar",
    activeCount: "{n} aktif",
    archiveBtn: "Arşivle",
    completedDays: "{n} tamamlanan gün",
    archiveTitle: "Arşiv",
    kept: "{n} tamamlanan gün saklandı",
    restore: "Geri yükle",
    deleteAria: "Kalıcı olarak sil: {name}",
    askTitle: "“{name}” sonsuza dek silinsin mi?",
    askBody: "{n} tamamlanan günü de gider. Bu geri alınamaz.",
    cancel: "İptal",
    delete: "Sil",
    emptyActive: "Her şey arşivde. Geri getirmek için bir alışkanlığı geri yükle.",
    emptyArchive: "Arşiv boş. Duraklattığın alışkanlıklar geçmişleriyle burada bekler.",
    toastArchived: "“{name}” arşivlendi",
    toastUndo: "Geri al",
    toastOpen: "Arşivi aç",
    toastRestored: "Tüm geçmişiyle geri yüklendi",
    toastDeleted: "Kalıcı olarak silindi",
    points: [
      {
        title: "Hemen geri al",
        body: "Yanlış alışkanlığı mı arşivledin? Onay mesajında Geri al düğmesi ve arşive kısayol var.",
      },
      {
        title: "Her şeyiyle geri yükle",
        body: "Geri yüklenen alışkanlık, seriler ve istatistikler dahil tüm kaydıyla ızgarana döner.",
      },
      {
        title: "Yalnızca bilerek sil",
        body: "Kalıcı silme arşivdedir ve her zaman önce sorar. Arşivlenen alışkanlıklar aktif toplamlarına asla sayılmaz.",
      },
    ],
  },

  everywhere: {
    eyebrow: "Her yerde",
    title: "Telefonda, dizüstünde ve tablette aynı ızgara.",
    lead: "ImproTrack tarayıcıda çalışır ve bir uygulama gibi kurulur. Google ile giriş yap; alışkanlıkların seninle gelsin, kendi dilinde, açık ya da koyu temada.",
    installTitle: "Uygulama gibi kur",
    platformLabel: "Platform",
    iphone: "iPhone",
    android: "Android ve bilgisayar",
    iosSteps: [
      "improtrack.com’u Safari’de aç ve **Paylaş**’a dokun.",
      "**Ana Ekrana Ekle**’yi seç.",
      "ImproTrack’i ana ekrandan tam ekran aç.",
    ],
    dialogTitle: "ImproTrack’i kur",
    dialogBody: "Kendi penceresinde açılır; bağlantı yokken çevrimdışı bir sayfa gösterir.",
    dialogLater: "Şimdi değil",
    dialogInstall: "Kur",
    installNote: "Kurulum kartı desteklenen tarayıcılarda kendiliğinden çıkar. Bir kez kapatırsan bir daha görünmez.",
    syncTitle: "Tek hesap, her cihaz",
    synced: "Senkronize edildi",
    saving: "Kaydediliyor…",
    laptop: "Dizüstü",
    phone: "Telefon",
    syncNote: "İki ekrandan birinde bir kareyi işaretle. İşaretler hesabına kaydedilir ve giriş yaptığın her yerde görünür.",
    langTitle: "17 dil konuşur",
    langNote: "Bir dil seç, uygulama takip etsin; Arapça için sağdan sola düzen de dahil.",
    themeTitle: "Açık, koyu ve çevrimdışı",
    light: "Açık",
    dark: "Koyu",
    themeNote: "Açık ya da koyu temayı Ayarlar’dan seç. Kurulduktan sonra daha önce açtığın ekranlar bağlantı olmadan yüklenir; giriş yapma ve yeni işaretleri kaydetme, tekrar çevrimiçi olduğunda devam eder.",
  },

  more: {
    title: "Küçük şeyler, düzgünce yapılmış.",
    lead: "İlk gün değil, kırkıncı gün fark ettiğin şeyler.",
    cards: [
      {
        title: "Yolunu hızlı bul",
        items: [
          "Tüm aktif alışkanlıkların olduğu bir kenar çubuğu",
          "Her satırdan doğrudan istatistikler",
          "Telefonda Pano, İstatistikler, Arşiv ve Ayarlar sekme çubuğu",
        ],
      },
      {
        title: "Bir şey kaybetmek zor",
        items: [
          "Arşivledikten hemen sonra geri al",
          "Geri yükleme her işareti geri getirir",
          "Kalıcı silme her zaman önce sorar",
        ],
      },
      {
        title: "Güvenebileceğin sayılar",
        items: [
          "Henüz gelmemiş günler asla aleyhine sayılmaz",
          "Gün ancak her işaret tamamlanınca sayılır",
          "Bugün gece yarısına kadar açık kalır",
        ],
      },
      {
        title: "Görünen senkron",
        items: [
          "Ayarlar; Senkronize edildi, Kaydediliyor veya Dikkat gerekiyor gösterir",
          "Bekleyen kayıtlar ve varsa son hata",
          "Her hesap yalnızca kendi verisini okur",
        ],
      },
      {
        title: "Profilin",
        items: [
          "Görünen ad ve fotoğraf",
          "Fotoğraf yükle, Google fotoğrafını kullan ya da kaldır",
          "Hesap bilgileri ve çıkış Ayarlar’da",
        ],
      },
      {
        title: "Herkes için",
        items: [
          "Her karede ekran okuyucu etiketleri",
          "Arapça için sağdan sola düzen",
          "Açık ve koyu temalar",
        ],
      },
    ],
    tags: [
      "Sürükleyerek sırala",
      "Özel işaret adları",
      "Rastgele renk",
      "Hex renk girişi",
      "Alışkanlık açıklamaları",
      "Ay gezintisi",
      "Telefonda hafta görünümü",
      "Arşivi geri al",
      "Senkron durumu",
      "Profil fotoğrafı",
      "Kurulum önerisi",
      "Çevrimdışı sayfa",
      "17 dil",
      "Sağdan sola",
      "Açık ve koyu",
    ],
  },

  compare: {
    title: "Alışkanlıklar için ızgara neden listeden iyidir.",
    lead: "Yapılacaklar uygulamaları bir kez bitirdiğin işler içindir. Alışkanlıklar tekrarlanır ve tekrar en kolay bir desen olarak okunur.",
    columns: ["ImproTrack", "Yapılacaklar listesi", "Elektronik tablo", "Seri sayacı"],
    yes: "Evet",
    no: "Hayır",
    rows: [
      { label: "Tek dokunuşla işaretle", cells: [true, true, false, true] },
      { label: "Bütün ayı tek bakışta gör", cells: [true, false, true, false] },
      { label: "Bir alışkanlık için günde birkaç işaret", cells: [true, false, "Elle", false] },
      { label: "Formül yazmadan istatistik", cells: [true, false, false, "Yalnızca seri"] },
      { label: "Alışkanlığı duraklat, geçmişini koru", cells: [true, false, "Elle", false] },
    ],
    note: "Her araç türünün tipik davranışı; belirli bir ürünün değil.",
  },

  video: {
    eyebrow: "İş başında gör",
    title: "Turu izle.",
    lead: "Alışkanlık oluştur, ızgaradan işaretle ve istatistikleri oku; hepsi kısa bir videoda.",
    videoTitle: "ImproTrack turu",
    play: "ImproTrack turunu oynat",
  },

  faq: {
    title: "Soruların yanıtları.",
    lead: "Hâlâ emin değil misin? Panoyu aç; tek gereken Google ile giriş.",
    items: [
      {
        q: "ImproTrack ücretsiz mi?",
        a: "Evet. Google ile giriş yap ve takibe başla. Ücretli plan da, sona erecek bir deneme süresi de yok.",
      },
      {
        q: "Neden Google ile giriş yapıyorum?",
        a: "Alışkanlıkların hesabına kaydedilir, bu yüzden giriş yaptığın her cihazda görünür. Her hesap yalnızca kendi verisini okuyabilir.",
      },
      {
        q: "Bir şeyi günde birden fazla takip edebilir miyim?",
        a: "Evet. Günde 1 ile 10 arasında işaret belirle ve her birine ad ver. Hepsi işaretlenince gün tamamlanmış sayılır.",
      },
      {
        q: "Yarım kalan gün sayılır mı?",
        a: "Henüz değil. Üç işaretten ikisi yapıldığında kare ilerlemeni gösterir, üçüncüsü gelince gün sayılır. Serin gece yarısına kadar bekler.",
      },
      {
        q: "Bir alışkanlığı arşivlediğimde ne olur?",
        a: "Izgaradan ve istatistiklerden çıkar ama her işaretini korur. İstediğin zaman geri yükle ya da arşivden kalıcı olarak sil.",
      },
      {
        q: "Çevrimdışı çalışır mı?",
        a: "Kurulduğunda, daha önce ziyaret ettiğin ekranları bağlantı olmadan açar. Giriş yapmak ve yeni işaretleri kaydetmek için çevrimiçi olman gerekir.",
      },
      {
        q: "Telefonuma kurabilir miyim?",
        a: "Evet. iPhone’da Paylaş’a, ardından Ana Ekrana Ekle’ye dokun. Android’de ve masaüstünde Chrome veya Edge’de Kur düğmesini kullan.",
      },
      {
        q: "Hangi dilleri konuşuyor?",
        a: "English, Español, Português (Brasil), Français, Deutsch, Italiano, Nederlands, Polski, Українська, Русский, Türkçe, العربية, हिन्दी, 简体中文, 繁體中文, 日本語 ve 한국어.",
      },
    ],
  },

  cta: {
    title: "Bir alışkanlık seç. Bu akşam işaretle.",
    lead: "Ücretsiz, cihazların arasında senkron ve şu anda tarayıcında hazır.",
    button: "Google ile ücretsiz başla",
  },
};
