/* Pohon klasifikasi dan perbandingan kasar di halaman awal.
   POHON : susunan cabang. Teks di `anak` adalah id di TIPE; objek adalah kelompok yang hanya membagi cabang.
   TIPE  : satu entri per tipe. `inti` = tipe yang sebaiknya dipelajari dulu, `anak` = varian,
           `dari` = ambil isian perbandingan dari tipe lain lalu timpa yang berbeda saja,
           `mini` = pakai gambar siklus milik reaktor lain.
   Tipe yang id-nya ada di URUTAN (data/umum.js) punya dashboard; yang lain membuka halaman kosong. */
const POHON = [
  { nama: "Air", ket: "ringan atau berat", warna: "#38bdf8", anak: [
    { nama: "LWR", ket: "moderator air ringan", anak: ["pwr", "bwr"] },
    { nama: "HWR", ket: "moderator air berat", anak: [
      { nama: "PHWR", ket: "pendingin air berat", anak: ["candu", "phwrb"] },
      { nama: "HWLWR", ket: "air ringan mendidih", anak: ["sghwr", "ahwr"] },
    ] },
    { nama: "LWGR", ket: "moderator grafit", anak: ["rbmk"] },
    "scwr",
  ] },
  { nama: "Gas", ket: "CO₂ atau helium", warna: "#5eead4", anak: [
    { nama: "GCR", ket: "CO₂, moderator grafit", anak: ["magnox", "agr"] },
    "htr", "hwgcr", "gfr",
  ] },
  { nama: "Logam cair", ket: "natrium atau timbal", warna: "#fb923c", anak: ["fbr", "lfr", "sgr"] },
  { nama: "Garam cair", ket: "fluorida atau klorida", warna: "#fb7185", anak: ["msr", "fhr"] },
  { nama: "Khusus", ket: "di luar empat cabang", warna: "#a5b4c4", anak: ["omr", "hpr", "ahr", "ads"] },
];

/* Baris tabel kasar: [kunci di TIPE, judul baris] */
const BARIS_KASAR = [
  ["pendingin", "Pendingin"],
  ["moderator", "Moderator"],
  ["bahan", "Bahan bakar"],
  ["neutron", "Neutron"],
  ["uap", "Cara uap dibuat"],
  ["hilang", "Saat pendinginan hilang"],
];

const TIPE = {
  /* ---------- air ---------- */
  pwr: {
    nama: "PWR", panjang: "Pressurized Water Reactor", inti: true, gen: "II sampai III+", anak: ["vver", "pwra", "pwrp", "ipwr"],
    isi: "Air bertekanan tinggi menyerap panas teras tanpa mendidih. Uap dibuat di sisi lain generator uap, jadi turbin tidak tersentuh air radioaktif. Pelajari ini dulu: tipe lain paling mudah dipahami sebagai perubahan dari PWR.",
    pendingin: "air ringan cair, tekanan tinggi", moderator: "air ringan, menyatu dengan pendingin", bahan: "UO₂ pengayaan rendah", neutron: "termal",
    uap: "di generator uap, lewat loop kedua",
    hilang: "Fisi berhenti karena moderator ikut hilang. Panas peluruhan tetap ada, jadi teras harus segera diisi ulang oleh ECCS.",
  },
  vver: {
    nama: "VVER", panjang: "WWER, PWR rancangan Rusia", dari: "pwr", gen: "I sampai III+",
    isi: "PWR dengan generator uap mendatar dan perangkat bahan bakar segi enam.",
    uap: "di generator uap mendatar, lewat loop kedua",
    hilang: "Seperti PWR. Generator uap mendatar menyimpan banyak air, sehingga ada waktu lebih panjang bila air umpan hilang.",
  },
  pwra: {
    nama: "PWR maju, aktif", panjang: "Contoh: APWR, EPR, APR1400", dari: "pwr", gen: "III dan III+",
    isi: "Prinsip kerjanya tetap PWR. Keselamatannya ditambah dengan jalur ECCS yang lebih banyak dan terpisah, tetapi tetap memakai pompa.",
    hilang: "Seperti PWR, dengan lebih banyak jalur ECCS yang terpisah. Pompa tetap butuh listrik darurat.",
  },
  pwrp: {
    nama: "PWR maju, pasif", panjang: "Contoh: AP1000, CAP1400", dari: "pwr", gen: "III+",
    isi: "PWR yang pendinginan daruratnya mengandalkan gravitasi, gas bertekanan, dan sirkulasi alami.",
    hilang: "Air mengalir sendiri dari tangki di atas teras. Panas dibuang lewat dinding bejana pengungkung selama sekitar tiga hari tanpa listrik dan operator.",
  },
  ipwr: {
    nama: "iPWR", panjang: "Integral PWR, umumnya reaktor kecil", dari: "pwr", gen: "III+",
    isi: "Teras, generator uap, dan pressurizer berada dalam satu bejana. Pipa primer besar tidak ada lagi.",
    uap: "di generator uap yang berada di dalam bejana reaktor",
    hilang: "Pecahnya pipa primer besar tidak mungkin terjadi. Daya kecil dan air yang banyak memberi waktu panjang, sering kali cukup dengan sirkulasi alami.",
  },
  bwr: {
    nama: "BWR", panjang: "Boiling Water Reactor", inti: true, gen: "II sampai III+", anak: ["abwr", "esbwr"],
    isi: "Air mendidih langsung di teras, lalu uapnya masuk ke turbin. Generator uap tidak diperlukan, tetapi turbin menjadi daerah radiasi saat beroperasi.",
    pendingin: "air ringan mendidih", moderator: "air ringan, menyatu dengan pendingin", bahan: "UO₂ pengayaan rendah", neutron: "termal",
    uap: "langsung di teras, satu loop",
    hilang: "Fisi berhenti karena gelembung uap mengurangi moderasi. Panas peluruhan dibuang ke kolam supresi, dan teras dijaga tetap terendam oleh ECCS.",
  },
  abwr: {
    nama: "ABWR", panjang: "Advanced Boiling Water Reactor", dari: "bwr", gen: "III",
    isi: "BWR dengan pompa resirkulasi di dalam bejana, sehingga loop resirkulasi luar dihilangkan.",
    hilang: "Seperti BWR. Tidak ada pipa besar di bawah teras, jadi teras lebih mudah dijaga tetap terendam.",
  },
  esbwr: {
    nama: "ESBWR", panjang: "Economic Simplified Boiling Water Reactor", dari: "bwr", gen: "III+",
    isi: "BWR tanpa pompa resirkulasi. Air berputar karena perbedaan massa jenis.",
    hilang: "Air turun ke teras karena gravitasi dan uap diembunkan di kolam atas. Sekitar tiga hari tanpa listrik dan operator.",
  },
  candu: {
    nama: "CANDU", panjang: "PHWR pipa tekan", inti: true, gen: "II dan III",
    isi: "Pendingin panas mengalir di ratusan pipa tekan, sedangkan moderatornya air berat dingin di tangki terpisah. Uranium alam cukup, dan bahan bakar diganti sambil beroperasi.",
    pendingin: "air berat cair, tekanan tinggi", moderator: "air berat, terpisah dan dingin", bahan: "UO₂ uranium alam", neutron: "termal",
    uap: "di generator uap, lewat loop kedua",
    hilang: "Reaktivitas naik sedikit karena void positif, jadi ada dua sistem pemadam cepat. Moderator dingin menjadi penyerap panas cadangan.",
  },
  phwrb: {
    nama: "PHWR bejana tekan", panjang: "Contoh: Atucha", dari: "candu", gen: "I dan II",
    isi: "Pendingin dan moderator sama-sama air berat di dalam satu bejana tebal, dipisah oleh dinding kanal.",
    moderator: "air berat, terpisah dan lebih dingin, di bejana yang sama", bahan: "UO₂ uranium alam atau sedikit diperkaya",
    hilang: "Reaktivitas naik karena void positif, jadi pemadaman harus cepat. Setelah itu teras didinginkan ECCS.",
  },
  sghwr: {
    nama: "SGHWR", panjang: "Steam Generating Heavy Water Reactor", gen: "II",
    isi: "Pipa tekan seperti CANDU, tetapi pendinginnya air ringan yang mendidih seperti di BWR.",
    pendingin: "air ringan mendidih", moderator: "air berat, terpisah dan dingin", bahan: "UO₂ sedikit diperkaya", neutron: "termal",
    uap: "langsung di pipa tekan, dipisah di drum uap",
    hilang: "Air darurat disemprotkan ke tiap kanal. Moderator dingin di sekeliling pipa ikut menyerap panas.",
  },
  ahwr: {
    nama: "AHWR", panjang: "Advanced Heavy Water Reactor, India", dari: "sghwr", gen: "III+",
    isi: "Pipa tekan tegak dengan sirkulasi alami, dirancang supaya sebagian besar dayanya berasal dari torium.",
    bahan: "torium dengan plutonium atau uranium diperkaya",
    hilang: "Air dari kolam besar di atas reaktor turun karena gravitasi. Dirancang bertahan berhari-hari tanpa pompa.",
  },
  rbmk: {
    nama: "RBMK", panjang: "LWGR, tipe reaktor Chernobyl", inti: true, gen: "II",
    isi: "Air mendidih di pipa tekan yang menembus tumpukan grafit. Karena grafit tetap memoderasi saat air hilang, void bisa menaikkan daya.",
    pendingin: "air ringan mendidih", moderator: "grafit", bahan: "UO₂ sedikit diperkaya", neutron: "termal",
    uap: "langsung di pipa tekan, dipisah di drum uap",
    hilang: "Moderator grafit tetap ada, jadi daya bisa naik (void positif). Perlu pemadaman cepat dan ECCS. Efek ini diperkecil setelah kecelakaan 1986.",
  },
  scwr: {
    nama: "SCWR", panjang: "Supercritical Water-cooled Reactor", inti: true, gen: "IV", anak: ["scwrb", "scwrt"],
    isi: "Air di atas tekanan kritis tidak pernah mendidih, hanya makin ringan. Siklusnya sependek BWR dengan efisiensi setara PLTU modern.",
    pendingin: "air superkritis", moderator: "air ringan atau air berat", bahan: "UO₂ atau MOX", neutron: "termal (ada rancangan cepat)",
    uap: "langsung di teras, satu loop, tanpa pendidihan",
    hilang: "Air di dalam sistem sedikit, jadi suhu naik cepat. Perlu pemadaman dan ECCS yang cepat.",
  },
  scwrb: {
    nama: "SCWR bejana tekan", panjang: "Turunan LWR", dari: "scwr", gen: "IV",
    isi: "Satu bejana tebal seperti PWR dan BWR.",
    moderator: "air ringan", hilang: "Seperti SCWR pada umumnya: tekanan diturunkan, lalu ECCS mengisi bejana.",
  },
  scwrt: {
    nama: "SCWR pipa tekan", panjang: "Turunan CANDU", dari: "scwr", gen: "IV",
    isi: "Air superkritis mengalir di pipa tekan, moderatornya air berat dingin di tangki terpisah.",
    moderator: "air berat, terpisah dan dingin", neutron: "termal", hilang: "Moderator dingin di sekeliling pipa menjadi penyerap panas cadangan.",
  },

  /* ---------- gas ---------- */
  magnox: {
    nama: "Magnox", panjang: "GCR generasi pertama", inti: true, gen: "I",
    isi: "CO₂ bertekanan mendinginkan uranium logam di dalam grafit. Nama Magnox berasal dari paduan magnesium kelongsongnya.",
    pendingin: "CO₂", moderator: "grafit", bahan: "uranium alam logam, kelongsong paduan magnesium", neutron: "termal",
    uap: "di generator uap (boiler) yang dipanasi CO₂",
    hilang: "Grafit yang besar memperlambat kenaikan suhu dan sirkulasi alami CO₂ membantu. Kelongsong magnesium mudah meleleh, jadi batas suhunya rendah.",
  },
  agr: {
    nama: "AGR", panjang: "Advanced Gas-cooled Reactor", inti: true, gen: "II",
    isi: "Penerus Magnox dengan suhu lebih tinggi, sehingga bahan bakarnya diganti UO₂ berkelongsong baja tahan karat.",
    pendingin: "CO₂", moderator: "grafit", bahan: "UO₂ sedikit diperkaya, kelongsong baja tahan karat", neutron: "termal",
    uap: "di generator uap di dalam bejana beton",
    hilang: "Grafit menyerap panas sehingga suhu naik perlahan. Bila tekanan masih ada, sirkulasi alami CO₂ ikut mendinginkan.",
  },
  htr: {
    nama: "HTGR", panjang: "High Temperature Gas-cooled Reactor, disebut juga HTR", inti: true, gen: "I sampai IV", anak: ["prisma", "pebble", "vhtr"],
    isi: "Helium bersuhu tinggi dan bahan bakar TRISO, butiran kecil berlapis keramik yang menahan produk fisi. Rancangan modular bisa kehilangan pendingin tanpa meleleh.",
    pendingin: "helium", moderator: "grafit", bahan: "butir TRISO di dalam grafit", neutron: "termal",
    uap: "di generator uap yang dipanasi helium",
    hilang: "Daya turun sendiri karena suhu naik. Panas merambat lewat grafit ke dinding bejana, jadi rancangan modular tidak meleleh walau tanpa pompa.",
  },
  prisma: {
    nama: "HTGR prismatik", panjang: "Bahan bakar berupa blok grafit", dari: "htr", gen: "I sampai IV",
    isi: "TRISO dimasukkan ke blok grafit segi enam yang ditumpuk. Reaktor dipadamkan untuk isi ulang.",
    bahan: "butir TRISO di blok grafit segi enam",
  },
  pebble: {
    nama: "HTGR pebble bed", panjang: "Bahan bakar berupa bola grafit", dari: "htr", gen: "I sampai IV", mini: "htr",
    isi: "TRISO dibentuk menjadi bola yang turun perlahan di teras dan diganti sambil beroperasi. Dashboard HTR memakai tipe ini.",
    bahan: "butir TRISO di bola grafit",
  },
  vhtr: {
    nama: "VHTR", panjang: "Very High Temperature Reactor", dari: "htr", gen: "IV",
    isi: "HTGR dengan suhu keluar yang lebih tinggi lagi, untuk produksi hidrogen dan panas industri.",
    uap: "di generator uap, atau tanpa uap (turbin helium dan panas industri)",
  },
  hwgcr: {
    nama: "HWGCR", panjang: "Heavy Water Gas-Cooled Reactor", gen: "I",
    isi: "Gabungan moderator air berat dan pendingin gas. Beberapa prototipe dibangun di Eropa, lalu tidak dilanjutkan.",
    pendingin: "CO₂", moderator: "air berat, terpisah dan dingin", bahan: "uranium alam atau sedikit diperkaya", neutron: "termal",
    uap: "di generator uap yang dipanasi CO₂",
    hilang: "Moderator dingin menyerap sebagian panas, tetapi kanal tetap bisa meleleh, seperti di Lucens tahun 1969.",
  },
  gfr: {
    nama: "GFR", panjang: "Gas-cooled Fast Reactor", inti: true, gen: "IV",
    isi: "Helium seperti HTGR, tetapi tanpa grafit, sehingga neutron tetap cepat dan bahan bakar bisa dibiakkan.",
    pendingin: "helium", moderator: "tidak ada", bahan: "karbida uranium dan plutonium", neutron: "cepat",
    uap: "lewat penukar panas ke loop kedua, atau langsung ke turbin gas",
    hilang: "Ini kelemahan utamanya. Tanpa grafit tidak ada penyimpan panas, jadi suhu naik cepat dan gas harus tetap dialirkan.",
  },

  /* ---------- logam cair ---------- */
  fbr: {
    nama: "SFR", panjang: "Sodium-cooled Fast Reactor, sering disebut FBR", inti: true, gen: "IV untuk rancangan baru", anak: ["sfrk", "sfrl"],
    isi: "Natrium cair membawa panas tanpa memperlambat neutron dan tanpa tekanan tinggi. Reaktor ini bisa membuat plutonium lebih banyak daripada yang dipakainya.",
    pendingin: "natrium cair, hampir tanpa tekanan", moderator: "tidak ada", bahan: "MOX (uranium dan plutonium) atau logam", neutron: "cepat",
    uap: "di generator uap, lewat loop natrium perantara",
    hilang: "Natrium tidak menyembur karena tidak bertekanan. Sirkulasi alami membuang panas ke udara. Bila natrium mendidih, daya bisa naik, tergantung rancangan teras.",
  },
  sfrk: {
    nama: "SFR kolam", panjang: "Pool type", dari: "fbr", gen: "IV untuk rancangan baru", mini: "fbr",
    isi: "Teras, pompa, dan penukar panas terendam dalam satu kolam natrium. Dashboard FBR memakai tipe ini.",
    hilang: "Kolam besar menyimpan panas berjam-jam. Bejana pelindung menahan natrium bila bejana utama bocor.",
  },
  sfrl: {
    nama: "SFR loop", panjang: "Loop type", dari: "fbr", gen: "IV untuk rancangan baru",
    isi: "Pompa dan penukar panas berada di luar bejana, dihubungkan pipa. Lebih mudah dirawat, tetapi natriumnya lebih sedikit.",
    hilang: "Sirkulasi alami tetap bekerja, tetapi natriumnya lebih sedikit daripada tipe kolam. Pipa primer diberi pelindung untuk menahan bocoran.",
  },
  lfr: {
    nama: "LFR", panjang: "Lead-cooled Fast Reactor", inti: true, gen: "IV", anak: ["lfrt", "lfrb"],
    isi: "Timbal tidak bereaksi hebat dengan air dan udara seperti natrium, jadi loop perantara bisa dihilangkan. Tantangannya korosi baja dan beratnya timbal.",
    pendingin: "timbal atau timbal-bismut cair", moderator: "tidak ada", bahan: "MOX atau nitrida", neutron: "cepat",
    uap: "di generator uap yang terendam dalam timbal",
    hilang: "Timbal mendidih jauh di atas suhu kerja dan tidak bertekanan. Sirkulasi alami kuat, dan bocoran kecil membeku sendiri.",
  },
  lfrt: {
    nama: "LFR timbal", panjang: "Contoh: BREST-OD-300", dari: "lfr", gen: "IV",
    isi: "Timbal murni lebih murah, tetapi membeku pada suhu tinggi (327 °C), sehingga sistem harus selalu dijaga panas.", pendingin: "timbal cair",
  },
  lfrb: {
    nama: "LFR timbal-bismut", panjang: "Dipakai kapal selam Soviet", dari: "lfr", gen: "IV untuk rancangan baru",
    isi: "Campurannya membeku pada suhu jauh lebih rendah (sekitar 125 °C). Bismut berubah menjadi polonium-210 yang beracun.", pendingin: "timbal-bismut cair",
  },
  sgr: {
    nama: "SGR", panjang: "Sodium Graphite Reactor", gen: "I",
    isi: "Natrium sebagai pendingin dan grafit sebagai moderator. Bukti bahwa reaktor natrium tidak selalu reaktor cepat.",
    pendingin: "natrium cair, hampir tanpa tekanan", moderator: "grafit", bahan: "uranium diperkaya rendah", neutron: "termal",
    uap: "di generator uap, lewat loop natrium perantara",
    hilang: "Natrium dan grafit menyimpan panas. Kanal yang tersumbat tetap bisa merusak bahan bakar, seperti di SRE tahun 1959.",
  },

  /* ---------- garam cair ---------- */
  msr: {
    nama: "MSR", panjang: "Molten Salt Reactor", inti: true, gen: "IV", anak: ["msrg", "msrn", "msrf", "msrk"],
    isi: "Bahan bakarnya larut di dalam garam yang mengalir, jadi bahan bakar dan pendingin adalah fluida yang sama. Teras yang meleleh justru keadaan normalnya.",
    pendingin: "garam cair, sekaligus bahan bakar", moderator: "grafit, moderator lain, atau tidak ada", bahan: "uranium, torium, atau plutonium larut dalam garam", neutron: "termal atau cepat",
    uap: "di generator uap, lewat loop garam kedua",
    hilang: "Garam memuai sehingga daya turun. Sumbat beku meleleh dan garam turun ke tangki kuras yang didinginkan secara pasif.",
  },
  msrg: {
    nama: "MSR termal, grafit", panjang: "Contoh: MSRE, rancangan MSBR", dari: "msr", gen: "IV", mini: "msr",
    isi: "Garam hanya kritis saat berada di antara grafit. Dashboard MSR memakai tipe ini.",
    pendingin: "garam fluorida, sekaligus bahan bakar", moderator: "grafit", bahan: "uranium dan torium larut dalam garam", neutron: "termal",
  },
  msrn: {
    nama: "MSR termal, bukan grafit", panjang: "Moderator dipisah dinding dari garam", dari: "msr", gen: "IV",
    isi: "Moderatornya air berat, hidroksida cair, atau zirkonium hidrida. Dinding pemisahnya menjadi bagian yang paling cepat aus.",
    pendingin: "garam fluorida, sekaligus bahan bakar", moderator: "air berat, hidroksida cair, atau hidrida logam", neutron: "termal",
  },
  msrf: {
    nama: "MSR cepat, fluorida", panjang: "Contoh: MSFR, MOSART", dari: "msr", gen: "IV",
    isi: "Teras hanya berisi garam, tanpa grafit yang harus diganti.",
    pendingin: "garam fluorida, sekaligus bahan bakar", moderator: "tidak ada", bahan: "torium, uranium, atau plutonium larut dalam garam", neutron: "cepat",
  },
  msrk: {
    nama: "MSR cepat, klorida", panjang: "Contoh: MCFR, SSR-W", dari: "msr", gen: "IV",
    isi: "Garam klorida hampir tidak memperlambat neutron, sehingga cocok untuk membiakkan plutonium. Pada sebagian rancangan garamnya diam di dalam pin.",
    pendingin: "garam klorida, atau garam lain bila bahan bakarnya di dalam pin", moderator: "tidak ada", bahan: "uranium dan plutonium klorida", neutron: "cepat",
    hilang: "Garam memuai sehingga daya turun. Garam dikuras ke tangki, atau tetap di dalam pin dan panasnya dibuang lewat dinding.",
  },
  fhr: {
    nama: "FHR", panjang: "Fluoride salt-cooled High-temperature Reactor", inti: true, gen: "IV",
    isi: "Bahan bakar padat TRISO dari HTGR, didinginkan garam dari MSR. Suhunya tinggi tanpa tekanan tinggi.",
    pendingin: "garam fluorida bersih", moderator: "grafit", bahan: "butir TRISO di dalam grafit", neutron: "termal",
    uap: "di generator uap, umumnya lewat loop garam perantara",
    hilang: "Garam tidak bertekanan dan titik didihnya tinggi, sedangkan TRISO tahan panas. Sirkulasi alami membuang panas peluruhan.",
  },

  /* ---------- khusus ---------- */
  omr: {
    nama: "OMR", panjang: "Organic Moderated Reactor", gen: "I",
    isi: "Cairan organik mirip minyak menjadi pendingin sekaligus moderator. Tekanannya rendah dan hampir tidak korosif, tetapi cairannya terurai oleh radiasi.",
    pendingin: "cairan organik (terfenil)", moderator: "cairan organik yang sama", bahan: "uranium diperkaya rendah", neutron: "termal",
    uap: "di generator uap, lewat loop kedua",
    hilang: "Fisi berhenti karena moderator ikut hilang. Cairannya bisa terbakar dan meninggalkan kerak yang menghambat pendinginan.",
  },
  hpr: {
    nama: "Reaktor pipa kalor", panjang: "Heat pipe reactor, umumnya mikroreaktor", gen: "sebagian dimasukkan ke IV",
    isi: "Panas dibawa keluar oleh pipa tertutup berisi logam cair yang menguap dan mengembun sendiri, tanpa pompa.",
    pendingin: "natrium atau kalium di pipa tertutup", moderator: "tidak ada, atau hidrida dan grafit", bahan: "uranium diperkaya lebih tinggi atau TRISO", neutron: "cepat atau termal",
    uap: "umumnya tanpa uap, panas diteruskan ke turbin gas atau mesin Stirling",
    hilang: "Bila satu pipa gagal, pipa di sebelahnya mengambil alih. Daya kecil, jadi panas sisa bisa merambat keluar sendiri.",
  },
  ahr: {
    nama: "AHR", panjang: "Aqueous Homogeneous Reactor", gen: "I",
    isi: "Garam uranium dilarutkan di dalam air, sehingga bahan bakar, moderator, dan pendingin menjadi satu larutan.",
    pendingin: "larutan bahan bakar itu sendiri", moderator: "air ringan atau air berat di larutan", bahan: "garam uranium larut dalam air", neutron: "termal",
    uap: "di generator uap, dipanasi larutan bahan bakar",
    hilang: "Larutan memuai dan bergelembung sehingga daya turun sendiri. Larutan bisa dikuras ke tangki yang tidak kritis.",
  },
  ads: {
    nama: "ADS", panjang: "Accelerator-Driven System", gen: "belum ada yang komersial",
    isi: "Terasnya sengaja tidak bisa kritis sendiri. Akselerator proton terus memasok neutron, terutama untuk membakar limbah berumur panjang.",
    pendingin: "umumnya timbal-bismut cair", moderator: "tidak ada", bahan: "MOX atau aktinida minor", neutron: "cepat",
    uap: "di generator uap bila dipakai untuk listrik; fasilitas uji tidak membuat uap",
    hilang: "Matikan berkas proton dan fisi langsung berhenti. Panas peluruhan tetap harus dibuang lewat sirkulasi alami.",
  },
};
for (const t of Object.values(TIPE)) if (t.dari) for (const [k] of BARIS_KASAR) t[k] ??= TIPE[t.dari][k];

/* Pilihan cepat di atas tabel perbandingan */
const SET_BANDING = [
  ["Enam yang punya dashboard", ["pwr", "bwr", "candu", "htr", "fbr", "msr"]],
  ["Reaktor air", ["pwr", "bwr", "candu", "rbmk", "scwr"]],
  ["Reaktor gas", ["magnox", "agr", "htr", "gfr"]],
  ["Neutron cepat", ["fbr", "lfr", "gfr", "msrf"]],
  ["Generasi IV", ["fbr", "lfr", "gfr", "msr", "scwr", "vhtr"]],
];
