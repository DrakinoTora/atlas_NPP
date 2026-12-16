/* Teks dan angka bagian "Cara kerja sistem" untuk FHR (KP-FHR). Bentuk datanya dijelaskan di js/rinci/kerangka.js.
   Rapat Flibe dari Romatoski & Hu; urutan waktu adalah ilustrasi. */
(() => {
  const KAIROS = '<a href="https://kairospower.com/technology/">Kairos Power, halaman teknologi</a>';
  const WIKI = '<a href="https://en.wikipedia.org/wiki/Kairos_Power">Wikipedia, Kairos Power</a>';
  RINCI.fhr = [
    {
      id: "apung", nama: "Bola mengapung", judul: "Bahan bakar yang bergerak ke atas",
      ringkas: "Di HTR, bola lebih berat daripada helium dan turun karena gravitasi. Di FHR, bola lebih ringan daripada Flibe, jadi arahnya terbalik: masuk di bawah, mengapung naik, dan diambil di atas.", urut: true,
      keadaan: [
        { n: "Masuk", j: "Bola dimasukkan ke bawah teras", b: [], x: "masuk", g: { bola: "translateY(0px)" }, s: [["Jalur", "pipa dari atas ke bawah teras"], ["Reaktor", "tetap beroperasi"]],
          t: "Bola baru atau bola yang masih layak dimasukkan ke dasar teras lewat pipa. Tidak ada lubang di dasar bejana." },
        { n: "Naik", j: "Mengapung perlahan melewati teras", b: [0, 1], x: "naik", g: { bola: "translateY(-170px)" }, s: [["Penggerak", "gaya apung"], ["Arah Flibe", "juga ke atas"]],
          t: "Bola terdorong ke atas oleh gaya apung dan oleh aliran Flibe. Bola di atasnya diambil satu per satu, sehingga seluruh tumpukan bergeser naik perlahan." },
        { n: "Diambil", j: "Keluar dari puncak teras", b: [], x: "ambil", g: { bola: "translateY(-350px)" }, s: [["Tempat", "puncak tumpukan bola"]],
          t: "Bola yang sampai di puncak teras diambil lewat saluran keluar dan dibawa ke pemeriksaan." },
        { n: "Diperiksa", j: "Masih layak atau sudah habis?", b: [], x: "periksa", g: { bola: "translate(262px,-210px)" }, s: [["Diukur", "seberapa banyak bahan bakar sudah terbakar"], ["Utuh?", "bola rusak dibuang"]],
          t: "Bola yang masih layak dikembalikan ke bawah teras. Bola yang sudah cukup terbakar disimpan sebagai bahan bakar bekas, dan bola baru dimasukkan sebagai gantinya." },
      ],
      bagian: [
        ["teras", "Teras", "Tumpukan bola yang menekan bagian atas karena mengapung."],
        ["refl", "Reflektor grafit", "Mengelilingi teras."],
        ["masuk", "Pipa masuk", "Membawa bola ke dasar teras."],
        ["ambil", "Saluran keluar", "Di puncak teras."],
        ["periksa", "Pemeriksaan", "Menentukan bola dikembalikan atau disimpan."],
      ],
      tabel: ["Ke mana bola bergerak", [["Flibe, 600 °C", "±1.990 kg/m³"], ["Bola FHR", "lebih ringan, mengapung"], ["Bola HTR dalam helium", "jauh lebih berat, turun"]]],
      mengapa: [
        "<strong>Mengapa tidak dibuat tenggelam saja?</strong> Bola yang mengapung berkumpul di atas dan tidak bisa terjebak di bawah teras. Bola yang tenggelam di garam akan menumpuk di dasar dan butuh jalan keluar di dasar bejana, padahal lubang di bawah permukaan garam ingin dihindari.",
        "<strong>Bagaimana bola dibuat lebih ringan?</strong> Bagian tengah bola tidak berisi bahan bakar dan rapatnya diatur. Bola Kairos disebut bola berongga (annular). Rapat persisnya belum dicocokkan.",
        "<strong>Apa untungnya isi ulang sambil beroperasi?</strong> Teras tidak perlu kelebihan reaktivitas besar di awal siklus, dan reaktor tidak perlu dipadamkan untuk isi ulang, sama seperti HTR-PM.",
      ],
      sumber: `Sumber: ${WIKI} (bola mengapung di garam dan beredar terus); ${KAIROS} (bola TRISO berongga, isi ulang sambil beroperasi). Rapat Flibe dari korelasi Romatoski & Hu (2017). Gerakan bola di gambar adalah ilustrasi.`,
    },
    {
      id: "perantara", nama: "Loop perantara", judul: "Dua garam di antara teras dan air",
      ringkas: "Panas dari Flibe tidak langsung ke air. Ada loop garam kedua di tengah yang menahan tritium dan memisahkan garam primer dari air bertekanan tinggi.",
      keadaan: [
        { n: "Normal", j: "Tiga fluida, tiga loop", b: [0, 1, 2], x: "alir", s: [["Primer", "Flibe 550 → 650 °C"], ["Perantara", "garam nitrat"], ["Tersier", "air dan uap"]],
          t: "Flibe memanaskan garam nitrat di penukar panas perantara. Garam nitrat memanaskan air di generator uap." },
        { n: "Tritium", j: "Ditahan sebelum sampai ke turbin", b: [3], x: "alir tritium", s: [["Asal", "litium dan berilium di Flibe"], ["Masalah", "tritium menembus logam panas"]],
          t: "Neutron mengubah sebagian litium dan berilium di Flibe menjadi tritium. Tritium bisa menembus dinding logam panas. Loop perantara memberi satu tempat lagi untuk menangkapnya sebelum sampai ke air." },
        { n: "Tabung bocor", j: "Air bertemu garam nitrat", b: [1], x: "alir bocor", s: [["Yang tersentuh", "garam nitrat"], ["Flibe", "tetap terpisah"]],
          t: "Bila tabung generator uap bocor, air masuk ke loop perantara. Garam primer yang radioaktif tidak bertemu air." },
        { n: "Terlalu dingin", j: "Garam bisa membeku", b: [0, 1], x: "alir beku", s: [["Flibe", "membeku 459 °C"], ["Garam nitrat", "membeku ±220 °C"]],
          t: "Kedua garam harus tetap cair. Flibe lebih rawan karena titik bekunya tinggi, jadi pendinginan di sisi air tidak boleh berlebihan." },
      ],
      bagian: [
        ["flibe", "Loop Flibe", "Garam primer, radioaktif, mengandung tritium."],
        ["ihx", "Penukar panas perantara", "Flibe di satu sisi, garam nitrat di sisi lain."],
        ["nitrat", "Loop garam nitrat", "Garam yang biasa dipakai PLTS termal."],
        ["sg", "Generator uap", "Garam nitrat ke air."],
        ["air", "Air dan uap", "Menuju turbin."],
      ],
      tabel: ["Titik beku", [["Flibe", "459 °C"], ["Garam nitrat", "±220 °C"], ["Air", "0 °C"], ["Tritium", "ditangkap di dua loop garam"]]],
      mengapa: [
        "<strong>Mengapa tidak langsung Flibe ke air seperti LFR?</strong> Flibe membeku pada 459 °C, jauh di atas suhu air umpan biasa. Air dingin di tabung akan membekukan Flibe di permukaannya. Garam nitrat yang membeku sekitar 220 °C lebih cocok bertemu air.",
        "<strong>Mengapa tidak natrium sebagai perantara seperti FBR?</strong> Natrium bereaksi hebat dengan air. Garam nitrat tidak, dan sudah lazim di PLTS termal.",
        "<strong>Apakah tritium berbahaya?</strong> Tritium radioaktif lemah, tetapi mudah lolos ke lingkungan sebagai air bertritium. Karena itu Li-7 diperkaya dan tritium ditangkap. Produksinya sebanding dengan reaktor air berat.",
      ],
      sumber: `Sumber: ${KAIROS} (loop garam perantara); <a href="https://en.wikipedia.org/wiki/Molten-salt_reactor">Wikipedia, Molten-salt reactor</a> (Li-7, tritium sebanding air berat, tritium menembus baja). Jenis garam perantara (nitrat) dan titik bekunya dari ingatan, belum dicocokkan.`,
    },
    {
      id: "pasif", nama: "Pendinginan pasif", judul: "Bila listrik hilang: garam bergerak sendiri",
      ringkas: "Garam tidak bertekanan dan titik didihnya ±1.430 °C. Tanpa pompa, Flibe tetap beredar karena garam panas lebih ringan, dan panas keluar lewat dinding bejana.", urut: true,
      keadaan: [
        { n: "Normal", j: "Pompa mendorong Flibe", b: [0], x: "pompa", tx: { q: "100%" }, s: [["Aliran", "dari pompa"]],
          t: "Flibe naik melewati teras dan turun lewat penukar panas perantara." },
        { n: "Pompa mati", j: "Reaktor padam", b: [1], x: "henti", tx: { q: "turun" }, s: [["Daya", "tinggal panas peluruhan"], ["Garam", "jauh dari titik didih"]],
          t: "Elemen kendali masuk. Panas peluruhan masih beberapa persen, dan suhu garam naik sedikit." },
        { n: "Sirkulasi alami", j: "Garam panas naik, dingin turun", b: [2], x: "henti alami", tx: { q: "alami" }, s: [["Pendorong", "beda rapat garam panas dan dingin"]],
          t: "Garam panas di teras naik, garam di dekat dinding bejana yang lebih dingin turun. Lingkaran ini berjalan tanpa listrik." },
        { n: "Lewat dinding", j: "Panas dibuang ke luar bejana", b: [3], x: "henti alami dinding", tx: { q: "alami" }, s: [["Pendingin akhir", "sistem pasif di luar bejana"], ["Listrik", "tidak perlu"]],
          t: "Panas menembus dinding bejana ke pendingin pasif di sekelilingnya. Kapasitas panas Flibe yang besar membuat suhu naik pelan." },
      ],
      bagian: [
        ["teras", "Teras", "Sumber panas peluruhan."],
        ["garam", "Flibe di bejana", "Bergerak sendiri saat pompa mati."],
        ["dinding", "Dinding bejana", "Jalan keluar panas saat darurat."],
        ["pasif", "Pendingin pasif", "Di luar bejana, tanpa pompa."],
      ],
      tabel: ["Urutan perlindungan", [["Normal", "pompa Flibe"], ["Pompa mati", "elemen kendali masuk"], ["Menit", "sirkulasi alami"], ["Jam sampai hari", "panas lewat dinding bejana"]]],
      mengapa: [
        "<strong>Mengapa garam lebih santai daripada air?</strong> Air PWR bekerja hanya ±18 °C di bawah titik didihnya. Flibe bekerja sekitar 800 °C di bawah titik didihnya, jadi tidak ada uap dan tidak ada lonjakan tekanan.",
        "<strong>Bagaimana bila suhu naik terlalu tinggi?</strong> Butir TRISO menahan hasil fisi sampai sekitar 1.600 °C, jauh di atas suhu yang bisa dicapai saat pendinginan pasif.",
        "<strong>Apa risikonya?</strong> Kebalikannya: garam membeku bila didinginkan terlalu banyak. Sistem pasif harus cukup kuat membuang panas peluruhan tetapi tidak sampai membekukan Flibe.",
      ],
      sumber: `Sumber: ${KAIROS} ("passive cooling on loss of power"). Bentuk sistem pendingin pasif di gambar adalah ilustrasi; susunan sebenarnya pada KP-FHR belum dicocokkan.`,
    },
  ];
})();
