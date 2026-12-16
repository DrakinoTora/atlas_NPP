/* Gambar rinci sistem PWR. Semua memakai viewBox 820×540. */
GAMBAR.pwr = {
  prz() {
    const pemanas = [325, 341, 357, 383, 399, 415].map((x) => `<rect x="${x - 4}" y="372" width="8" height="74" rx="4" fill="#64748b"/>`).join("");
    const bara = (xs) => xs.map((x) => `<rect x="${x - 4}" y="372" width="8" height="74" rx="4" fill="#ef4444"/>`).join("") + gelembung(xs.map((x, i) => [x, 356 - (i % 3) * 26]), 5);
    return (
      /* loop utama */
      tp("hl", pipa("M30,505 H660", W.panas, 22) + teks(40, 484, "dari reaktor") + teks(655, 484, "ke generator uap", "end")) +
      tp("cl", pipa("M30,400 H190", W.dingin, 18) + teks(34, 430, "kaki dingin")) +
      /* semprotan */
      tp("spr",
        pipa("M120,400 V262 H90 V178 H120 V26 H370 V84", W.dingin, 3) +
        siaga("semprot semprotPenuh", pipa("M120,400 V26 H370 V84", W.dingin, 8)) +
        katup(120, 220, "!semprot") + teks(136, 225, "katup semprot") + teks(84, 168, "bypass 3,8 L/menit", "start", "font-size:13px")) +
      /* bejana */
      `<clipPath id="kPz"><rect x="300" y="60" width="140" height="390" rx="70"/></clipPath>` +
      tp("uap", `<rect x="300" y="60" width="140" height="390" rx="70" fill="#7c3a12"/>`) +
      `<g clip-path="url(#kPz)">${gerak("air", tp("air", `<rect x="300" y="216" width="140" height="234" fill="#b4233a"/><path d="M300,217 H440" stroke="#fecaca" stroke-width="2"/>`), "isi")}</g>` +
      tp("heat", pemanas + efek("prop", bara([357, 383])) + efek("cad", bara([325, 341, 399, 415]))) +
      efek("flash", gelembung([[322, 300], [350, 280], [376, 310], [404, 284], [424, 305]], 5)) +
      efek("semprot", semburan(370, 92, "#7dd3fc", [[-44, 70], [-24, 88], [0, 96], [24, 88], [44, 70]], 5)) +
      tp("spr", `<path d="M358,84 H382 L390,96 H350 Z" fill="#94a3b8"/>`) +
      `<rect x="300" y="60" width="140" height="390" rx="70" fill="none" stroke="#94a3b8" stroke-width="7"/>` +
      ubah("p", 370, 116, "15,5 MPa", "middle", "font-size:22px;font-weight:700;fill:#fff") + ubah("t", 370, 137, "345 °C") +
      teks(288, 150, "uap jenuh", "end") + teks(288, 350, "air jenuh", "end") +
      /* surge line */
      tp("surge", pipa("M370,456 V494", W.panas, 13) + teks(388, 474, "surge line")) +
      efek("insurge", panah(350, 494, 350, 458, "#facc15", 4)) + efek("outsurge", panah(350, 458, 350, 494, "#facc15", 4)) +
      /* PORV dan katup pengaman */
      tp("sv", siaga("aman", pipa("M430,96 H660", W.uap, 8)) + katup(560, 96, "!aman") + teks(560, 78, "3 katup pengaman", "middle")) +
      tp("porv", siaga("porv aman", pipa("M408,74 V36 H660 V200", W.uap, 8)) + katup(500, 36) + katup(590, 36, "!porv !aman") + teks(500, 20, "katup blok", "middle") + teks(590, 20, "2 PORV", "middle")) +
      siaga("porv aman", pipa("M660,96 V424 H740", W.uap, 8)) +
      tp("prt",
        kotak(580, 330, 210, 126, "#1b2a3a", "#94a3b8", 40) + `<path d="M583,366 H787 V416 Q787,453 750,453 H620 Q583,453 583,416 Z" fill="#1d4ed8"/>` +
        `<path d="M660,330 V424 H740" stroke="#94a3b8" stroke-width="5" fill="none"/>` + teks(730, 354, "N₂", "middle") + teks(685, 446, "tangki relief (PRT)", "middle")) +
      efek("porv aman", gelembung([[680, 412], [700, 400], [720, 412], [738, 402]], 5)) +
      /* penunjuk tekanan */
      `<g class="nolink">${teks(480, 262, "tekanan naik ↑", "start", "fill:#fca5a5")}${teks(480, 284, "semprot, lalu PORV, lalu pengaman", "start", "font-size:13px")}${teks(480, 392, "tekanan turun ↓", "start", "fill:#93c5fd")}${teks(480, 414, "pemanas", "start", "font-size:13px")}</g>`
    );
  },

  eccs() {
    const pk = (id, y, nama, warna) =>
      tp(id, siaga(id, pipa(`M200,${y} H252`, W.darurat, 7)) + pompa(270, y, 18, warna, "pk") + teks(270, y - 25, nama, "middle"));
    return (
      /* pengungkung */
      tp("ctmt", `<path d="M430,520 V120 Q430,20 610,20 Q795,20 795,120 V520 Z" fill="#101b25" stroke="#94a3b8" stroke-width="6"/>` + teks(770, 60, "pengungkung", "end")) +
      tp("sump", `<rect x="433" y="476" width="359" height="42" fill="#16314f"/>` + gerak("sump", `<rect x="433" y="478" width="359" height="40" fill="#4338ca"/>`, "isi") + teks(700, 503, "sump", "middle")) +
      /* sumber air */
      tp("rwst", kotak(24, 60, 126, 190, "#16314f", "#94a3b8") + gerak("rwst", `<rect x="26" y="74" width="122" height="174" fill="#6d5bd0"/>`, "isi") + teks(87, 46, "RWST", "middle") + ubah("rwst", 87, 160, "1.620 m³")) +
      siaga("rw", pipa("M150,200 H200 V310 M200,200 V110", W.darurat, 8)) +
      siaga("rs", pipa("M436,498 H215 V322 H252", "#818cf8", 8)) +
      siaga("pig", pipa("M405,310 V258 H226 V190 H252 M226,190 V110 H252", "#818cf8", 5)) +
      /* tiga jalur pompa */
      tp("acc", siaga("acc", pipa("M590,150 V264", W.darurat, 9)) + kotak(560, 62, 60, 90, "#16314f", "#94a3b8", 20) + gerak("acc", `<rect x="562" y="92" width="56" height="58" rx="10" fill="#6d5bd0"/>`, "isi") + teks(590, 84, "N₂", "middle", "font-size:13px") + teks(590, 52, "akumulator", "middle")) +
      siaga("hhin", pipa("M288,110 H515 V258", W.darurat, 6)) +
      siaga("siin", pipa("M288,190 H470 V262 H520", W.darurat, 7)) +
      siaga("rhin", pipa("M385,310 H470 V276 H520", W.darurat, 10)) +
      siaga("hot", pipa("M450,190 V440 H768 V238 H740", W.darurat, 7) + teks(610, 434, "ke kaki panas", "middle")) +
      siaga("rh", pipa("M288,310 H325", W.darurat, 9)) +
      pk("hh", 110, "pompa pengisian (HHSI)", "#a78bfa") + pk("si", 190, "pompa SI", "#a78bfa") + pk("rh", 310, "pompa RHR", "#a78bfa") +
      tp("hx", kotak(325, 290, 60, 40, "#134e4a", "#14b8a6") + teks(355, 315, "HX", "middle") + efek("rs", teks(355, 350, "pendingin menyala", "middle", "font-size:13px;fill:#5eead4"))) +
      efek("minsi", `<g class="l-ec">${pipa("M300,190 V137 H150", W.darurat, 3)}</g>` + teks(308, 152, "sirkulasi minimum", "start", "font-size:12px")) +
      efek("minrh", pipa("M395,310 V372 H240 V318", W.darurat, 3) + teks(318, 388, "sirkulasi minimum", "middle", "font-size:12px")) +
      /* bejana dan loop */
      pipa("M520,270 H640", W.dingin, 18) + pipa("M720,238 H780", W.panas, 18) +
      tp("rpv", `<rect x="636" y="190" width="88" height="230" rx="42" fill="#16202a" stroke="#94a3b8" stroke-width="5"/><clipPath id="kRv"><rect x="639" y="193" width="82" height="224" rx="40"/></clipPath><g clip-path="url(#kRv)">${gerak("lev", '<rect x="639" y="193" width="82" height="224" fill="#1d4ed8"/>', "isi")}</g><rect x="654" y="286" width="52" height="84" fill="url(#gCore)"/><rect x="654" y="286" width="52" height="84" fill="url(#batang)"/>` + teks(680, 280, "teras", "middle")) +
      efek("brk", semburan(546, 284, "#fca5a5", [[-18, 60], [0, 80], [18, 66], [36, 78]], 7) + peringatan(552, 392, "kebocoran")) +
      teks(524, 250, "kaki dingin", "start", "font-size:13px") + teks(750, 222, "kaki panas", "middle", "font-size:13px") +
      ubah("p", 680, 170, "15,5 MPa", "middle", "font-size:18px;font-weight:700;fill:#fff")
    );
  },

  sg() {
    const sudu = [380, 420, 460].map((x) => `<rect x="${x - 13}" y="170" width="26" height="48" rx="5" fill="#334155" stroke="#94a3b8"/><path d="M${x - 9},208 q9,-8 18,0 M${x - 9},194 q9,-8 18,0 M${x - 9},180 q9,-8 18,0" stroke="#cbd5e1" fill="none"/>`).join("");
    const uKecil = [0, 14, 28].map((d) => `<path d="M${360 + d},430 V${262 + d} Q${360 + d},${236 + d} ${420},${236 + d} Q${480 - d},${236 + d} ${480 - d},${262 + d} V430" fill="none" stroke="url(#gUsg)" stroke-width="7"/>`).join("");
    return (
      `<defs><linearGradient id="gUsg" gradientUnits="userSpaceOnUse" x1="360" y1="0" x2="480" y2="0"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#38bdf8"/></linearGradient></defs>` +
      tp("shell", `<path d="M310,430 V250 L280,200 V110 Q280,50 420,50 Q560,50 560,110 V200 L530,250 V430 Z" fill="#122033" stroke="#94a3b8" stroke-width="6"/>`) +
      `<clipPath id="kSg"><path d="M313,430 V250 L283,200 V110 H557 V200 L527,250 V430 Z"/></clipPath><g clip-path="url(#kSg)">` +
      tp("down", gerak("lev", `<rect x="283" y="222" width="49" height="230" fill="#1d4ed8"/><rect x="508" y="222" width="49" height="230" fill="#1d4ed8"/><path d="M283,223 H332 M508,223 H557" stroke="#bfdbfe" stroke-width="3"/>`)) + `</g>` +
      tp("bundle", `<path d="M332,418 V232 H508 V418" fill="#274b7a" stroke="#cbd5e1" stroke-width="4"/>` + uKecil) +
      gelembung([[350, 400], [372, 380], [400, 400], [436, 388], [462, 402], [490, 384], [385, 330], [455, 336], [420, 350]], 4) +
      efek("swell", gelembung([[350, 360], [366, 320], [395, 372], [410, 310], [430, 360], [446, 300], [470, 366], [492, 330]], 7)) +
      tp("sep", sudu + teks(580, 200, "separator sudu pusar")) +
      tp("dry", [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${352 + i * 18},110 l8,9 l-8,9 l8,9" fill="none" stroke="#e2e8f0" stroke-width="3"/>`).join("") + teks(580, 130, "pengering chevron")) +
      /* aliran dalam */
      panah(346, 226, 300, 238, "#93c5fd") + panah(494, 226, 540, 238, "#93c5fd") +
      `<g class="alir">${pipa("M318,250 V410 H346", "#1e40af", 5)}${pipa("M522,250 V410 H494", "#1e40af", 5)}</g>` +
      /* sambungan */
      tp("out", pipa("M420,48 V16 H800", W.uap, 13) + katup(680, 16, "tutup") + ubah("uap", 790, 46, "uap 6,9 MPa · 285 °C", "end")) +
      tp("feed", siaga("!noair", pipa("M40,236 H292 V226", W.umpan, 10)) + `<rect x="286" y="218" width="44" height="9" rx="4" fill="#94a3b8"/><rect x="510" y="218" width="44" height="9" rx="4" fill="#94a3b8"/>` + teks(40, 220, "air umpan 227 °C")) +
      tp("afw", siaga("afw", pipa("M120,330 H220 V236 H280", W.darurat, 7)) + kotak(24, 296, 96, 70, "#16314f", "#a78bfa") + teks(72, 326, "tangki air", "middle", "font-size:13px") + teks(72, 344, "umpan bantu", "middle", "font-size:13px") + pompa(168, 330, 15, W.darurat) + teks(168, 366, "AFW", "middle")) +
      /* primer */
      tp("prim", `<path d="M313,434 H527 V446 H313 Z" fill="#94a3b8"/><path d="M313,446 H418 V508 Q313,500 313,446 Z" fill="#ef4444"/><path d="M422,446 H527 Q527,500 422,508 Z" fill="#38bdf8"/>` + pipa("M120,478 H330", W.panas, 15) + pipa("M510,478 H720", W.dingin, 15) + teks(120, 462, "primer masuk") + teks(720, 462, "primer keluar", "end")) +
      /* alat ukur level */
      tp("lvl", `<path d="M560,212 H610 V400 H535" stroke="#facc15" fill="none" stroke-width="2"/>` + kotak(600, 238, 176, 60, "#17222d", "#facc15") + teks(612, 262, "level terukur") + ubah("lvl", 764, 284, "50%", "end", "font-size:19px;font-weight:700;fill:#facc15"))
    );
  },

  crdm() {
    const alur = Array.from({ length: 17 }, (_, i) => `<path d="M352,${20 + i * 28} h56 v12 l-8,6 v4 l8,6 h-56 l8,-6 v-4 l-8,-6 Z" fill="#cbd5e1"/>`).join("");
    const kumparan = (id, y, h, nama) =>
      tp(id, [236, 484].map((x) => `<rect x="${x}" y="${y}" width="40" height="${h}" rx="5" fill="url(#coilp)" stroke="#78350f" stroke-width="2"/>`).join("") + efek(id, [236, 484].map((x) => `<rect x="${x}" y="${y}" width="40" height="${h}" rx="5" fill="#facc15" opacity=".55"/><rect x="${x - 3}" y="${y - 3}" width="46" height="${h + 6}" rx="7" fill="none" stroke="#facc15" stroke-width="3"/>`).join("")) + teks(540, y + h / 2 + 5, nama));
    const penjepit = (nama, y, warna) =>
      gerak(`${nama}V`, `<rect x="292" y="${y - 22}" width="30" height="44" rx="4" fill="${warna}"/><rect x="438" y="${y - 22}" width="30" height="44" rx="4" fill="${warna}"/>` +
        gerak(`${nama}L`, `<path d="M318,${y - 7} H352 l8,7 -8,7 H318 Z" fill="${warna}" stroke="#0b1117"/>`, "cepat") + gerak(`${nama}R`, `<path d="M442,${y - 7} H408 l-8,7 8,7 H442 Z" fill="${warna}" stroke="#0b1117"/>`, "cepat"), "cepat");
    return (
      tp("rodd", gerak("batang2", `<rect x="362" y="380" width="36" height="98" fill="#94a3b8"/><path d="M300,478 H460 M310,478 V538 M345,478 V538 M380,478 V538 M415,478 V538 M450,478 V538" stroke="#94a3b8" stroke-width="7" fill="none"/>`, "cepat")) +
      tp("house", `<rect x="282" y="10" width="196" height="440" rx="18" fill="#0f2740" stroke="#94a3b8" stroke-width="7"/>` + teks(200, 440, "rumah tekanan 15,5 MPa", "end", "font-size:13px")) +
      `<clipPath id="kCr"><rect x="286" y="14" width="188" height="436" rx="14"/></clipPath><g clip-path="url(#kCr)">` + tp("rodd", gerak("batang", alur + `<rect x="362" y="-60" width="36" height="640" fill="#94a3b8" opacity=".45"/>`, "cepat")) + `</g>` +
      kumparan("lift", 62, 84, "kumparan angkat") + kumparan("mg", 198, 76, "penjepit gerak") + kumparan("sg", 310, 76, "penjepit tetap") +
      tp("pole", `<rect x="292" y="82" width="30" height="76" rx="4" fill="#475569"/><rect x="438" y="82" width="30" height="76" rx="4" fill="#475569"/>`) +
      tp("mg", penjepit("m", 236, "#f59e0b")) + tp("sg", penjepit("s", 348, "#38bdf8")) +
      tp("rodd", teks(480, 500, "batang kendali di bawahnya")) +
      efek("naik", panah(250, 520, 250, 470, "#facc15", 5) + teks(236, 500, "naik 1,6 cm", "end", "fill:#facc15")) +
      efek("jatuh", panah(250, 470, 250, 528, "#ef4444", 5) + teks(236, 505, "jatuh bebas", "end", "fill:#fca5a5")) +
      `<g class="nolink">${teks(30, 60, "Kumparan ada di luar")}${teks(30, 80, "rumah tekanan. Medan")}${teks(30, 100, "magnetnya menembus")}${teks(30, 120, "dinding baja.")}${teks(700, 110, "menarik penjepit", "start", "font-size:13px")}${teks(700, 126, "gerak ke atas", "start", "font-size:13px")}</g>`
    );
  },

  cvcs() {
    const kt = (id, x, y, w, h, a, b, tepi = "#94a3b8") => tp(id, kotak(x, y, w, h, "#17222d", tepi) + teks(x + w / 2, y + h / 2 + (b ? -2 : 5), a, "middle", "font-size:13px") + (b ? teks(x + w / 2, y + h / 2 + 15, b, "middle", "font-size:13px") : ""));
    return (
      `<path d="M300,20 V520" stroke="#94a3b8" stroke-width="4" stroke-dasharray="3 7"/>` + teks(292, 34, "di dalam pengungkung", "end", "font-size:13px") + teks(308, 34, "gedung bantu", "start", "font-size:13px") +
      /* letdown */
      siaga("!iso", pipa("M60,90 H130 M200,90 H230 M262,90 H350 M440,90 H480 M508,90 H560 M650,90 H690 M745,90 H770 V170", "#fb7185", 7)) +
      kt("rhx", 130, 64, 70, 160, "HX", "regeneratif") + kt("ori", 230, 70, 32, 40, "", "") + teks(246, 130, "orifis", "middle", "font-size:13px") +
      kt("lhx", 350, 64, 90, 52, "HX letdown", "<58 °C", "#14b8a6") + tp("pcv", katup(494, 90)) + teks(494, 72, "2,4 MPa", "middle", "font-size:13px") +
      kt("dem", 560, 64, 90, 52, "penukar ion", "mixed-bed") + kt("fil", 690, 70, 55, 40, "filter", "") +
      tp("vct", kotak(710, 170, 90, 130, "#1b2a3a", "#94a3b8", 24) + gerak("vct", `<rect x="713" y="225" width="84" height="72" rx="16" fill="#be4b62"/>`, "isi") + teks(755, 200, "H₂", "middle") + teks(755, 266, "VCT", "middle")) +
      /* hisap dan pompa */
      siaga("!iso", pipa("M755,300 V360 H560", "#fb7185", 8)) +
      tp("pump", pompa(540, 360, 22, "#fb7185") + teks(540, 400, "pompa pengisian", "middle")) +
      siaga("iso", pipa("M640,450 V372 H564", W.darurat, 8) + teks(650, 440, "dari RWST")) +
      pipa("M516,360 H440", "#fb7185", 8) + tp("split", katup(440, 360)) +
      siaga("!iso", pipa("M428,360 H165 V224 M165,64 V48 H90 V200 H60", "#fda4af", 7)) +
      tp("seal", pipa("M440,372 V450 H62", "#fda4af", 5) + teks(330, 440, "injeksi segel pompa 2,0 L/s", "middle")) +
      siaga("iso", pipa("M440,348 V318 H210 V262 H64", W.darurat, 8) + teks(330, 310, "jalur injeksi darurat", "middle")) +
      siaga("!iso", pipa("M62,490 H600 V374", "#fb7185", 3) + teks(330, 508, "balikan segel 0,76 L/s", "middle", "font-size:13px")) +
      /* make-up */
      tp("boric", kotak(340, 170, 96, 56, "#3b1d4f", "#c084fc") + teks(388, 194, "asam borat", "middle", "font-size:13px") + teks(388, 212, "7.000 ppm", "middle", "font-size:13px")) +
      tp("murni", kotak(340, 240, 96, 44, "#16314f", "#60a5fa") + teks(388, 267, "air murni", "middle", "font-size:13px")) +
      siaga("borat auto", pipa("M436,198 H480 V226", "#c084fc", 6)) + siaga("encer auto", pipa("M436,262 H480 V240", "#60a5fa", 6)) +
      tp("blend", kotak(462, 222, 72, 24, "#17222d", "#94a3b8") + teks(498, 239, "pencampur", "middle", "font-size:12px")) +
      siaga("borat auto", pipa("M534,240 H600 V352", "#c084fc", 5)) + siaga("encer", pipa("M534,228 H660 V186 H712", "#60a5fa", 5)) +
      tp("brs", siaga("borat encer", pipa("M770,140 V128 H800", "#fb7185", 5)) ) +
      efek("borat encer", teks(640, 160, "kelebihan air dialihkan ke", "middle", "font-size:13px") + teks(640, 176, "sistem pemulihan boron", "middle", "font-size:13px")) +
      /* primer */
      tp("rcs", kotak(14, 60, 46, 440, "#3b1418", "#ef4444", 14) + `<text transform="translate(43,280) rotate(-90)" text-anchor="middle" class="lbl">sistem primer 15,5 MPa</text>`) +
      ubah("b", 37, 528, "boron tetap", "start", "font-weight:700;fill:#c084fc")
    );
  },
};
