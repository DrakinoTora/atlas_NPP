/* Daftar reaktor yang punya dashboard dan tabel angkanya. Pohon dan tabel kasar ada di data/pohon.js.
   Menambah tipe reaktor: buat data/<id>.js, js/skema/<id>.js, js/fitur/<id>.js, data/rinci/<id>.js, js/rinci/<id>.js,
   gambar siklus di MINI (js/beranda.js), muat di index.html, lalu tambahkan id di URUTAN dan kolom di BANDING.
   Id harus sama dengan id di TIPE (data/pohon.js). */
const REAKTOR = {};
const URUTAN = ["pwr", "bwr", "candu", "htr", "fbr", "msr", "scwr", "lfr", "fhr", "gfr"];

/* [judul baris, PWR, BWR, CANDU, HTR, FBR, MSR, SCWR, LFR, FHR, GFR] ; baris dengan satu isi = judul kelompok */
const BANDING = [
  ["Arsitektur"],
  ["PLTN rujukan", "Seabrook, Westinghouse 4 loop", "Nine Mile Point 2, GE BWR-5", "CANDU 6 (Qinshan)", "HTR-PM, Shidao Bay", "BN-800, Beloyarsk 4", "MSBR, rancangan ORNL (tidak dibangun)", "HPLWR, rancangan Eropa (tidak dibangun)", "BREST-OD-300, Seversk (sedang dibangun)", "KP-FHR, Kairos Power (Hermes sedang dibangun)", "GFR 2400, rancangan GIF/CEA (tidak dibangun)"],
  ["Lingkaran fluida sampai turbin", "2 (air, air)", "1 (air)", "2 (air berat, air)", "2 (helium, air)", "3 (natrium, natrium, air)", "3 (garam, garam, air)", "1 (air superkritis)", "2 (timbal, air)", "3 (Flibe, garam nitrat, air)", "3 (helium, gas, air)"],
  ["Batas tekanan teras", "satu bejana tebal", "satu bejana tebal", "380 pipa tekan", "bejana baja Ø 6 m", "bejana tipis, hampir tanpa tekanan", "bejana Hastelloy N, hampir tanpa tekanan", "satu bejana paling tebal", "bejana logam-beton, tanpa tekanan", "bejana 316H, hampir tanpa tekanan", "bejana baja tebal + pengungkung rapat"],
  ["Kondisi kerja"],
  ["Daya termal / listrik neto", "3.411 MWt / 1.148 MWe", "3.323 MWt / 1.062 MWe", "2.064 MWt ke SG / 668 MWe", "2 × 250 MWt / 210 MWe", "2.100 MWt / ±820 MWe", "2.250 MWt / 1.000 MWe", "2.300 MWt / 1.000 MWe", "700 MWt / 300 MWe", "±170 MWt / 75 MWe per reaktor", "2.400 MWt / ±1.100 MWe"],
  ["Tekanan pendingin", "15,5 MPa", "7,1 MPa", "10 MPa (header keluar)", "7 MPa", "0,054 MPa (gas penutup)", "< 0,52 MPa", "25 MPa", "±0,1 MPa (hampir atmosfer)", "±0,1 MPa (hampir atmosfer)", "7 MPa"],
  ["Suhu masuk → keluar teras", "293 → 327 °C", "278 → 286 °C", "266 → 310 °C", "250 → 750 °C", "354 → 547 °C", "566 → 704 °C", "280 → 500 °C", "420 → 540 °C", "±550 → 650 °C", "±400 → 850 °C"],
  ["Densitas daya teras", "104,5 kW/L", "52,3 kW/L", "9–12 kW/L", "3,2 kW/L", "450 kW/L", "22,2 kW/L", "belum ada angka", "belum ada angka", "belum ada angka", "±100 kW/L (perkiraan)"],
  ["Uap ke turbin", "±6,9 MPa, jenuh", "±6,7 MPa, jenuh", "4,6 MPa, jenuh", "13,25 MPa, 567 °C", "±14 MPa, 490 °C", "24,1 MPa, 538 °C", "±24 MPa, 500 °C, superkritis", "±24,5 MPa, 505 °C, superkritis", "±19 MPa (belum dicocokkan)", "lewat turbin gas, lalu HRSG"],
  ["Efisiensi neto", "±34%", "±32%", "±32%", "42%", "±39%", "44% (rancangan)", "43,5% (rancangan)", "±43% (rancangan, bruto)", "±45% (belum dicocokkan)", "±45% (perkiraan)"],
  ["Bahan bakar"],
  ["Pengayaan", "≈3–4% (isi ulang)", "≈3,5% (isi ulang)", "0,7% (uranium alam)", "8,5%", "±20,5% plutonium (MOX)", "U-233 dari torium", "sampai ±7%", "±13,5% plutonium (nitrida)", "19,75% (HALEU)", "plutonium dalam karbida, belum ada angka"],
  ["Susunan", "193 perangkat 17×17", "764 perangkat 9×9 berkanal", "4.560 bundel 37 elemen", "420.000 bola per modul", "565 perangkat, 127 pin", "48,7 m³ garam cair", "1.404 perangkat × 40 batang", "perangkat persegi tanpa selubung", "bola TRISO berongga, mengapung", "pin karbida dalam tabung heksagonal SiC"],
  ["Burnup buangan", "≈33.000 MWd/tU", "≈32.300 MWd/tU", "≈7.500 MWd/tU", "90.000 MWd/tU", "67.000 MWd/tHM", "tidak berlaku, diolah terus", "belum ada angka", "belum ada angka", "belum ada angka", "belum ada angka"],
  ["Isi ulang", "padam, tiap ±18 bulan", "padam, tiap ±24 bulan", "sambil beroperasi, tiap hari", "sambil beroperasi, bola berputar 15 kali", "padam, tiap ±155 hari daya penuh", "sambil beroperasi, lewat olah garam", "padam, berkala seperti LWR", "padam, bahan bakar tinggal 5 tahun", "sambil beroperasi, bola beredar", "belum ada angka"],
  ["Kendali dan keselamatan"],
  ["Kendali daya harian", "batang dari atas + boron terlarut", "laju resirkulasi + bilah dari bawah", "liquid zone controller", "putaran blower + umpan balik suhu", "batang + laju natrium", "umpan balik suhu garam", "batang dari atas + laju air umpan", "batang kendali", "elemen kendali", "batang kendali"],
  ["Efek void pada reaktivitas", "negatif", "sangat negatif", "positif (kecil)", "tidak ada (helium)", "mendekati nol, berkat ruang natrium", "negatif untuk muai garam", "negatif (rancangan)", "belum ada angka", "belum ada angka", "sangat kecil (helium)"],
  ["Pemadam kedua", "injeksi boron", "SLCS (boron)", "SDS-2 (gadolinium)", "bola penyerap (SAS)", "3 batang pasif", "garam dikuras ke tangki", "belum ada angka", "belum ada angka", "belum ada angka", "belum ada angka"],
  ["Radioaktivitas di turbin", "tidak, saat normal", "ya, terutama N-16", "tidak, saat normal", "tidak, saat normal", "tidak, ada loop perantara", "tidak, tetapi tritium bisa lolos", "ya, seperti BWR", "tidak, saat normal", "tidak, ada loop perantara", "tidak, ada loop sekunder"],
  ["Unit beroperasi di dunia", "313", "60", "46 (semua PHWR)", "1 PLTN, ditambah reaktor uji", "beberapa; terbesar BN-800", "1 reaktor uji 2 MWt, tanpa listrik", "0, belum pernah dibangun", "0; BREST dibangun sejak 2021", "0; Hermes 35 MWt dibangun sejak 2024", "0; belum ada GFR yang kritis"],
];

const KAKI_BERANDA =
  "Pohon klasifikasi dan tabel kasar disusun dari World Nuclear Association, slide Gen IV, dan pengetahuan umum. Sumber angka: slide RPDN 2026 (PWR, BWR, CANDU); Todreas & Kazimi, Nuclear Systems I, Lampiran K; Nuclear Engineering Handbook; CANDU 6 Technical Summary (AECL, 2005); Sun dkk. 2020 dan presentasi INET/GIF (HTR-PM); Pakhomov, GIF 2018 (BN-800); WASH-1222 (MSBR); GIF dan Schulenberg dkk. (HPLWR); Wikipedia, WNA, dan GIF (BREST-OD-300); Kairos Power dan Wikipedia (KP-FHR); GIF (GFR 2400 dan ALLEGRO); World Nuclear Performance Report 2025 (jumlah unit PWR, BWR, PHWR akhir 2024). Rincian dan daftar nilai perkiraan ada di docs/sumber-data.md.";
