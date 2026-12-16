/* Teks dan angka bagian "Cara kerja sistem" untuk LFR (BREST-OD-300). Bentuk datanya dijelaskan di js/rinci/kerangka.js.
   Rapat timbal dari korelasi OECD/NEA; beda tinggi permukaan dan urutan waktu adalah ilustrasi. */
(() => {
  const GIF = '<a href="https://www.gen-4.org/generation-iv-criteria-and-technologies/lead-fast-reactors-lfr">GIF, halaman LFR</a>';
  const WIKI = '<a href="https://en.wikipedia.org/wiki/BREST_(reactor)">Wikipedia, BREST</a>';
  RINCI.lfr = [
    {
      id: "level", nama: "Beda tinggi permukaan", judul: "Pompa mengangkat, gravitasi mendorong",
      ringkas: "Di BREST, pompa tidak mendorong timbal lewat pipa tertutup. Pompa mengangkat timbal ke kolam dingin yang permukaannya lebih tinggi, lalu beratnya sendiri mendorongnya lewat teras.", urut: true,
      keadaan: [
        { n: "Normal", j: "Kolam dingin lebih tinggi", b: [2], x: "alir pompa", g: { dingin: "scaleY(.946)", panas: "scaleY(.73)" }, tx: { dh: "Δh besar" }, s: [["Pompa", "mengangkat timbal dari generator uap"], ["Dorongan", "berat kolom timbal setinggi Δh"]],
          t: "Timbal yang keluar dari generator uap diangkat pompa ke kolam dingin. Permukaan kolam dingin lebih tinggi daripada ruang panas di atas teras, jadi timbal mengalir turun ke bawah teras lalu naik melewatinya." },
        { n: "Pompa berhenti", j: "Beda tinggi menyusut", b: [], x: "alir henti", g: { dingin: "scaleY(.865)", panas: "scaleY(.811)" }, tx: { dh: "Δh mengecil" }, s: [["Waktu", "detik"], ["Aliran", "masih jalan sebentar"]],
          t: "Tanpa pompa, timbal dari kolam dingin terus turun lewat teras sampai kedua permukaan hampir sama. Aliran melambat perlahan, tidak berhenti mendadak." },
        { n: "Sirkulasi alami", j: "Timbal panas lebih ringan", b: [2, 3], x: "alir alami henti", g: { dingin: "scaleY(.838)", panas: "scaleY(.838)" }, tx: { dh: "Δh ≈ 0" }, s: [["Rapat 420 °C", "10.554 kg/m³"], ["Rapat 540 °C", "10.401 kg/m³"], ["Selisih", "±1,5%"]],
          t: "Kolom timbal panas di atas teras sedikit lebih ringan daripada timbal dingin di sisi luar. Selisih kecil itu, dikali tinggi kolam dan rapat timbal yang besar, cukup untuk membawa panas peluruhan." },
        { n: "Pendingin udara", j: "Panas keluar tanpa listrik", b: [], x: "alir alami henti udara", g: { dingin: "scaleY(.838)", panas: "scaleY(.838)" }, tx: { dh: "Δh ≈ 0" }, s: [["Pendingin akhir", "udara luar"], ["Penggerak", "konveksi alami"]],
          t: "Penukar panas darurat yang terendam di timbal memindahkan panas ke udara yang naik lewat cerobong. Seluruh rantai pendinginan bekerja tanpa pompa." },
      ],
      bagian: [
        ["dingin", "Kolam dingin", "Timbal 420 °C. Permukaannya lebih tinggi saat pompa bekerja."],
        ["panas", "Ruang panas di atas teras", "Timbal 540 °C yang baru keluar dari teras."],
        ["teras", "Teras", "Timbal naik di antara pin, kecepatannya dijaga di bawah ±2 m/s."],
        ["sg", "Generator uap", "Timbal mengalir turun di luar tabung, air dan uap di dalam tabung."],
        ["pompa", "Pompa", "Mengangkat timbal dari bawah generator uap ke kolam dingin."],
        ["udara", "Pendingin udara darurat", "Bekerja dengan konveksi alami."],
      ],
      tabel: ["Rapat timbal, kg/m³", [["Padat, tepat di titik beku 327 °C", "±11.340"], ["Cair, 327 °C", "10.673"], ["Masuk teras, 420 °C", "10.554"], ["Keluar teras, 540 °C", "10.401"], ["Air PWR, 310 °C", "705"]]],
      mengapa: [
        "<strong>Mengapa tidak dipompa lewat pipa seperti PWR?</strong> Timbal sangat berat. Pipa panjang berisi timbal butuh penyangga besar dan tahan gempa. Dengan pompa yang hanya mengangkat timbal sedikit, semua aliran tetap di dalam satu kolam.",
        "<strong>Mengapa aliran tidak berhenti mendadak saat pompa mati?</strong> Massa timbal di kolam sangat besar dan Δh baru hilang setelah sebagian timbal turun lewat teras. Ini memberi waktu bagi batang kendali dan sirkulasi alami.",
        "<strong>Bukankah natrium juga bisa sirkulasi alami?</strong> Bisa, dan BN-800 juga memakainya. Bedanya, timbal punya jarak sekitar 1.200 °C ke titik didih, jadi tidak ada risiko pendingin mendidih saat aliran lambat.",
      ],
      sumber: `Sumber: ${GIF} (pembuangan panas peluruhan sirkulasi alami sebagai ciri LFR). Pompa yang mengangkat timbal ke kolam dingin dan besar Δh menurut uraian BREST yang diingat, belum dicocokkan. Rapat timbal dari korelasi OECD/NEA (Handbook Lead-Bismuth 2015).`,
    },
    {
      id: "beku", nama: "Menjaga tetap cair", judul: "Timbal membeku pada 327 °C",
      ringkas: "Bahaya utama timbal bukan mendidih, tetapi membeku. Semua yang menyentuhnya, termasuk air umpan di tabung generator uap, dijaga di atas 327 °C.",
      keadaan: [
        { n: "Operasi", j: "Jauh di atas titik beku", b: [2], x: "aman", g: { pen: "translateX(272px)" }, tx: { t: "420 °C" }, s: [["Timbal terdingin", "420 °C, masuk teras"], ["Jarak ke titik beku", "±93 °C"]],
          t: "Bagian timbal yang paling dingin ada di bawah generator uap, sekitar 420 °C. Masih ada jarak, tetapi tidak sebesar jarak ke titik didih." },
        { n: "Air umpan 340 °C", j: "Dinding tabung paling dingin", b: [1], x: "aman", g: { pen: "translateX(144px)" }, tx: { t: "340 °C" }, s: [["Air umpan", "340 °C"], ["Jarak ke titik beku", "13 °C"]],
          t: "Permukaan tabung tempat air umpan masuk adalah titik terdingin yang disentuh timbal. Karena itu air umpan dipanaskan sampai 340 °C, jauh lebih panas daripada air umpan PWR (±225 °C)." },
        { n: "Air terlalu dingin", j: "Kerak timbal tumbuh", b: [0], x: "kerak", g: { pen: "translateX(80px)" }, tx: { t: "< 327 °C" }, s: [["Akibat", "timbal padat menempel di tabung"], ["Bahaya", "aliran tersumbat, perpindahan panas turun"]],
          t: "Bila air umpan terlalu dingin, timbal membeku di permukaan tabung. Lapisan padat ini menyumbat celah aliran dan bisa memberi tegangan pada tabung." },
        { n: "Bocor ke beton", j: "Membeku menjadi sumbat", b: [0], x: "aman segel", g: { pen: "translateX(0px)" }, tx: { t: "beton dingin" }, s: [["Beton", "jauh di bawah 327 °C"], ["Hasil", "retakan tersumbat sendiri"]],
          t: "Sifat yang sama justru menguntungkan bila bejana retak. Timbal yang merembes ke beton yang dingin langsung membeku dan menyumbat jalan keluarnya." },
      ],
      bagian: [
        ["skala", "Skala suhu", "Dari 250 °C sampai 600 °C. Titik beku timbal 327 °C ditandai garis biru."],
        ["tabung", "Tabung generator uap", "Air di dalam, timbal di luar."],
        ["kerak", "Kerak timbal padat", "Tumbuh bila dinding tabung lebih dingin daripada 327 °C."],
        ["dinding", "Pelapis baja dan beton", "Beton di balik pelapis jauh lebih dingin daripada timbal."],
      ],
      tabel: ["Suhu penting", [["Titik beku timbal", "327 °C"], ["Air umpan", "340 °C"], ["Timbal masuk teras", "420 °C"], ["Timbal keluar teras", "540 °C"], ["Titik didih timbal", "±1.750 °C"]]],
      mengapa: [
        "<strong>Bagaimana timbal dicairkan pertama kali?</strong> Sebelum diisi, bejana dan timbal dipanaskan dari luar di atas 327 °C. Selama reaktor padam lama, panas peluruhan dan pemanas tambahan harus menjaga kolam tetap cair.",
        "<strong>Mengapa kapal selam memakai timbal-bismut?</strong> Campuran timbal-bismut membeku pada 125 °C, jauh lebih mudah dijaga tetap cair. Kekurangannya, bismut menghasilkan polonium-210 yang sangat radioaktif.",
        "<strong>Apa hubungannya dengan uap superkritis?</strong> Air umpan 340 °C dan uap 505 °C cocok dengan siklus uap superkritis. Suhu air umpan yang tinggi menguntungkan efisiensi, tetapi juga memang diperlukan supaya timbal tidak membeku.",
      ],
      sumber: `Sumber: ${GIF} (titik leleh 327 °C dan titik didih timbal); ${WIKI} (angka 340 °C, kemungkinan air umpan). Suhu masuk teras 420 °C dari ingatan, belum dicocokkan. Polonium dan titik beku timbal-bismut: World Nuclear Association.`,
    },
    {
      id: "uap", nama: "Tabung pecah", judul: "Bila air bertekanan tinggi masuk ke kolam timbal",
      ringkas: "Tanpa loop perantara, air 24,5 MPa hanya dipisahkan dinding tabung dari timbal primer. Bila tabung pecah, yang terjadi adalah gelembung uap, bukan reaksi kimia seperti natrium dan air.", urut: true,
      keadaan: [
        { n: "Normal", j: "Air di dalam tabung", b: [], x: "normal", tx: { p: "±0,1 MPa" }, s: [["Air", "24,5 MPa"], ["Timbal", "hampir tanpa tekanan"]],
          t: "Beda tekanan antara air di dalam tabung dan timbal di luarnya lebih dari 200 kali." },
        { n: "Tabung pecah", j: "Air menyembur dan menguap", b: [2], x: "pecah", tx: { p: "±0,1 MPa" }, s: [["Air", "langsung menjadi uap"], ["Reaksi kimia", "tidak hebat"]],
          t: "Air yang keluar langsung menguap di timbal 500 °C. Timbal tidak terbakar dan tidak menghasilkan hidrogen dalam jumlah besar seperti natrium." },
        { n: "Gelembung naik", j: "Uap menuju ruang gas", b: [2], x: "pecah naik", tx: { p: "naik" }, s: [["Pendorong", "timbal 10 kali lebih rapat daripada air"], ["Arah", "ke permukaan, menjauhi teras"]],
          t: "Gelembung naik cepat karena timbal sangat berat. Generator uap ditempatkan sehingga gelembung naik ke ruang gas sebelum timbal kembali ke teras." },
        { n: "Isolasi", j: "Loop ditutup, uap dibuang", b: [3], x: "tutup lepas", tx: { p: "dibuang" }, s: [["Loop rusak", "diisolasi"], ["Pendinginan", "lewat loop lain"]],
          t: "Katup air umpan dan uap pada loop itu ditutup. Uap di ruang gas dibuang lewat katup pelepas supaya tekanan tidak menumpuk." },
        { n: "Bila ke teras", j: "Gelembung terbawa aliran", b: [4], x: "teras", tx: { p: "±0,1 MPa" }, s: [["Akibat", "reaktivitas berubah"], ["Dicegah dengan", "tata letak dan pemisah gelembung"]],
          t: "Gelembung yang terbawa aliran sampai ke teras mengganti timbal dengan uap. Pada teras cepat ini bisa menambah reaktivitas, jadi rancangan berusaha agar gelembung tidak pernah sampai ke sana." },
      ],
      bagian: [
        ["kolam", "Kolam timbal", "Hampir tanpa tekanan."],
        ["sg", "Tabung generator uap", "Air 24,5 MPa di dalam."],
        ["gas", "Ruang gas", "Tempat gelembung uap berkumpul."],
        ["katup", "Katup pelepas", "Membuang uap supaya tekanan gas tidak naik."],
        ["teras", "Teras", "Harus dijauhkan dari gelembung."],
      ],
      tabel: ["Bila air bertemu pendingin", [["Pendingin", "Yang terjadi"], ["Natrium", "reaksi hebat, hidrogen, butuh loop perantara"], ["Timbal", "uap dan tekanan, tanpa reaksi hebat"], ["Akibat untuk timbal", "loop perantara dihapus"], ["Yang dijaga", "gelembung tidak ke teras"]]],
      mengapa: [
        "<strong>Mengapa ini membuat LFR lebih murah?</strong> Satu loop natrium perantara berarti satu set pompa, penukar panas, pipa, dan sistem deteksi kebocoran. Menghapusnya mengurangi biaya dan jumlah komponen.",
        "<strong>Apakah timbal sama sekali tidak bereaksi?</strong> Air dan uap bisa mengoksidasi timbal, membentuk timbal oksida. Ini justru dimanfaatkan: kadar oksigen di timbal diatur supaya baja dilindungi lapisan oksida tipis.",
        "<strong>Apakah gelembung uap berbahaya untuk teras?</strong> Bisa, karena itu tata letak generator uap dan arah aliran dibuat supaya gelembung naik ke permukaan dulu. Besar efek void pada BREST belum dicocokkan.",
      ],
      sumber: `Sumber: ${GIF} (timbal tidak bereaksi hebat dengan air, memungkinkan generator uap di dalam bejana); ${WIKI}. Urutan waktu adalah ilustrasi, belum dicocokkan ke analisis keselamatan BREST.`,
    },
  ];
})();
