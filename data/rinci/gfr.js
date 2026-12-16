/* Teks dan angka bagian "Cara kerja sistem" untuk GFR. Bentuk datanya dijelaskan di js/rinci/kerangka.js.
   Helium sebagai gas ideal; urutan waktu dan tekanan sisa adalah ilustrasi. */
(() => {
  const GIF = '<a href="https://www.gen-4.org/generation-iv-criteria-and-technologies/gas-cooled-fast-reactor-gfr">GIF, halaman GFR</a>';
  const WIKI = '<a href="https://en.wikipedia.org/wiki/Gas-cooled_fast_reactor">Wikipedia, Gas-cooled fast reactor</a>';
  RINCI.gfr = [
    {
      id: "depres", nama: "Kehilangan tekanan", judul: "Bila helium bocor: tekanan harus ditahan",
      ringkas: "Kelemahan utama GFR menurut GIF: tidak ada waktu tenggang antara hilangnya tekanan dan kebutuhan pendinginan. Jawabannya adalah pengungkung rapat yang menahan sebagian tekanan.", urut: true,
      keadaan: [
        { n: "Normal", j: "Helium 7 MPa", b: [0], x: "normal", g: { tek: "scaleY(1)" }, tx: { p: "7 MPa" }, s: [["Rapat helium", "±3,9 kg/m³ pada 600 °C"]],
          t: "Helium bertekanan tinggi cukup rapat untuk membawa panas teras dengan blower utama." },
        { n: "Pipa putus", j: "Tekanan jatuh", b: [1], x: "putus", g: { tek: "scaleY(.45)" }, tx: { p: "turun cepat" }, s: [["Laju", "sampai ±2 MPa/s"], ["Batang kendali", "masuk"]],
          t: "Helium keluar ke pengungkung. Dalam beberapa detik tekanan primer turun jauh, dan reaktor dipadamkan." },
        { n: "Tekanan sisa", j: "Pengungkung ikut bertekanan", b: [2], x: "putus isi", g: { tek: "scaleY(.15)" }, tx: { p: "±1 MPa" }, s: [["Pengungkung", "rapat, tahan tekanan"], ["Rapat helium", "±0,55 kg/m³"]],
          t: "Helium yang keluar terkumpul di pengungkung yang kecil dan rapat. Tekanan berhenti turun di atas atmosfer." },
        { n: "Blower DHR", j: "Didinginkan pada tekanan rendah", b: [3], x: "isi blower", g: { tek: "scaleY(.15)" }, tx: { p: "±1 MPa" }, s: [["Volume gas", "±7 kali lebih banyak daripada 7 MPa"], ["Penggerak", "blower DHR"]],
          t: "Pada tekanan sisa, sirkulasi alami tidak cukup. Blower DHR mendorong helium melewati teras ke penukar panas di atas." },
        { n: "Nitrogen", j: "Bila blower DHR gagal", b: [4], x: "isi n2", g: { tek: "scaleY(.3)" }, tx: { p: "naik" }, s: [["Gas", "nitrogen, lebih berat daripada helium"], ["Tujuan", "membantu sirkulasi alami"]],
          t: "Konsep ALLEGRO menyuntikkan nitrogen ke bejana pelindung. Gas yang lebih berat dan tekanan yang lebih tinggi membuat sirkulasi alami lebih kuat." },
      ],
      bagian: [
        ["rpv", "Bejana reaktor", "Helium 7 MPa saat normal."],
        ["guard", "Pengungkung pelindung", "Kecil dan rapat, supaya tekanan sisa cukup tinggi. Pada ALLEGRO lebih dari 10 bar."],
        ["teras", "Teras", "Karbida dalam kelongsong keramik, tanpa grafit penyimpan panas."],
        ["dhr", "Penukar panas DHR", "Di atas teras."],
        ["n2", "Tangki nitrogen", "Cadangan bila blower DHR gagal."],
      ],
      tabel: ["Tekanan dan rapat helium 600 °C", [["7 MPa, normal", "3,86 kg/m³"], ["Turun", "±3 MPa, sesaat"], ["±1 MPa, tekanan sisa", "0,55 kg/m³"], ["Dengan blower DHR", "±1 MPa"], ["Dengan nitrogen", "naik lagi"]]],
      mengapa: [
        "<strong>Mengapa HTR tidak perlu ini?</strong> Teras HTR berisi ratusan ton grafit yang menyimpan panas dan dayanya rendah per volume. Panas peluruhan bisa keluar lewat dinding bejana tanpa helium sama sekali. GFR tidak punya grafit dan dayanya jauh lebih rapat.",
        "<strong>Mengapa pengungkungnya kecil?</strong> Makin kecil ruangnya, makin tinggi tekanan setelah helium memenuhinya. Tekanan sisa inilah yang membuat blower DHR masih bisa mendinginkan teras.",
        "<strong>Bukankah helium tidak bereaksi?</strong> Benar, dan itu keuntungannya: tidak ada api natrium, tidak ada uap, dan efek void hampir nol. Masalahnya murni fisika: gas tipis membawa sedikit panas.",
      ],
      sumber: `Sumber: ${GIF} (tidak ada waktu tenggang setelah kehilangan tekanan, laju ±2 MPa/s, blower 70 sampai 10 bar); ${WIKI} (injeksi nitrogen ALLEGRO, bejana pelindung >10 bar). Tekanan sisa ±1 MPa adalah ilustrasi; rapat helium dihitung sebagai gas ideal.`,
    },
    {
      id: "dhr", nama: "Loop DHR", judul: "Tiga loop, masing-masing cukup sendiri",
      ringkas: "Pada ALLEGRO, panas peluruhan dibuang lewat tiga loop DHR yang masing-masing mampu menanggung semuanya. Penukar panasnya diletakkan tinggi di atas teras.",
      keadaan: [
        { n: "Siaga", j: "Saat operasi normal", b: [], x: "siaga", s: [["Loop DHR", "tertutup katup"]],
          t: "Selama blower utama bekerja, loop DHR menunggu." },
        { n: "Alami, tekanan tinggi", j: "Helium beredar sendiri", b: [0], x: "alami", s: [["Tekanan", "7 MPa"], ["Pendorong", "beda rapat helium panas dan dingin"]],
          t: "Helium panas naik dari teras ke penukar panas di atas, menjadi dingin dan berat, lalu turun lagi. Karena tekanannya tinggi, gas cukup rapat untuk membawa panas peluruhan." },
        { n: "Blower, tekanan rendah", j: "Helium perlu didorong", b: [1], x: "blower", s: [["Tekanan", "±1 MPa"], ["Penggerak", "blower DHR"]],
          t: "Setelah tekanan turun, dorongan alami terlalu lemah. Blower DHR yang kecil mendorong helium lewat jalur yang sama." },
        { n: "Air ke kolam", j: "Panas ke pendingin akhir", b: [2], x: "blower air", s: [["Sisi sekunder", "air"], ["Pendingin akhir", "kolam atau udara"]],
          t: "Penukar panas DHR memindahkan panas helium ke air, lalu air membuang panasnya ke kolam atau udara." },
      ],
      bagian: [
        ["teras", "Teras", "Sumber panas peluruhan."],
        ["hx", "Penukar panas DHR", "Helium di satu sisi, air di sisi lain."],
        ["blow", "Blower DHR", "Untuk tekanan rendah."],
        ["air", "Kolam air", "Pendingin akhir."],
      ],
      tabel: ["Siapa yang mendorong helium", [["7 MPa", "sirkulasi alami"], ["±1 MPa", "blower DHR"], ["Pendingin akhir", "air, lalu kolam atau udara"]]],
      mengapa: [
        "<strong>Mengapa penukar panasnya tinggi?</strong> Dorongan sirkulasi alami sebanding dengan beda tinggi antara sumber panas dan tempat pendinginan. Makin tinggi penukar panas, makin kuat dorongannya.",
        "<strong>Mengapa tiga loop masing-masing 100%?</strong> Satu loop bisa sedang diperbaiki dan satu lagi gagal, sementara yang ketiga masih cukup.",
        "<strong>Apakah blower butuh listrik besar?</strong> GIF menyebut rapat gas yang rendah membuat blower bertenaga besar diperlukan pada tekanan rendah. Karena itu blower DHR dipasang pada catu daya darurat.",
      ],
      sumber: `Sumber: ${GIF} (ALLEGRO, 3 loop DHR masing-masing 100%, penukar panas helium-air di atas teras untuk sirkulasi alami, blower bertenaga besar pada tekanan rendah). Kolam sebagai pendingin akhir adalah ilustrasi.`,
    },
    {
      id: "siklus", nama: "Siklus gabungan", judul: "Helium, lalu turbin gas, lalu uap",
      ringkas: "GIF menggambarkan siklus tidak langsung: helium primer, siklus Brayton gas di sekunder, dan siklus uap di tersier, seperti PLTGU yang dipanaskan reaktor.", urut: true,
      keadaan: [
        { n: "Teras", j: "Helium dipanaskan", b: [0], x: "s1", s: [["Suhu", "±400 → 850 °C"]], t: "Helium 7 MPa naik melewati teras karbida." },
        { n: "IHX", j: "Panas ke gas sekunder", b: [1], x: "s1 s2", s: [["Primer", "helium"], ["Sekunder", "gas, belum dicocokkan"]], t: "Helium primer memanaskan gas sekunder tanpa bercampur." },
        { n: "Turbin gas", j: "Gas panas memutar turbin", b: [2], x: "s2 s3", s: [["Siklus", "Brayton tertutup"]], t: "Gas sekunder memutar turbin yang juga memutar kompresor dan generator." },
        { n: "HRSG", j: "Panas buang membuat uap", b: [3], x: "s3 s4", s: [["Seperti", "PLTGU"]], t: "Gas yang keluar turbin masih panas. Panas itu dipakai membuat uap." },
        { n: "Turbin uap", j: "Siklus bawah", b: [4], x: "s4", s: [["Efisiensi total", "±45%, perkiraan"]], t: "Uap memutar turbin kedua. Dua turbin bersama memberi efisiensi lebih tinggi daripada satu siklus uap." },
      ],
      bagian: [
        ["t1", "Teras", "Helium primer."],
        ["t2", "IHX", "Pemisah helium primer dari gas sekunder."],
        ["t3", "Turbin gas", "Siklus Brayton."],
        ["t4", "HRSG", "Generator uap dari panas buang."],
        ["t5", "Turbin uap", "Siklus Rankine."],
      ],
      tabel: ["Rantai energi", [["Primer", "helium, ±400 → 850 °C"], ["IHX", "helium ke gas sekunder"], ["Sekunder", "turbin gas Brayton"], ["Tersier", "HRSG dan turbin uap"], ["Efisiensi", "±45%, perkiraan"]]],
      mengapa: [
        "<strong>Mengapa tidak langsung helium ke turbin gas?</strong> Bisa, dan konsep GFR Jepang (JNC) memakainya. Siklus tidak langsung menjauhkan helium primer dan debu radioaktifnya dari turbin.",
        "<strong>Mengapa tidak langsung ke uap seperti HTR?</strong> Pada 850 °C, turbin gas memakai suhu tinggi lebih baik daripada siklus uap saja. Uap lalu mengambil sisa panasnya.",
        "<strong>Apakah sudah ada PLTN seperti ini?</strong> Belum. Turbin gas dan HRSG sudah lazim di PLTGU, tetapi belum pernah dipasang di belakang reaktor.",
      ],
      sumber: `Sumber: ${GIF} (siklus helium primer, Brayton sekunder, uap tersier; konsep JNC dengan siklus langsung). Efisiensi ±45% dan gas sekunder belum dicocokkan.`,
    },
  ];
})();
