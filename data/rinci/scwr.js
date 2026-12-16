/* Teks dan angka bagian "Cara kerja sistem" untuk SCWR (HPLWR). Bentuk datanya dijelaskan di js/rinci/kerangka.js.
   Suhu lintasan HPLWR dari ingatan atas Schulenberg dkk.; bagian panas dan rapat air dihitung dengan CoolProp. */
(() => {
  const GIF = '<a href="https://www.gen-4.org/generation-iv-criteria-and-technologies/super-critical-water-reactors-scwr">GIF, halaman SCWR</a>';
  RINCI.scwr = [
    {
      id: "tiga", nama: "Teras tiga lintasan", judul: "Tiga lintasan: air dipanaskan bertahap seperti di ketel PLTU",
      ringkas: "Air tidak dipanaskan dari 280 °C ke 500 °C dalam satu kali lewat. Teras dibagi menjadi tiga daerah, dan air diaduk di antara daerah itu.", urut: true,
      keadaan: [
        { n: "Masuk", j: "Air umpan di bawah teras", b: [], x: "masuk", tx: { t: "280 °C", r: "777 kg/m³" }, s: [["Rapat", "777 kg/m³, seperti air PWR"], ["Jalan ke sini", "turun di celah dekat dinding bejana"]],
          t: "Air umpan yang turun di dekat dinding bejana berkumpul di bawah teras. Sifatnya masih seperti air biasa." },
        { n: "Evaporator", j: "Naik di tengah teras", b: [1], x: "masuk eva", tx: { t: "±390 °C", r: "215 kg/m³" }, s: [["Kenaikan suhu", "280 → 390 °C"], ["Bagian panas", "±60%"], ["Yang terjadi", "melewati titik pseudokritis"]],
          t: "Namanya evaporator walaupun tidak ada pendidihan. Di sini air melewati ±385 °C, tempat kapasitas panasnya memuncak, sehingga banyak panas diserap dengan kenaikan suhu kecil." },
        { n: "Pencampur atas", j: "Diaduk sebelum turun", b: [], x: "eva mixa", tx: { t: "±390 °C", r: "rata" }, s: [["Fungsi", "menyamakan suhu antarkanal"]],
          t: "Kanal yang lebih panas dan yang lebih dingin bertemu di ruang ini. Lintasan berikutnya mulai dari suhu yang sama." },
        { n: "Superheater 1", j: "Turun di cincin kedua", b: [2], x: "mixa sh1", tx: { t: "±433 °C", r: "120 kg/m³" }, s: [["Kenaikan suhu", "390 → 433 °C"], ["Bagian panas", "±24%"], ["Arah", "ke bawah"]],
          t: "Air sudah ringan seperti gas. Kapasitas panasnya turun, jadi panas yang sama menaikkan suhu lebih banyak." },
        { n: "Pencampur bawah", j: "Diaduk lagi", b: [], x: "sh1 mixb", tx: { t: "±433 °C", r: "rata" }, s: [["Fungsi", "menyamakan suhu antarkanal"]],
          t: "Pencampuran kedua. Tanpa ini, kanal terpanas di superheater 1 akan menjadi lebih panas lagi di superheater 2." },
        { n: "Superheater 2", j: "Naik di cincin luar", b: [3], x: "mixb sh2 keluar", tx: { t: "500 °C", r: "90 kg/m³" }, s: [["Kenaikan suhu", "433 → 500 °C"], ["Bagian panas", "±16%"], ["Lalu", "langsung ke turbin"]],
          t: "Cincin luar dayanya paling rendah, jadi kenaikan suhu terakhir paling kecil. Dari sini uap keluar bejana dan masuk turbin." },
      ],
      bagian: [
        ["eva", "Evaporator", "52 kluster di tengah teras. Daerah ini paling banyak menghasilkan panas karena airnya masih rapat dan moderasinya baik."],
        ["sh1", "Superheater 1", "52 kluster di cincin kedua, air mengalir ke bawah."],
        ["sh2", "Superheater 2", "52 kluster di cincin luar, air mengalir ke atas lagi."],
        ["mix", "Ruang pencampur", "Satu di atas evaporator, satu di bawah superheater 1."],
        ["masuk", "Air umpan", "Masuk 280 °C, sudah dipanaskan dengan uap ekstraksi turbin."],
        ["keluar", "Uap keluar", "500 °C, kira-kira 24 MPa saat sampai di turbin."],
      ],
      tabel: ["Tiga lintasan", [["Lintasan", "Arah", "Suhu", "Panas"], ["Evaporator", "naik", "280 → 390 °C", "±60%"], ["Superheater 1", "turun", "390 → 433 °C", "±24%"], ["Superheater 2", "naik", "433 → 500 °C", "±16%"]]],
      mengapa: [
        "<strong>Mengapa tidak sekali lewat saja?</strong> Kanal yang dayanya sedikit lebih tinggi akan memanaskan airnya lebih banyak. Air superkritis yang panas jauh lebih ringan, sehingga kanal itu makin sulit dialiri dan makin panas. Dalam satu lintasan 220 °C, selisih kecil ini bisa membawa kelongsong melewati batas ±630 °C.",
        "<strong>Bukankah ini seperti ketel PLTU?</strong> Ya. Ketel batu bara superkritis juga punya bagian penguap dan beberapa pemanas lanjut dengan pencampuran di antaranya. SCWR meminjam cara itu ke dalam teras.",
        "<strong>Apakah semua SCWR begini?</strong> Tidak. SCWR Jepang (Super LWR) memakai satu lintasan naik dengan sebagian air turun dulu lewat batang air. SCWR Kanada memakai pipa tekan, dan tiap kanal memanaskan airnya sekali lewat dari 350 °C sampai 625 °C.",
      ],
      sumber: `Sumber: ${GIF} (pemanasan tiga langkah HPLWR); suhu antarlintasan dan jumlah kluster menurut Schulenberg dkk., ditulis dari ingatan dan belum dicocokkan ke dokumen. Bagian panas dihitung dari entalpi air 25 MPa (CoolProp).`,
    },
    {
      id: "mod", nama: "Kotak moderator", judul: "Kotak moderator: air umpan yang memperlambat neutron",
      ringkas: "Di superheater, pendingin hampir seringan gas. Supaya neutron tetap diperlambat, sebagian air umpan yang rapat dialirkan ke bawah di dalam kotak di tengah perangkat dan di celah antarperangkat.",
      keadaan: [
        { n: "Bawah evaporator", j: "Pendingin masih rapat", b: [1], x: "turun naik", g: { pend: "scaleY(.91)", modr: "scaleY(.91)" }, tx: { rc: "777", rm: "777" }, s: [["Pendingin", "280 °C"], ["Moderasi", "dari pendingin dan kotak"]],
          t: "Di bagian bawah evaporator, air di antara batang sama rapatnya dengan air di kotak. Moderasinya mirip PWR." },
        { n: "Puncak evaporator", j: "Pendingin melewati 385 °C", b: [2], x: "turun naik", g: { pend: "scaleY(.25)", modr: "scaleY(.9)" }, tx: { rc: "215", rm: "±770" }, s: [["Pendingin", "±390 °C"], ["Rapat turun", "hampir 4 kali"]],
          t: "Rapat pendingin turun tajam. Air di kotak tetap rapat karena turun dari atas dalam keadaan dingin." },
        { n: "Superheater", j: "Pendingin seringan gas", b: [3], x: "turun naik", g: { pend: "scaleY(.12)", modr: "scaleY(.9)" }, tx: { rc: "±104", rm: "±770" }, s: [["Pendingin", "±460 °C"], ["Moderasi", "hampir semua dari kotak dan celah"]],
          t: "Pendingin hampir tidak memperlambat neutron. Hampir seluruh moderasi sekarang berasal dari air umpan di kotak dan di celah." },
        { n: "Tanpa kotak", j: "Bila kotak moderator dihapus", b: [3], x: "naik tanpa", g: { pend: "scaleY(.12)", modr: "scaleY(0)" }, tx: { rc: "±104", rm: "0" }, s: [["Neutron", "jauh lebih cepat"], ["Akibat", "butuh pengayaan jauh lebih tinggi"]],
          t: "Spektrum neutron bergeser ke cepat. Ini bukan selalu salah: ada rancangan SCWR neutron cepat yang sengaja dibuat begini, dengan bahan bakar MOX. Tetapi untuk SCWR termal, kotak itu wajib." },
        { n: "Isolasi kotak", j: "Mengapa dinding kotak diisolasi", b: [], x: "turun naik bocor", g: { pend: "scaleY(.12)", modr: "scaleY(.6)" }, tx: { rc: "±104", rm: "turun" }, s: [["Tanpa isolasi", "air kotak ikut memanas"], ["Akibat", "moderasi berkurang"]],
          t: "Bila panas bocor lewat dinding kotak, air moderator memanas dan rapatnya turun. Karena itu kotak dibuat berdinding ganda atau berlapis isolasi." },
      ],
      bagian: [
        ["pend", "Pendingin di antara batang", "Mengalir di sekeliling 40 batang. Rapatnya berubah dari 777 sampai 90 kg/m³ sepanjang jalan."],
        ["modk", "Kotak moderator", "Pipa persegi di tengah perangkat. Air umpan turun di sini dari atas ke bawah teras."],
        ["celah", "Celah antarperangkat", "Air umpan juga turun di sela antarkotak perangkat."],
        ["dinding", "Dinding kotak", "Diberi isolasi supaya panas pendingin tidak bocor ke air moderator."],
        ["batang", "Batang bahan bakar", "Kelongsong baja tahan karat, Ø 8 mm."],
      ],
      tabel: ["Rapat air, kg/m³", [["Air PWR, 15,5 MPa, 327 °C", "661"], ["Air umpan SCWR, 280 °C", "777"], ["SCWR, 390 °C", "215"], ["SCWR, 500 °C", "90"], ["Uap jenuh BWR, 7 MPa", "37"]]],
      mengapa: [
        "<strong>Mengapa air umpan, bukan air berat seperti CANDU?</strong> Air umpan sudah ada dan memang harus masuk ke teras. Dialirkan ke bawah lewat kotak sebelum naik sebagai pendingin, ia bekerja dua kali. SCWR Kanada memilih cara lain: air berat dingin di tangki terpisah.",
        "<strong>Apa hubungannya dengan koefisien void?</strong> Bila pendingin di antara batang makin ringan, moderasi berkurang dan daya turun. Rancangan dibuat supaya efek ini negatif, seperti void pada BWR.",
        "<strong>Mengapa pengayaannya lebih tinggi daripada PWR?</strong> Moderasinya lebih lemah, dan kelongsong baja menyerap neutron lebih banyak daripada Zircaloy.",
      ],
      sumber: `Sumber: ${GIF} (batang air dan celah antarkotak sebagai moderator tambahan). Rapat air dihitung dengan CoolProp. Rapat air moderator di superheater (±770 kg/m³) adalah perkiraan untuk kotak yang terisolasi baik.`,
    },
    {
      id: "lof", nama: "Aliran hilang", judul: "Bila pompa air umpan berhenti: tidak ada sirkulasi untuk diandalkan",
      ringkas: "BWR dan PWR masih punya air yang beredar di dalam loop. SCWR hanya punya aliran sekali lewat dari pompa air umpan ke turbin. Bila pompa berhenti, aliran pendingin harus diciptakan dengan cara lain.", urut: true,
      keadaan: [
        { n: "Normal", j: "Pompa mendorong air melewati teras", b: [0], x: "normal", tx: { p: "25 MPa", q: "100%" }, s: [["Laju", "±1.180 kg/s"], ["Jalan keluar", "ke turbin"]],
          t: "Satu-satunya penggerak aliran adalah pompa air umpan. Air yang masuk sama dengan uap yang keluar." },
        { n: "Pompa berhenti", j: "Aliran turun dalam detik", b: [1], x: "henti", tx: { p: "25 MPa", q: "turun cepat" }, s: [["Daya", "masih penuh sesaat"], ["Kelongsong", "memanas cepat"], ["Sinyal", "aliran rendah → scram"]],
          t: "Uap superkritis di bagian atas teras hanya menyimpan sedikit panas per kilogram. Tanpa aliran, kelongsong memanas dalam hitungan detik. Scram dipicu segera." },
        { n: "ADS membuka", j: "Tekanan turun, air kubah terdorong", b: [2, 3], x: "ads kubah", tx: { p: "turun", q: "dari kubah" }, s: [["Jalan keluar", "katup ke kolam supresi"], ["Pendorong", "air kubah yang mengembang"]],
          t: "Katup pelepas membuka. Saat tekanan turun, air dingin di kubah atas mengembang dan terdorong melewati teras, lalu keluar sebagai uap ke kolam. Kubah bekerja seperti akumulator." },
        { n: "LPCI", j: "Pompa tekanan rendah mengisi bejana", b: [4], x: "ads lpci", tx: { p: "rendah", q: "dari kolam" }, s: [["Sumber air", "kolam supresi"], ["Panas dibuang", "lewat katup ke kolam"]],
          t: "Setelah tekanan cukup rendah, LPCI mengambil air dari kolam dan mengisi bejana. Mulai di sini reaktor didinginkan seperti BWR yang sudah diturunkan tekanannya." },
      ],
      bagian: [
        ["pompa", "Pompa air umpan", "Penggerak satu-satunya saat normal. Diberi cadangan dan roda gila supaya tidak berhenti mendadak."],
        ["kubah", "Kubah atas", "Air umpan 280 °C. Saat tekanan turun, air ini mengembang dan menjadi sumber aliran pertama."],
        ["teras", "Teras", "Perlu aliran terus, bukan level air seperti BWR."],
        ["ads", "Katup pelepas (ADS)", "Membuka jalan keluar ke kolam supresi saat jalur turbin tertutup."],
        ["kolam", "Kolam supresi", "Mengembunkan uap dan menyediakan air untuk LPCI."],
        ["lpci", "LPCI", "Pompa tekanan rendah. Baru berguna setelah tekanan turun."],
      ],
      tabel: ["Urutan perlindungan", [["Normal", "pompa air umpan"], ["Aliran rendah", "scram dalam detik"], ["Jalan keluar", "ADS ke kolam"], ["Sumber aliran pertama", "air kubah yang mengembang"], ["Sumber jangka panjang", "LPCI dari kolam"]]],
      mengapa: [
        "<strong>Mengapa tidak ada level air yang dijaga?</strong> Air superkritis tidak punya permukaan antara cair dan uap. Yang dijaga adalah laju aliran dan suhu kelongsong, bukan ketinggian air.",
        "<strong>Mengapa tidak sirkulasi alami saja?</strong> Di dalam bejana tidak ada loop tertutup: air masuk dari pompa dan keluar ke turbin. Setelah tekanan turun, pendinginnya mirip BWR, tetapi pada detik pertama aliran harus datang dari pompa cadangan, bypass turbin, atau ADS.",
        "<strong>Apa keuntungannya dibanding BWR?</strong> Kelongsong baja tahan suhu lebih tinggi daripada Zircaloy, dan tidak ada krisis didih (DNB) yang harus dihindari. Batasnya adalah suhu kelongsong itu sendiri.",
      ],
      sumber: `Sumber: <a href="https://en.wikipedia.org/wiki/Supercritical_water_reactor">Wikipedia, mengutip Oka 2011</a> (air kubah sebagai akumulator, kriteria hilang aliran dan LOCA); ${GIF}. Urutan waktu adalah ilustrasi, belum dicocokkan ke analisis HPLWR.`,
    },
  ];
})();
