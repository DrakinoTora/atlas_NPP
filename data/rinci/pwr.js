/* Teks dan angka bagian "Cara kerja sistem" untuk PWR. Bentuk datanya dijelaskan di js/rinci/kerangka.js.
   Batas kerja berasal dari manual pelatihan NRC untuk Westinghouse 4-loop; nilai psig dibulatkan ke MPa absolut. */
RINCI.pwr = [
  {
    id: "prz", nama: "Pressurizer", judul: "Pressurizer: mengatur tekanan dengan gelembung uap",
    ringkas: "Seluruh sistem primer penuh air, kecuali bagian atas bejana ini. Tekanan satu loop diatur dengan menambah atau mengembunkan uap di sana.",
    keadaan: [
      { n: "Tunak", j: "Tunak pada 15,5 MPa", v: 15.5, b: [4], x: "prop", s: [["Isi", "60% air, 40% uap"], ["Pemanas proporsional", "menyala sebagian waktu"], ["Semprotan", "hanya bypass"]],
        t: "Air dan uap sama-sama jenuh pada ±345 °C. Pemanas menyala sebentar dalam tiap selang 10 detik, cukup untuk mengganti panas yang hilang ke ruangan dan yang diambil aliran bypass." },
      { n: "Insurge", j: "Insurge: air primer memuai masuk", v: 15.8, b: [5], x: "insurge semprot", g: { air: "scaleY(1.2)" }, tx: { p: "15,8 MPa", t: "346 °C" }, s: [["Pemicu", "beban turbin turun"], ["Level", "naik"], ["Semprotan", "terbuka sebagian"]],
        t: "Suhu primer naik, air memuai dan terdorong lewat surge line. Uap termampatkan sehingga tekanan naik, sebagian uap mengembun sendiri, lalu semprotan mengembunkan lebih banyak." },
      { n: "Outsurge", j: "Outsurge: air primer menyusut keluar", v: 15.2, b: [3], x: "outsurge prop cad flash", g: { air: "scaleY(.8)" }, tx: { p: "15,2 MPa", t: "343 °C" }, s: [["Pemicu", "beban turbin naik"], ["Level", "turun"], ["Pemanas", "semua menyala, 1.794 kW"]],
        t: "Air meninggalkan pressurizer dan uap mengembang, jadi tekanan turun. Air jenuh langsung mendidih sendiri (flashing) dan menahan penurunan itu, sementara pemanas cadangan mengembalikan tekanan." },
      { n: "Semprot penuh", j: "Semprotan terbuka penuh", v: 16.1, b: [6], x: "insurge semprot semprotPenuh", g: { air: "scaleY(1.24)" }, tx: { p: "16,1 MPa", t: "348 °C" }, s: [["Laju semprot", "53 L/s (dua katup)"], ["Pendorong", "beda tekanan kaki dingin–panas"], ["Pompa khusus", "tidak ada"]],
        t: "Air ±293 °C disebar menjadi tetesan halus. Permukaannya luas, jadi uap mengembun cepat. Laju ini dipilih agar penurunan beban mendadak 10% tidak sampai membuka PORV." },
      { n: "PORV", j: "PORV membuka", v: 16.3, b: [7], x: "insurge semprot semprotPenuh porv", g: { air: "scaleY(1.27)" }, tx: { p: "16,3 MPa", t: "349 °C" }, s: [["Laju per katup", "26 kg/s"], ["Uap dibuang ke", "air PRT"], ["Katup blok", "terbuka, siap menutup"]],
        t: "Dua katup bertenaga udara membuang uap ke tangki relief. Tujuannya menjaga tekanan tetap di bawah batas trip. Pembukaan PORV perlu dua sinyal tekanan dari pengukur berbeda, supaya satu pengukur rusak tidak membuatnya terbuka." },
      { n: "Katup pengaman", j: "Katup pengaman membuka", v: 17.3, b: [9], x: "insurge porv aman", g: { air: "scaleY(1.3)" }, tx: { p: "17,3 MPa", t: "354 °C" }, s: [["Laju per katup", "53 kg/s"], ["Penggerak", "pegas, tanpa listrik"], ["Reaktor", "sudah trip di 16,5 MPa"]],
        t: "Tiga katup pegas membuka sendiri dan tidak bisa diblok operator. Inilah batas terakhir agar tekanan tidak melewati 110% tekanan desain." },
    ],
    bagian: [
      ["uap", "Ruang uap", "±20 m³ uap jenuh. Uap bisa dimampatkan, air hampir tidak. Tanpa bantalan ini, perubahan suhu kecil saja akan mengubah tekanan sangat besar."],
      ["air", "Air jenuh", "±31 m³. Berada tepat di titik didih, jadi setiap penurunan tekanan langsung menghasilkan uap baru. Volumenya cukup agar pemanas tidak tersingkap saat beban naik mendadak 10%."],
      ["heat", "Pemanas listrik", "78 batang celup. 18 batang proporsional (414 kW) mengatur halus, 60 batang cadangan (1.380 kW) hanya menyala penuh atau mati. Kelompok ini juga yang menaikkan tekanan saat start, ±30 °C per jam."],
      ["spr", "Semprotan", "Diambil dari dua kaki dingin dengan ujung pipa berbentuk sendok, sehingga kecepatan aliran loop ikut mendorong. Aliran bypass kecil terus mengalir supaya nosel tidak terkejut suhu dan kadar boron pressurizer sama dengan loop."],
      ["surge", "Surge line", "Pipa Ø 36 cm ke satu kaki panas. Dibuat besar agar tekanan di loop dan di pressurizer hampir sama walaupun air masuk deras."],
      ["porv", "PORV dan katup blok", "PORV yang macet terbuka sama dengan kebocoran kecil di puncak pressurizer. Karena itu ada katup blok di depannya. Kegagalan menyadari PORV macet adalah inti kecelakaan TMI-2."],
      ["sv", "Katup pengaman", "Dudukannya direndam kantong air (loop seal) agar uap dan hidrogen tidak merembes. Saat membuka, air itu terlempar dulu, jadi pipanya diberi penangkap air."],
      ["prt", "Tangki relief (PRT)", "51 m³, tiga perempat berisi air. Uap keluar lewat pipa berlubang di dasar sehingga mengembun. Tidak dirancang untuk buangan terus-menerus; bila penuh, cakram pecahnya terbuka ke pengungkung."],
      ["hl", "Kaki panas", "±327 °C, lebih dingin daripada pressurizer. Selisih 18 °C inilah yang menjaga gelembung uap tetap di pressurizer dan tidak muncul di loop."],
      ["cl", "Kaki dingin", "±293 °C dan tekanannya sedikit lebih tinggi daripada kaki panas, karena berada tepat setelah pompa."],
    ],
    tabel: ["Tangga tekanan", [
      ["12,6 MPa", "Injeksi keselamatan (SI) menyala"], ["13,0 MPa", "Trip tekanan rendah"], ["15,3 MPa", "Semua pemanas cadangan menyala"], ["15,4 MPa", "Pemanas proporsional 100%"], ["15,5 MPa", "Titik atur"],
      ["15,7 MPa", "Semprotan mulai membuka"], ["16,0 MPa", "Semprotan terbuka penuh"], ["16,2 MPa", "PORV membuka"], ["16,5 MPa", "Trip tekanan tinggi"], ["17,2 MPa", "Katup pengaman membuka"]]],
    mengapa: [
      "<strong>Mengapa pressurizer harus lebih panas daripada loop?</strong> Uap hanya stabil di tempat yang airnya berada di titik didih. Dengan menjaga pressurizer pada 345 °C dan kaki panas pada 327 °C, satu-satunya permukaan bebas ada di sini.",
      "<strong>Mengapa respons pertamanya tidak perlu kendali?</strong> Saat tekanan turun, air jenuh mendidih. Saat naik, uap mengembun. Kedua proses berjalan seketika karena sifat campuran jenuh; pemanas dan semprotan hanya merapikan sisanya.",
      "<strong>Apakah level pressurizer menunjukkan isi reaktor?</strong> Hanya bila loop tidak mendidih. Bila uap terbentuk di loop, air terdorong ke pressurizer dan level justru naik saat air reaktor berkurang. Operator TMI-2 terkecoh oleh hal ini.",
    ],
    sumber: 'Sumber: NRC Westinghouse Technology Systems Manual <a href="https://www.nrc.gov/docs/ML1122/ML11223A287.pdf">bab 10.2</a> dan <a href="https://www.nrc.gov/docs/ML1122/ML11223A213.pdf">bab 3.2</a>. Level dan tekanan tiap keadaan adalah contoh; pengendali asli juga memperhitungkan lama dan laju perubahan.',
  },
  {
    id: "eccs", nama: "ECCS", judul: "ECCS: empat sistem untuk empat rentang tekanan",
    ringkas: "Pompa hanya bisa mengisi bila tekanannya melebihi tekanan reaktor. Karena ukuran kebocoran menentukan seberapa cepat tekanan turun, PWR memakai beberapa sistem bertingkat.",
    keadaan: [
      { n: "Siaga", j: "Siaga saat reaktor beroperasi", v: 15.5, g: { sump: "scaleY(0)" }, s: [["Pompa", "mati, pipa terisi air"], ["RWST", "1.620 m³, 2.000–2.500 ppm boron"], ["Akumulator", "ditahan katup searah"]],
        t: "Katup dari RWST ke pompa SI dan RHR sudah terbuka. Tekanan primer menahan katup searah tetap tertutup, jadi tidak ada air yang masuk." },
      { n: "Sinyal SI", j: "Sinyal SI: semua pompa menyala", v: 12.5, b: [0], x: "brk rw hh hhin si minsi rh minrh", g: { sump: "scaleY(.15)" }, tx: { p: "12,5 MPa" }, s: [["HHSI", "mengisi"], ["SI dan RHR", "sirkulasi minimum"], ["Diesel", "ikut menyala"]],
        t: "Pompa pengisian pindah hisapan dari VCT ke RWST dan langsung mengisi. Pompa SI dan RHR sudah berputar, tetapi tekanannya belum cukup, jadi airnya diputar balik agar pompa tidak kepanasan." },
      { n: "Bocor kecil", j: "Kebocoran kecil, 8 MPa", v: 8, b: [0, 1], x: "brk rw hh hhin si siin rh minrh", g: { sump: "scaleY(.35)", rwst: "scaleY(.85)", lev: "scaleY(.82)" }, tx: { p: "8,0 MPa", rwst: "berkurang" }, s: [["HHSI dan SI", "mengisi"], ["Akumulator", "belum"], ["Panas dibuang lewat", "generator uap"]],
        t: "Kebocoran sampai setara Ø 15 cm tidak langsung menjatuhkan tekanan. Pompa tekanan tinggi dan menengah mengganti air yang hilang, sementara generator uap masih membantu membuang panas." },
      { n: "Bocor besar", j: "Kebocoran besar, tekanan jatuh", v: 0.3, b: [0, 1, 2, 3], x: "brk rw hh hhin si siin acc rh rhin", g: { sump: "scaleY(.6)", rwst: "scaleY(.65)", acc: "scaleY(.25)", lev: "scaleY(.4)" }, tx: { p: "0,3 MPa", rwst: "berkurang" }, s: [["Akumulator", "habis dalam hitungan detik"], ["RHR", "laju terbesar"], ["Target", "kelongsong ≤ 1.204 °C"]],
        t: "Nitrogen mendorong isi akumulator masuk tanpa menunggu listrik. Air mengisi dasar bejana (refill), lalu pompa RHR menaikkan air menutupi teras (reflood). Satu akumulator dianggap terbuang lewat pipa yang putus." },
      { n: "Resirkulasi", j: "Resirkulasi dari sump ke kaki dingin", v: 0.3, b: [4], x: "brk rs rh rhin pig hh hhin si siin", g: { sump: "none", rwst: "scaleY(.3)", acc: "scaleY(0)", lev: "scaleY(.75)" }, tx: { p: "0,3 MPa", rwst: "tersisa" }, s: [["Pemicu", "RWST 48%"], ["Sumber air", "sump pengungkung"], ["Panas dibuang lewat", "penukar panas RHR"]],
        t: "RWST hampir habis, jadi RHR menghisap air yang sudah tumpah di dasar pengungkung. Bila tekanan reaktor masih tinggi, RHR memasok pompa SI dan HHSI dari belakang (susunan piggyback)." },
      { n: "Kaki panas", j: "Resirkulasi ke kaki panas, ±24 jam", v: 0.3, b: [5], x: "brk rs rh pig si hot hh hhin", g: { sump: "none", rwst: "scaleY(.3)", acc: "scaleY(0)", lev: "scaleY(.85)" }, tx: { p: "0,3 MPa", rwst: "tersisa" }, s: [["Arah di teras", "dibalik, atas ke bawah"], ["Mencegah", "boron mengendap"], ["HHSI", "tetap ke kaki dingin"]],
        t: "Bila yang putus kaki dingin, air injeksi hanya mengimbangi pendidihan dan boron makin pekat di teras. Dengan masuk dari kaki panas, air membilas teras dan menghentikan pendidihan." },
    ],
    bagian: [
      ["rwst", "RWST", "Tangki air pengisian bahan bakar. Cadangan ini harus cukup untuk tahap injeksi dan sekaligus membuat genangan sump cukup dalam bagi pompa RHR."],
      ["hh", "Pompa pengisian (HHSI)", "Dua pompa yang sehari-hari dipakai CVCS. Mampu mendorong sampai 18,5 MPa, lebih tinggi daripada katup pengaman, tetapi lajunya kecil: 9,5 L/s per pompa."],
      ["si", "Pompa SI", "Dua pompa tekanan menengah. Mulai mengisi di bawah 10,6 MPa dengan laju rancangan 27 L/s per pompa."],
      ["acc", "Akumulator", "Empat tangki, satu per kaki dingin, masing-masing ±25 m³ air borat di bawah nitrogen 4,2–4,6 MPa. Tidak perlu sinyal, listrik, atau operator."],
      ["rh", "Pompa RHR", "Dua pompa tekanan rendah berlaju besar. Baru mengisi di bawah ±1,5 MPa, dengan laju sampai ribuan galon per menit."],
      ["hx", "Penukar panas RHR", "Tidak didinginkan selama injeksi. Pada tahap resirkulasi, penukar panas inilah yang mengeluarkan panas peluruhan dari pengungkung."],
      ["sump", "Sump pengungkung", "Menampung air primer dan air injeksi yang tumpah. Saringannya harus menahan serpihan isolasi agar pompa tidak tersumbat."],
      ["rpv", "Bejana dan teras", "Air injeksi dari kaki dingin turun lewat celah di tepi bejana, lalu naik dari bawah ke teras."],
      ["ctmt", "Pengungkung", "Menahan uap dan air. Semprotan pengungkung juga mengambil air dari RWST sampai levelnya 17%."],
    ],
    tabel: ["Siapa mengisi pada tekanan berapa", [
      ["< 18,5 MPa", "Pompa pengisian (HHSI), setelah sinyal SI 12,6 MPa"], ["< 10,6 MPa", "Pompa SI"], ["< 4,2–4,6 MPa", "Akumulator"], ["< ±1,5 MPa", "Pompa RHR"], ["RWST 48%", "Pindah ke resirkulasi sump"], ["±24 jam", "Pindah ke kaki panas"]]],
    mengapa: [
      "<strong>Mengapa tidak satu pompa saja?</strong> Pompa bertekanan tinggi berlaju besar akan butuh motor sangat besar. Kebocoran kecil perlu tekanan tinggi tetapi sedikit air; kebocoran besar perlu banyak air tetapi tekanannya sudah hilang. Dua jenis pompa lebih masuk akal.",
      "<strong>Mengapa airnya mengandung boron?</strong> Air injeksi dingin menaikkan reaktivitas. Boron menjaga teras tetap padam, termasuk saat pipa uap putus dan reaktor mendingin terlalu cepat.",
      "<strong>Mengapa semuanya dua jalur?</strong> Syaratnya, teras tetap terlindungi walaupun satu komponen gagal dan listrik luar hilang bersamaan. Tiap jalur punya diesel sendiri.",
    ],
    sumber: 'Sumber: NRC Westinghouse Technology Systems Manual <a href="https://www.nrc.gov/docs/ml1122/ML11223A220.pdf">bab 5.2</a>. Angka milik PLTN rujukan manual itu; Seabrook bisa sedikit berbeda. Ketinggian air di gambar hanya ilustrasi.',
  },
  {
    id: "sg", nama: "Generator uap", judul: "Generator uap: ketel dengan sirkulasi alami",
    ringkas: "Air sekunder berputar 3–5 kali sebelum seluruhnya menjadi uap. Putaran itu berjalan tanpa pompa, dan itulah sebabnya pembacaan levelnya bisa menipu.",
    keadaan: [
      { n: "Tunak", j: "Tunak pada daya penuh", b: [0, 1], s: [["Level", "sesuai program"], ["Aliran downcomer", "3–5 × air umpan"], ["Kelembapan uap", "< 0,25%"]],
        t: "Air di celah tepi (downcomer) lebih rapat daripada campuran air–uap di antara tabung. Selisih berat itu mendorong air turun di tepi dan naik di tengah." },
      { n: "Beban naik", j: "Swell: level naik padahal isi berkurang", x: "swell", b: [2], g: { lev: "translateY(-26px)" }, tx: { lvl: "62% ↑", uap: "tekanan uap turun" }, s: [["Aliran uap", "naik"], ["Tekanan SG", "turun"], ["Massa air", "berkurang"]],
        t: "Turbin menarik lebih banyak uap, tekanan turun, dan gelembung mengembang. Campuran di tabung mendorong air ke downcomer sehingga level terukur naik. Bila kendali hanya melihat level, air umpan akan dikurangi pada saat yang salah." },
      { n: "Beban turun", j: "Shrink: level turun padahal isi cukup", b: [3], g: { lev: "translateY(34px)" }, tx: { lvl: "36% ↓", uap: "tekanan uap naik" }, s: [["Aliran uap", "turun"], ["Tekanan SG", "naik"], ["Massa air", "hampir tetap"]],
        t: "Tekanan naik, gelembung menciut, dan air downcomer mengisi ruang yang ditinggalkan. Level terukur jatuh beberapa saat, lalu kembali ketika pendidihan pulih." },
      { n: "Umpan hilang", j: "Air umpan hilang, AFW menyala", x: "noair afw", b: [4], g: { lev: "translateY(84px)" }, tx: { lvl: "15% ↓", uap: "uap dibuang ke kondensor/udara" }, s: [["Reaktor", "trip karena level rendah"], ["AFW", "pompa listrik + pompa uap"], ["Beban panas", "tinggal panas peluruhan"]],
        t: "Selama tabung masih terendam, generator uap tetap membuang panas peluruhan. Air umpan bantu datang dari tangki khusus dengan pompa motor dan pompa turbin uap, jadi masih ada yang bekerja walaupun listrik padam." },
    ],
    bagian: [
      ["prim", "Sisi primer", "Air 327 °C masuk separuh kiri kotak air di bawah pelat tabung, naik dan turun di dalam tabung U, lalu keluar pada ±293 °C."],
      ["bundle", "Berkas tabung U", "Ribuan tabung Inconel Ø ±2 cm dengan dinding ±1 mm. Dinding ini memisahkan air radioaktif dari uap turbin."],
      ["down", "Downcomer", "Celah antara selubung berkas tabung dan dinding bejana. Air umpan bercampur di sini dengan air yang dipisahkan separator."],
      ["feed", "Cincin air umpan", "Pipa melingkar yang menyebarkan air umpan merata ke downcomer, supaya dinding dan tabung tidak terkena air dingin setempat."],
      ["sep", "Separator sudu pusar", "Sudu diam memutar campuran. Air yang berat terlempar ke tepi dan kembali ke downcomer, uap naik di tengah."],
      ["dry", "Pengering chevron", "Uap dipaksa berbelok tajam. Tetes air tidak sempat berbelok, menempel di pelat, lalu menetes kembali."],
      ["lvl", "Pengukur level", "Mengukur tinggi air di downcomer, bukan di antara tabung. Karena itu kendali air umpan memakai tiga sinyal: level, aliran uap, dan aliran air umpan."],
      ["afw", "Air umpan bantu (AFW)", "Dua jalur, masing-masing punya satu pompa motor dan satu pompa turbin uap. Dua jenis tenaga dipakai agar satu penyebab tidak mematikan semuanya."],
      ["out", "Jalur uap utama", "Satu katup isolasi per generator uap. Ditutup bila pipa uap putus atau tabung bocor."],
      ["shell", "Bejana", "Tinggi ±20,6 m. Bagian atas lebih lebar untuk memuat separator dan pengering."],
    ],
    tabel: ["Yang terbaca dan yang terjadi", [
      ["Sirkulasi", "campuran naik di berkas tabung, air turun di downcomer"], ["Pemisahan", "separator dulu, lalu pengering"], ["Swell", "uap ditarik lebih banyak → level naik sesaat"], ["Shrink", "uap ditarik lebih sedikit → level turun sesaat"], ["Umpan hilang", "level turun sungguhan → trip dan AFW"]]],
    mengapa: [
      "<strong>Mengapa air harus berputar berkali-kali?</strong> Kecepatan aliran yang tinggi menjaga tabung tetap basah dan mencegah kotoran mengendap di atas pelat tabung, tempat korosi biasanya mulai.",
      "<strong>Mengapa uap harus sangat kering?</strong> Tetes air menghantam sudu turbin dengan kecepatan tinggi dan mengikisnya.",
      "<strong>Kapan shrink dan swell paling berbahaya?</strong> Pada daya rendah, saat start. Air umpan dingin yang ditambah terlalu cepat ikut menciutkan gelembung, sehingga menambah air justru menurunkan level.",
    ],
    sumber: 'Sumber: NRC Westinghouse Technology Systems Manual <a href="https://www.nrc.gov/docs/ML1122/ML11223A213.pdf">bab 3.2</a>; Nuclear Engineering Handbook bab 2 (AFW). Persentase level di gambar hanya ilustrasi.',
  },
  {
    id: "crdm", nama: "Penggerak batang", judul: "CRDM: menaikkan batang dengan dongkrak magnetik", urut: true,
    ringkas: "Tiga kumparan di luar rumah tekanan menyala bergiliran dan memindahkan batang 1,6 cm per siklus. Tidak ada poros yang menembus bejana.",
    keadaan: [
      { n: "Menahan", j: "Batang ditahan", x: "sg", b: [0], g: { mL: "translateX(-16px)", mR: "translateX(16px)" }, s: [["Arus", "hanya penjepit tetap"]], t: "Penjepit tetap mencengkeram alur batang penggerak. Ini keadaan normal hampir sepanjang waktu." },
      { n: "Jepit", j: "Penjepit gerak ikut mencengkeram", x: "sg mg", b: [1], s: [["Arus", "penjepit tetap + gerak"]], t: "Penjepit gerak masuk ke alur di atasnya. Sesaat batang dipegang dua penjepit sekaligus, jadi tidak pernah lepas." },
      { n: "Alihkan", j: "Beban dialihkan", x: "mg", b: [2], g: { sL: "translateX(-16px)", sR: "translateX(16px)" }, s: [["Arus", "penjepit gerak"]], t: "Penjepit tetap dilepas. Berat batang sekarang digantung penjepit gerak." },
      { n: "Angkat", j: "Kumparan angkat menyala", x: "mg lift naik", b: [3], g: { sL: "translateX(-16px)", sR: "translateX(16px)", mV: "translateY(-28px)", batang: "translateY(-28px)", batang2: "translateY(-28px)" }, s: [["Arus", "gerak + angkat"], ["Batang", "+1,6 cm"]], t: "Penjepit gerak tertarik ke kutub di atasnya dan membawa batang naik satu langkah." },
      { n: "Kunci", j: "Penjepit tetap mengunci lagi", x: "sg mg lift", b: [4], g: { mV: "translateY(-28px)", batang: "translateY(-28px)", batang2: "translateY(-28px)" }, s: [["Arus", "ketiganya"]], t: "Jarak alur sama dengan satu langkah, jadi penjepit tetap bertemu alur berikutnya." },
      { n: "Kembali", j: "Penjepit gerak turun kosong", x: "sg", b: [5], g: { mL: "translateX(-16px)", mR: "translateX(16px)", batang: "translateY(-28px)", batang2: "translateY(-28px)" }, s: [["Arus", "penjepit tetap"], ["Siklus", "selesai, batang naik 1 langkah"]], t: "Penjepit gerak lepas lalu kumparan angkat mati. Urutan ini diulang untuk langkah berikutnya; untuk menurunkan batang, urutannya dibalik." },
      { n: "Trip", j: "Trip: semua arus diputus", x: "jatuh", b: [6], g: { mL: "translateX(-16px)", mR: "translateX(16px)", sL: "translateX(-16px)", sR: "translateX(16px)", batang: "translateY(70px)", batang2: "translateY(42px)" }, s: [["Arus", "nol"], ["Pendorong", "gravitasi"]], t: "Pegas membuka semua penjepit dan batang jatuh ke teras. Listrik padam menghasilkan akibat yang sama, jadi kegagalan daya selalu mengarah ke keadaan aman." },
    ],
    bagian: [
      ["house", "Rumah tekanan", "Tabung baja yang menjadi bagian batas tekanan primer. Semua bagian bergerak terendam air reaktor di dalamnya, jadi tidak perlu segel poros."],
      ["rodd", "Batang penggerak", "Beralur melingkar dengan jarak 1,6 cm. Ujung bawahnya tersambung ke kluster 24 jari penyerap."],
      ["lift", "Kumparan angkat", "Menarik rakitan penjepit gerak ke atas sejauh satu langkah."],
      ["mg", "Penjepit gerak", "Mencengkeram dan berpindah naik-turun."],
      ["sg", "Penjepit tetap", "Mencengkeram di tempat. Yang menahan batang selama operasi."],
      ["pole", "Kutub angkat", "Batas atas gerakan penjepit gerak, sehingga tiap langkah selalu sama panjang."],
    ],
    tabel: ["Kumparan yang berarus", [["1 Menahan", "tetap"], ["2 Jepit", "tetap + gerak"], ["3 Alihkan", "gerak"], ["4 Angkat", "gerak + angkat"], ["5 Kunci", "tetap + gerak + angkat"], ["6 Kembali", "tetap"], ["Trip", "tidak ada"]]],
    mengapa: [
      "<strong>Mengapa bertahap, bukan digulung motor?</strong> Posisi batang bisa dihitung dari jumlah langkah, dan selalu ada penjepit yang memegang. Kecepatan maksimumnya 1,9 cm/s, jadi batang tidak bisa ditarik cepat secara tak sengaja.",
      "<strong>Apa yang terjadi bila rumah tekanan retak?</strong> Tekanan reaktor bisa melemparkan batang keluar. Kecelakaan ejeksi batang ini termasuk yang dianalisis dalam izin PWR.",
    ],
    sumber: "Sumber: slide RPDN 2026 “PWR” (langkah 1,6 cm, kecepatan 1,9 cm/s, tekanan desain 17,2 MPa). Bentuk penjepit disederhanakan dan alurnya digambar lebih besar.",
  },
  {
    id: "cvcs", nama: "CVCS dan boron", judul: "CVCS: menguras, membersihkan, dan mengatur boron",
    ringkas: "Sebagian kecil air primer terus dikeluarkan, didinginkan, dibersihkan, lalu dipompa kembali. Jalur yang sama dipakai untuk mengubah kadar boron.",
    keadaan: [
      { n: "Tunak", j: "Tunak: yang keluar sama dengan yang masuk", b: [0, 1, 2], s: [["Letdown", "4,7 L/s"], ["Pengisian normal", "3,5 L/s"], ["Lewat segel ke primer", "1,3 L/s"]],
        t: "Letdown 4,7 L/s diganti oleh 3,5 L/s jalur pengisian ditambah 1,3 L/s yang masuk lewat segel pompa. Level pressurizer mengatur laju pompa pengisian." },
      { n: "Borasi", j: "Borasi: menurunkan reaktivitas", x: "borat", b: [3], tx: { b: "boron naik ↑" }, s: [["Ditambahkan", "asam borat 7.000 ppm"], ["Masuk lewat", "hisapan pompa"], ["Dipakai saat", "mendinginkan reaktor"]],
        t: "Pompa asam borat mengirim takaran yang diminta langsung ke hisapan pompa pengisian. Air yang berlebih dialihkan ke sistem pemulihan boron." },
      { n: "Dilusi", j: "Dilusi: mengimbangi burnup", x: "encer", b: [4], tx: { b: "boron turun ↓" }, g: { vct: "scaleY(1.12)" }, s: [["Ditambahkan", "air murni"], ["Masuk lewat", "VCT"], ["Dipakai", "sedikit demi sedikit tiap hari"]],
        t: "Air murni masuk lewat VCT supaya sempat menyerap hidrogen. Kadar boron turun perlahan dari ±2.000 ppm setelah isi ulang sampai hampir nol di akhir siklus." },
      { n: "Tambah otomatis", j: "Penambahan otomatis", x: "auto", b: [5], g: { vct: "scaleY(.6)" }, s: [["Pemicu", "level VCT rendah"], ["Laju", "5 L/s"], ["Kadar", "sama dengan primer"]],
        t: "Kebocoran kecil membuat VCT turun pelan. Asam borat dan air murni dicampur dengan kadar yang sama seperti primer, jadi isi bertambah tanpa mengubah reaktivitas." },
      { n: "Sinyal SI", j: "Sinyal SI: berubah menjadi HHSI", x: "iso", b: [6], s: [["Letdown dan pengisian normal", "diisolasi"], ["Hisapan", "dari RWST"], ["Pompa pengisian", "menjadi pompa HHSI"]],
        t: "Semua fungsi harian ditutup. Pompa yang sama sekarang mengisi reaktor dengan air RWST lewat jalur injeksi. Injeksi segel tetap berjalan." },
    ],
    bagian: [
      ["rcs", "Sistem primer", "Letdown diambil dari kaki dingin loop 3 dan dikembalikan ke loop 1 pada susunan manual NRC."],
      ["rhx", "Penukar panas regeneratif", "Air yang keluar memanaskan air yang masuk. Panas tidak terbuang dan pipa primer tidak terkena air dingin."],
      ["ori", "Orifis letdown", "Pelat berlubang yang menurunkan tekanan dan sekaligus menentukan laju. Biasanya satu orifis 4,7 L/s yang dipakai."],
      ["lhx", "Penukar panas letdown", "Mendinginkan air sampai di bawah 58 °C. Di atas suhu itu air otomatis dialihkan melewati penukar ion karena resin akan rusak."],
      ["pcv", "Katup pengatur tekanan", "Menjaga 2,4 MPa di hulunya supaya air letdown yang masih panas tidak mendidih di pipa."],
      ["dem", "Penukar ion", "Resin campuran mengambil ion produk korosi dan fisi. Tidak mengubah kadar boron karena resinnya sudah jenuh boron."],
      ["fil", "Filter", "Menahan pecahan butir resin."],
      ["brs", "Ke pemulihan boron", "Kelebihan air saat boron ditambah atau diencerkan dikirim ke sistem pemulihan boron untuk dipisahkan dan dipakai lagi."],
      ["vct", "Volume control tank (VCT)", "Tangki penyangga untuk pompa. Hidrogen di atas air larut dan mengikat oksigen hasil radiolisis di teras."],
      ["pump", "Pompa pengisian", "Laju total 5,5 L/s: 3,5 ke jalur pengisian dan 2,0 ke segel empat pompa primer."],
      ["split", "Katup pembagi", "Mengatur berapa air yang ke segel dan berapa yang ke jalur pengisian."],
      ["seal", "Injeksi segel", "0,5 L/s untuk tiap pompa primer. Sebagian mengalir ke bawah masuk primer, sisanya mendinginkan segel lalu kembali. Bila hilang lama, segel bisa bocor."],
      ["boric", "Asam borat", "Larutan ±4% berat, setara 7.000 ppm boron. Ruangannya dijaga hangat agar tidak mengkristal."],
      ["murni", "Air murni", "Air tanpa mineral untuk pengenceran."],
      ["blend", "Pencampur", "Menggabungkan asam borat dan air murni sesuai takaran."],
    ],
    tabel: ["Neraca aliran normal", [["−4,7 L/s", "letdown keluar dari primer"], ["+3,5 L/s", "pengisian normal"], ["+1,3 L/s", "masuk lewat segel pompa"], ["Borasi", "asam borat ke hisapan pompa"], ["Dilusi", "air murni ke VCT"], ["Otomatis", "campuran sekadar primer, 5 L/s"], ["Darurat", "RWST → pompa → kaki dingin"]]],
    mengapa: [
      "<strong>Mengapa memakai boron kalau sudah ada batang?</strong> Boron merata di seluruh teras, jadi tidak mengganggu bentuk distribusi daya. Batang dipakai untuk perubahan cepat, boron untuk perubahan dalam hitungan jam sampai bulan.",
      "<strong>Mengapa dilusi lebih diawasi daripada borasi?</strong> Dilusi menaikkan reaktivitas. Karena itu jumlah air murni dibatasi penghitung takaran, dan setelah selesai operator harus menekan mulai lagi.",
    ],
    sumber: 'Sumber: NRC Westinghouse Technology Systems Manual <a href="https://www.nrc.gov/docs/ML1122/ML11223A214.pdf">bab 4.1</a>. Laju dibulatkan dari 75, 55, 32, dan 20 gpm.',
  },
];

GESER["pwr/prz"] = {
  label: "Tekanan pressurizer", min: 12, max: 17.6, step: 0.05, tulis: (v) => koma(v, 2) + " MPa",
  hitung(p) {
    const persen = (x) => Math.round(100 * Math.min(1, Math.max(0, x)));
    const prop = persen((15.61 - p) / 0.2), semprot = persen((p - 15.68) / 0.35), t = Math.round(342.2 + (p - 15) * 5.15);
    const dasar = { tx: { p: koma(p, 2) + " MPa", t: t + " °C" }, s: [["Pemanas proporsional", prop + "%"], ["Pemanas cadangan", p <= 15.34 ? "menyala" : "mati"], ["Semprotan", semprot ? `terbuka ${semprot}%` : "hanya bypass"]] };
    const x = (prop ? "prop " : "") + (p <= 15.34 ? "cad " : "") + (semprot ? "semprot " : "") + (semprot === 100 ? "semprotPenuh " : "");
    const K = (j, teks, b, tambah = "") => ({ ...dasar, j, t: teks, b, x: x + tambah });
    if (p < 12.56) return K("Injeksi keselamatan menyala", "Reaktor sudah trip dan pemanas tidak mampu lagi menahan tekanan. Sinyal SI menyalakan ECCS.", [0, 1, 2]);
    if (p < 12.96) return K("Trip tekanan rendah", "Margin terhadap pendidihan di batang bahan bakar terlalu kecil, jadi reaktor dipadamkan.", [1, 2]);
    if (p <= 15.34) return K("Semua pemanas menyala", "Pemanas cadangan ikut menyala di bawah 15,34 MPa dan mati lagi di 15,39 MPa.", [2, 3]);
    if (p < 15.41) return K("Pemanas proporsional 100%", "Selisih masih kecil. Pemanas proporsional menyala terus.", [3]);
    if (p <= 15.68) return K("Dekat titik atur", "Pemanas proporsional menyala selama sebagian dari tiap 10 detik, makin singkat bila tekanan makin tinggi.", [4]);
    if (p < 16.03) return K("Semprotan mengatur", "Katup semprot membuka sebanding dengan kelebihan tekanan.", [5]);
    if (p < 16.2) return K("Semprotan penuh", "Semprotan sudah di batasnya. Bila tekanan masih naik, PORV menyusul.", [6]);
    if (p < 16.55) return K("PORV membuka", "Uap dibuang ke PRT sebelum batas trip tercapai.", [7], "porv");
    if (p < 17.24) return K("Trip tekanan tinggi", "Dua dari empat pengukur melewati 16,55 MPa. Reaktor padam.", [7, 8], "porv");
    return K("Katup pengaman membuka", "Batas terakhir, bekerja tanpa listrik dan tanpa sinyal.", [7, 8, 9], "porv aman");
  },
};

GESER["pwr/eccs"] = {
  label: "Tekanan primer", min: 0.1, max: 15.5, step: 0.1, tulis: (v) => koma(v) + " MPa",
  hitung(p) {
    const si = p <= 12.56, b = [], isi = [];
    if (!si) return { j: "Belum ada sinyal SI", t: "Di atas 12,6 MPa ECCS tetap siaga. Kebocoran sangat kecil masih bisa diganti pompa pengisian lewat CVCS.", g: { sump: "scaleY(0)" }, tx: { p: koma(p) + " MPa" }, s: [["HHSI", "siaga"], ["Pompa SI", "siaga"], ["Akumulator", "siaga"], ["RHR", "siaga"]] };
    let x = "brk rw hh hhin si rh ";
    b.push(0); isi.push("HHSI");
    if (p < 10.6) { x += "siin "; b.push(1); isi.push("SI"); } else x += "minsi ";
    if (p < 4.4) { x += "acc "; b.push(2); isi.push("akumulator"); }
    if (p < 1.5) { x += "rhin "; b.push(3); isi.push("RHR"); } else x += "minrh ";
    return {
      x, b, j: `Mengisi: ${isi.join(", ")}`, tx: { p: koma(p) + " MPa" },
      t: p < 1.5 ? "Semua sistem mengisi. Laju RHR jauh lebih besar daripada yang lain, jadi inilah yang menggenangi teras." : p < 4.4 ? "Nitrogen di akumulator kini lebih kuat daripada tekanan reaktor. Airnya masuk sendiri." : p < 10.6 ? "Pompa SI sudah bisa melawan tekanan reaktor. RHR masih berputar di sirkulasi minimum." : "Hanya pompa pengisian yang cukup kuat. Pompa lain berputar sambil menunggu tekanan turun.",
      g: { sump: "scaleY(.3)", lev: `scaleY(${(0.4 + p / 22).toFixed(2)})`, acc: p < 4.4 ? `scaleY(${(0.15 + p / 6).toFixed(2)})` : "" },
      s: [["HHSI", "mengisi"], ["Pompa SI", p < 10.6 ? "mengisi" : "sirkulasi minimum"], ["Akumulator", p < 4.4 ? "mengisi" : "tertahan"], ["RHR", p < 1.5 ? "mengisi" : "sirkulasi minimum"]],
    };
  },
};
