/* Gambar rinci sistem CANDU. Semua memakai viewBox 820×540. */
GAMBAR.candu = {
  sds() {
    const kanal = (n, x, y) => `<g><rect x="${x}" y="${y}" width="50" height="44" rx="8" fill="#14532d" stroke="#4ade80" stroke-width="2"/>${efek(n, `<rect x="${x}" y="${y}" width="50" height="44" rx="8" fill="#7f1d1d" stroke="#f87171" stroke-width="3"/>`)}<text x="${x + 25}" y="${y + 29}" text-anchor="middle" font-weight="700">${n.toUpperCase()}</text></g>`;
    const batang = [340, 400, 460, 520];
    return (
      /* calandria */
      tp("cal", `<rect x="296" y="250" width="270" height="250" rx="60" fill="#115e59" stroke="#94a3b8" stroke-width="7"/>` + [0, 1, 2].map((b) => [0, 1, 2, 3, 4].map((k) => `<circle cx="${328 + k * 51}" cy="${300 + b * 74}" r="9" fill="#c2410c" stroke="#cbd5e1" stroke-width="2"/>`).join("")).join("") + teks(431, 524, "calandria, moderator D₂O", "middle")) +
      efek("racun", `<rect x="300" y="254" width="262" height="242" rx="56" fill="#a21caf" opacity=".35"/>`) +
      /* SDS-1 */
      tp("rod", batang.map((x) => `<path d="M${x},96 V150" stroke="#cbd5e1" stroke-width="2"/>`).join("") + gerak("batang", batang.map((x) => `<rect x="${x - 7}" y="60" width="14" height="178" rx="4" fill="#475569" stroke="#e2e8f0" stroke-width="2"/>`).join(""), "cepat")) +
      tp("clutch", `<rect x="316" y="34" width="230" height="44" rx="8" fill="#17222d" stroke="#94a3b8" stroke-width="2"/>` + batang.map((x) => `<circle cx="${x}" cy="56" r="13" fill="#334155" stroke="#facc15" stroke-width="3"/>` + efek("lepas", `<circle cx="${x}" cy="56" r="13" fill="#0b1117" stroke="#f87171" stroke-width="3"/>`)).join("") + teks(431, 24, "kopling elektromagnetik", "middle")) +
      efek("!lepas", `<path class="flow" style="stroke:#facc15" d="M190,94 H254 V56 H316"/>`) + `<path d="M190,94 H254 V56 H316" stroke="#facc15" stroke-opacity=".3" stroke-width="5" fill="none"/>` +
      /* SDS-2 */
      tp("he", kotak(640, 34, 150, 58, "#3b2f14", "#fbbf24", 26) + teks(715, 60, "helium", "middle") + teks(715, 78, "> 8 MPa", "middle", "font-size:13px")) +
      siaga("racun", pipa("M715,92 V174", "#fbbf24", 8)) +
      tp("valve", katup(715, 132, "!racun") + teks(696, 124, "katup cepat,", "end", "font-size:13px") + teks(696, 141, "terbuka bila gagal", "end", "font-size:13px")) +
      tp("tank", [0, 1, 2].map((i) => kotak(630 + i * 60, 176, 46, 90, "#1b2a3a", "#e879f9", 14) + `<clipPath id="kT${i}"><rect x="${632 + i * 60}" y="178" width="42" height="86" rx="12"/></clipPath><g clip-path="url(#kT${i})">${gerak("gd", `<rect x="${632 + i * 60}" y="190" width="42" height="74" fill="#a21caf"/>`, "isi")}</g>`).join("") + `<path d="M653,176 V168 H773 V176" stroke="#fbbf24" stroke-width="5" fill="none"/>` + teks(710, 290, "6 tangki gadolinium (3 digambar)", "middle", "font-size:13px")) +
      tp("noz", [0, 1, 2].map((i) => siaga("racun", pipa(`M${653 + i * 60},266 V${300 + i * 62 + 16} H310`, "#e879f9", 6))).join("")) +
      efek("racun", [0, 1, 2].map((i) => semburan(360 + i * 60, 316 + i * 62, "#f0abfc", [[-20, -34], [0, -40], [20, -34], [-20, 34], [0, 40], [20, 34]], 4)).join("")) +
      /* logika */
      tp("logic1", `<rect x="14" y="40" width="226" height="118" rx="12" fill="#17222d" stroke="#94a3b8" stroke-width="2"/>` + teks(28, 62, "SDS-1: kanal D, E, F", "start", "font-weight:700") + kanal("d", 28, 72) + kanal("e", 84, 72) + kanal("f", 140, 72) + ubah("l1", 28, 144, "0 dari 3 trip", "start", "font-weight:700;fill:#fff")) +
      tp("logic2", `<rect x="14" y="330" width="226" height="118" rx="12" fill="#17222d" stroke="#94a3b8" stroke-width="2"/>` + teks(28, 352, "SDS-2: kanal G, H, J", "start", "font-weight:700") + kanal("g", 28, 362) + kanal("h", 84, 362) + kanal("j", 140, 362) + ubah("l2", 28, 434, "0 dari 3 trip", "start", "font-weight:700;fill:#fff")) +
      tp("det", `<g>${[[350, 262], [512, 262], [431, 340]].map(([x, y]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="30" fill="#facc15"/>`).join("")}</g>` + teks(28, 200, "Detektor terpisah untuk") + teks(28, 218, "tiap kanal dan tiap sistem") + `<path d="M14,232 H240" stroke="#22303d" stroke-width="2"/>`) +
      `<g class="nolink">${teks(28, 260, "Hijau: belum trip", "start", "fill:#86efac")}${teks(28, 280, "Merah: kanal trip", "start", "fill:#fca5a5")}${teks(28, 300, "2 merah = sistem bekerja")}</g>`
    );
  },

  eccs() {
    const loop = (y, kls) =>
      pipa(`M420,${y} H640`, kls ? "#f87171" : "#ef4444", 10) + `<rect x="402" y="${y - 22}" width="20" height="44" rx="6" fill="#38bdf8" stroke="#0b1117"/><rect x="640" y="${y - 22}" width="20" height="44" rx="6" fill="#ef4444" stroke="#0b1117"/><rect x="460" y="${y - 12}" width="140" height="24" rx="5" fill="#115e59" stroke="#94a3b8" stroke-width="2"/><rect x="470" y="${y - 5}" width="120" height="10" fill="#c2410c"/>`;
    return (
      tp("rb", `<path d="M330,525 V110 Q330,14 560,14 Q800,14 800,110 V525 Z" fill="#101b25" stroke="#94a3b8" stroke-width="7"/>`) +
      tp("sump", `<rect x="334" y="492" width="463" height="30" fill="#16314f"/>` + gerak("sump", `<rect x="334" y="492" width="463" height="30" fill="#4338ca"/>`, "isi", "scaleY(0)") + teks(600, 513, "lantai gedung reaktor", "middle")) +
      /* sumber tekanan tinggi */
      tp("gas", kotak(16, 36, 90, 74, "#3b2f14", "#fbbf24", 26) + teks(61, 70, "gas", "middle") + teks(61, 88, "bertekanan", "middle", "font-size:13px")) +
      tp("hpt", kotak(150, 36, 100, 110, "#16314f", "#a78bfa", 22) + `<clipPath id="kH"><rect x="152" y="38" width="96" height="106" rx="20"/></clipPath><g clip-path="url(#kH)">${gerak("hpt", '<rect x="152" y="50" width="96" height="96" fill="#6d5bd0"/>', "isi")}</g>` + teks(200, 88, "tangki", "middle") + teks(200, 106, "ECC", "middle")) +
      siaga("hp", pipa("M106,60 H148", "#fbbf24", 6) + pipa("M200,146 V270 H382 V404 H402 M300,270 V214 H650 V392", W.darurat, 8)) +
      /* dousing */
      tp("dous", kotak(440, 26, 240, 52, "#16314f", "#60a5fa") + gerak("dous", `<rect x="442" y="34" width="236" height="42" rx="6" fill="#2563eb"/>`, "isi") + teks(560, 60, "tangki dousing", "middle")) +
      siaga("mp", pipa("M440,56 H290 V440 H214", "#60a5fa", 7)) +
      siaga("lp", pipa("M336,508 H262 V448 H214", "#818cf8", 8)) +
      siaga("mp lp", pipa("M178,440 H126 M74,440 H40 V300 H360 V414 H400 M360,300 V232 H672 V420 H662", W.darurat, 8)) +
      tp("pump", pompa(196, 440, 20, W.darurat) + teks(196, 482, "2 pompa ECC", "middle")) +
      tp("hx", kotak(74, 414, 52, 52, "#134e4a", "#14b8a6") + teks(100, 445, "HX", "middle") + efek("lp", teks(100, 486, "keluar ±49 °C", "middle", "font-size:13px;fill:#5eead4"))) +
      /* loop utuh */
      tp("ok", loop(170) + teks(530, 146, "loop utuh", "middle")) + efek("iso", silang(380, 170, 12) + silang(684, 170, 12)) +
      /* loop bocor */
      tp("bad", loop(414, 1) + teks(530, 448, "loop yang bocor", "middle")) +
      efek("brk", semburan(398, 432, "#fca5a5", [[-20, 40], [0, 54], [18, 44], [-34, 30]], 7) + peringatan(402, 478, "header putus")) +
      efek("hp mp lp", semburan(412, 414, "#c4b5fd", [[14, -20], [26, 0], [14, 20]], 4) + semburan(650, 414, "#c4b5fd", [[-14, -20], [-26, 0], [-14, 20]], 4)) +
      /* generator uap dan pendinginan paksa */
      tp("sg", `<rect x="716" y="250" width="52" height="120" rx="24" fill="#274b7a" stroke="#cbd5e1" stroke-width="4"/>` + teks(742, 390, "generator", "middle", "font-size:13px") + teks(742, 406, "uap", "middle", "font-size:13px") + siaga("dingin", pipa("M742,250 V120 H818", W.uap, 8)) + teks(790, 110, "MSSV", "end", "font-size:13px")) +
      /* moderator */
      efek("modr", `<rect x="440" y="372" width="180" height="84" rx="20" fill="#2dd4bf" opacity=".22"/>` + panah(530, 428, 530, 452, "#5eead4", 4) + panah(530, 402, 530, 376, "#5eead4", 4)) +
      ubah("p", 560, 108, "10 MPa", "middle", "font-size:20px;font-weight:700;fill:#fff")
    );
  },

  lzc() {
    /* tujuh zona di satu ujung teras; zona kembarannya ada di ujung lain */
    const zona = [[508, 160, 100], [508, 296, 100], [604, 110, 84], [604, 222, 84], [604, 334, 84], [700, 160, 100], [700, 296, 100]];
    return (
      tp("core", `<circle cx="625" cy="262" r="186" fill="#115e59" stroke="#94a3b8" stroke-width="6"/>` + teks(625, 476, "satu ujung teras, 7 dari 14 zona", "middle")) +
      efek("tilt", `<circle class="pulsa" cx="528" cy="210" r="62" fill="#ef4444" opacity=".45"/>`) +
      tp("zona", zona.map(([x, y, h], i) => `<rect x="${x}" y="${y}" width="42" height="${h}" rx="6" fill="#0f2740" stroke="#e2e8f0" stroke-width="2"/>${gerak(`z${i + 1}`, `<rect x="${x + 2}" y="${y + 2}" width="38" height="${h - 4}" rx="4" fill="#2563eb"/>`, "isi", "scaleY(.45)")}<text x="${x + 21}" y="${y + h / 2 + 5}" text-anchor="middle" font-weight="700" style="paint-order:stroke;stroke:#0b1117;stroke-width:3px">${i + 1}</text>`).join("")) +
      /* satu kompartemen diperbesar */
      tp("he", `<rect x="180" y="90" width="120" height="290" rx="16" fill="#3b3620" stroke="#e2e8f0" stroke-width="6"/>` + teks(240, 126, "helium", "middle")) +
      `<clipPath id="kL"><rect x="183" y="93" width="114" height="284" rx="13"/></clipPath><g clip-path="url(#kL)">` + tp("air", gerak("besar", `<rect x="183" y="93" width="114" height="284" fill="#2563eb"/><path d="M183,94 H297" stroke="#bfdbfe" stroke-width="5"/>`, "isi", "scaleY(.45)")) + `</g>` +
      teks(240, 350, "air ringan", "middle") + ubah("lv", 240, 74, "45%", "middle", "font-size:20px;font-weight:700;fill:#fff") +
      tp("in", pipa("M30,180 H200 V210", W.dingin, 7) + katup(100, 180) + teks(100, 160, "katup masuk", "middle") + ubah("kin", 100, 206, "seimbang", "middle", "font-weight:700;fill:#7dd3fc")) +
      tp("out", pipa("M240,382 V440 H60", W.kondensat, 7) + teks(140, 430, "keluar: laju tetap", "middle")) +
      tp("loop", kotak(20, 462, 130, 46, "#17222d", "#94a3b8") + teks(85, 490, "tangki + pompa", "middle", "font-size:13px") + pipa("M60,440 V462", W.kondensat, 7) + pipa("M30,462 V180", W.dingin, 5)) +
      tp("bub", `<path d="M320,60 V366 H286" stroke="#fde68a" stroke-width="4" fill="none"/>` + gelembung([[280, 356], [278, 340], [284, 326]], 4, "#fde68a") + teks(330, 80, "penggelembung") + teks(330, 98, "helium (ukur level)")) +
      efek("naik", panah(340, 300, 340, 230, "#93c5fd", 5) + teks(356, 270, "air naik")) + efek("turun", panah(340, 230, 340, 300, "#fdba74", 5) + teks(356, 270, "air turun")) +
      `<g class="nolink">${teks(330, 400, "daya reaktor")}${ubah("daya", 330, 426, "tetap 100%", "start", "font-size:18px;font-weight:700;fill:#facc15")}</g>`
    );
  },

  fm() {
    const B = 25, x0 = 260, bundel = (i, baru) => `<rect x="${x0 + i * B + 1}" y="258" width="${B - 2}" height="44" rx="4" fill="${baru ? "#fef3c7" : i < 4 ? "#b45309" : "#92400e"}" stroke="#0b1117"/>`;
    const mesin = (sisi) => {
      const s = sisi === "L", x = s ? 10 : 670;
      return gerak(`fm${sisi}`,
        `<rect x="${x}" y="190" width="140" height="180" rx="18" fill="#1e293b" stroke="#facc15" stroke-width="4"/><rect x="${s ? 146 : 652}" y="246" width="22" height="68" rx="4" fill="#475569" stroke="#facc15" stroke-width="3"/>` +
        `<circle cx="${x + 70}" cy="280" r="56" fill="#0f1a24" stroke="#94a3b8" stroke-width="3"/>` +
        Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6, cx = x + 70 + 42 * Math.cos(a), cy = 280 + 42 * Math.sin(a); return `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="8" fill="#334155" stroke="#94a3b8"/>`; }).join("") +
        `<text x="${x + 70}" y="212" text-anchor="middle" class="lbl">${s ? "mesin pengisi" : "mesin penerima"}</text>` + ubah(`m${sisi}`, x + 70, 286, s ? "8 baru" : "kosong", "middle", "font-weight:700;fill:#facc15"), "cepat");
    };
    return (
      tp("cal", `<rect x="250" y="80" width="320" height="380" rx="20" fill="#115e59" stroke="#94a3b8" stroke-width="5"/>` + teks(410, 112, "moderator", "middle") + [150, 190, 370, 410].map((y) => `<rect x="180" y="${y}" width="460" height="18" rx="5" fill="#3f4d5c" stroke="#64748b"/>`).join("")) +
      tp("ef", `<rect x="172" y="246" width="78" height="68" rx="6" fill="#475569" stroke="#cbd5e1" stroke-width="3"/><rect x="570" y="246" width="78" height="68" rx="6" fill="#475569" stroke="#cbd5e1" stroke-width="3"/><rect x="248" y="250" width="324" height="60" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="3"/><rect x="172" y="256" width="476" height="48" fill="#b4233a"/>`) +
      `<clipPath id="kF"><rect x="150" y="250" width="520" height="60"/></clipPath><g clip-path="url(#kF)">` +
      tp("fuel", gerak("baru2", [-7, -6].map((i) => bundel(i, 1)).join("")) + gerak("baru6", [-13, -12, -11, -10, -9, -8].map((i) => bundel(i, 1)).join("")) + gerak("lama", [0, 1, 2, 3].map((i) => bundel(i, 0)).join("")) + gerak("bekas6", [4, 5, 6, 7, 8, 9].map((i) => bundel(i, 0)).join("")) + gerak("bekas2", [10, 11].map((i) => bundel(i, 0)).join(""))) +
      tp("shield", gerak("shL", `<rect x="206" y="258" width="50" height="44" rx="4" fill="#94a3b8" stroke="#0b1117"/>`) + gerak("shR", `<rect x="564" y="258" width="50" height="44" rx="4" fill="#94a3b8" stroke="#0b1117"/>`)) +
      tp("plug", gerak("clL", `<rect x="176" y="254" width="26" height="52" rx="3" fill="#facc15" stroke="#0b1117"/>`) + gerak("clR", `<rect x="618" y="254" width="26" height="52" rx="3" fill="#facc15" stroke="#0b1117"/>`)) +
      tp("ram", gerak("ram", `<rect x="-150" y="272" width="205" height="16" fill="#e2e8f0" stroke="#0b1117"/>`)) + `</g>` +
      tp("fm", mesin("L") + mesin("R")) +
      efek("tekan", `<g class="pulsa"><rect x="162" y="240" width="22" height="80" rx="5" fill="none" stroke="#5eead4" stroke-width="5"/><rect x="636" y="240" width="22" height="80" rx="5" fill="none" stroke="#5eead4" stroke-width="5"/></g>` + teks(172, 340, "uji bocor", "middle", "fill:#5eead4") + teks(648, 340, "uji bocor", "middle", "fill:#5eead4")) +
      tp("flow", panah(300, 338, 520, 338, "#7dd3fc", 4)) + teks(410, 356, "arah pendingin = arah isi ulang", "middle", "font-size:13px") +
      `<g class="nolink"><rect x="190" y="482" width="14" height="14" fill="#facc15"/>${teks(212, 494, "sumbat penutup")}<rect x="330" y="482" width="14" height="14" fill="#94a3b8"/>${teks(352, 494, "sumbat perisai")}<rect x="466" y="482" width="14" height="14" fill="#fef3c7"/>${teks(488, 494, "bundel baru")}<rect x="586" y="482" width="14" height="14" fill="#92400e"/>${teks(608, 494, "bundel lama")}</g>` +
      teks(410, 50, "Reaktor tetap 100% daya. Tekanan kanal ±10 MPa.", "middle")
    );
  },

  pic() {
    return (
      /* sistem primer */
      tp("hts", `<rect x="20" y="404" width="440" height="44" rx="10" fill="#b4233a" stroke="#cbd5e1" stroke-width="3"/>` + teks(240, 432, "header keluar reaktor, 10 MPa / 310 °C", "middle") + `<rect x="20" y="480" width="440" height="36" rx="10" fill="#0c4a6e" stroke="#cbd5e1" stroke-width="3"/>` + teks(240, 503, "sisi masuk pompa primer", "middle")) +
      /* pressurizer */
      tp("iso", siaga("!isol", pipa("M170,330 V404", W.panas, 13)) + katup(170, 366, "isol") + teks(188, 371, "katup isolasi")) +
      tp("prz", `<rect x="110" y="80" width="120" height="250" rx="58" fill="#7c3a12" stroke="#94a3b8" stroke-width="6"/><clipPath id="kP"><rect x="113" y="83" width="114" height="244" rx="55"/></clipPath><g clip-path="url(#kP)">${gerak("lev", '<rect x="113" y="170" width="114" height="160" fill="#b4233a"/><path d="M113,171 H227" stroke="#fecaca" stroke-width="3"/>', "isi")}</g>` + teks(170, 126, "uap D₂O", "middle", "font-size:13px")) +
      tp("heat", [140, 160, 180, 200].map((x) => `<rect x="${x - 4}" y="262" width="8" height="58" rx="4" fill="#64748b"/>`).join("") + efek("panas", [140, 160, 180, 200].map((x) => `<rect x="${x - 4}" y="262" width="8" height="58" rx="4" fill="#facc15"/>`).join("") + gelembung([[140, 250], [160, 236], [180, 252], [200, 240]], 5)) + teks(102, 296, "pemanas", "end")) +
      ubah("p", 170, 109, "10 MPa", "middle", "font-weight:700;fill:#fff") +
      /* bleed uap */
      tp("sb", siaga("uap", pipa("M170,80 V40 H600 V110", W.uap, 8)) + katup(380, 40, "!uap") + teks(380, 24, "katup bleed uap", "middle")) +
      /* degasser condenser */
      tp("deg", kotak(540, 110, 130, 110, "#1b2a3a", "#94a3b8", 40) + `<clipPath id="kG"><rect x="542" y="112" width="126" height="106" rx="38"/></clipPath><g clip-path="url(#kG)">${gerak("deg", '<rect x="542" y="170" width="126" height="50" fill="#be4b62"/>', "isi")}</g>` + `<path d="M556,140 h96 M556,152 h96" stroke="#5eead4" stroke-width="4"/>` + teks(605, 244, "kondensor degasser", "middle")) +
      /* bleed cair dan LRV */
      tp("bleed", siaga("bleed", pipa("M460,424 H520 V190 H540", W.panas, 7)) + katup(520, 320, "!bleed") + teks(508, 300, "katup bleed", "end")) +
      tp("lrv", siaga("lrv", pipa("M400,404 V170 H540", W.panas, 9)) + katup(400, 220, "!lrv") + teks(386, 225, "LRV", "end")) +
      /* pendingin, tangki, pompa umpan */
      siaga("bleed uap lrv", pipa("M670,180 H740 V250", "#fb7185", 7)) + tp("cool", kotak(700, 250, 80, 46, "#134e4a", "#14b8a6") + teks(740, 270, "pendingin", "middle", "font-size:13px") + teks(740, 287, "< 60 °C", "middle", "font-size:13px")) + siaga("bleed uap lrv", pipa("M740,296 V330", "#60a5fa", 7)) +
      tp("tank", kotak(690, 330, 110, 90, "#16314f", "#94a3b8") + gerak("tank", `<rect x="692" y="350" width="106" height="68" fill="#2563eb"/>`, "isi") + teks(745, 380, "tangki", "middle") + teks(745, 398, "D₂O", "middle")) +
      tp("feed", siaga("feed", pipa("M745,420 V500 H660 M620,500 H460", W.dingin, 8)) + pompa(640, 500, 18, W.dingin) + katup(540, 500, "!feed") + teks(640, 474, "pompa umpan", "middle") + teks(540, 526, "katup umpan", "middle")) +
      efek("masuk", panah(142, 396, 142, 344, "#facc15", 4)) + efek("keluar", panah(142, 344, 142, 396, "#facc15", 4)) +
      efek("isol", ["pressurizer terpisah,", "tidak ada bantalan uap", "di sistem primer"].map((s, i) => teks(244, 280 + i * 18, s, "start", "fill:#fca5a5;font-size:13px")).join(""))
    );
  },

  mod() {
    const ring = (n, r) => Array.from({ length: n }, (_, i) => { const a = (2 * Math.PI * i) / n + (n === 18 ? 0.17 : 0); return `<circle cx="${(250 + r * Math.cos(a)).toFixed(1)}" cy="${(270 + r * Math.sin(a)).toFixed(1)}" r="12.5" fill="#c2410c" stroke="#cbd5e1" stroke-width="2"/>`; }).join("");
    return (
      tp("mod", `<rect x="20" y="40" width="460" height="460" rx="24" fill="#115e59" stroke="#94a3b8" stroke-width="5"/>` + teks(40, 72, "moderator D₂O") + ubah("tm", 40, 94, "±70 °C", "start", "font-weight:700;fill:#5eead4")) +
      tp("ct", `<circle cx="250" cy="270" r="166" fill="#e7d9a0" stroke="#e2e8f0" stroke-width="9"/>`) +
      tp("co2", `<circle cx="250" cy="270" r="161" fill="#54502f"/>` + teks(250, 127, "celah CO₂", "middle", "font-size:13px")) +
      efek("didih", [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle class="bub" cx="${(250 + 182 * Math.cos(i * 0.8)).toFixed(0)}" cy="${(270 + 182 * Math.sin(i * 0.8)).toFixed(0)}" r="6" fill="#ccfbf1" style="animation-delay:${i * 0.2}s"/>`).join("")) +
      tp("pt", gerak("pt", `<circle cx="250" cy="270" r="126" fill="none" stroke="#94a3b8" stroke-width="13"/>`, "tengah") + efek("merah", gerak("pt", `<circle cx="250" cy="270" r="126" fill="none" stroke="#ef4444" stroke-width="13"/>`, "tengah"))) +
      tp("d2o", efek("!kosong", `<circle cx="250" cy="270" r="119" fill="#9f1239"/>`) + efek("kosong", `<circle cx="250" cy="270" r="118" fill="#3b2414" opacity=".8"/>`)) +
      tp("fuel", `<circle cx="250" cy="270" r="12.5" fill="#c2410c" stroke="#cbd5e1" stroke-width="2"/>` + ring(6, 33) + ring(12, 66) + ring(18, 99) + efek("pijar", `<circle class="pulsa" cx="250" cy="270" r="112" fill="#facc15" opacity=".3"/>`)) +
      efek("radiasi", [0, 60, 120, 180, 240, 300].map((g) => { const a = ((g + 30) * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return panah(250 + 118 * c, 270 + 118 * s, 250 + 206 * c, 270 + 206 * s, "#fde047", 5); }).join("")) +
      garis("M394,187 L496,166") + teks(502, 170, "pipa calandria") + garis("M374,247 L496,204") + teks(502, 208, "pipa tekan") +
      /* sirkuit moderator */
      tp("circ", siaga("!modmati", pipa("M480,420 H590 M626,420 H690 V320 M690,230 V130 H480", W.moderator, 10)) + pompa(608, 420, 20, W.moderator) + teks(608, 462, "pompa moderator", "middle")) +
      tp("hx", kotak(646, 230, 88, 90, "#134e4a", "#14b8a6") + teks(690, 270, "penukar", "middle") + teks(690, 288, "panas", "middle") + siaga("!modmati", pipa("M734,255 H810", W.lautHangat, 5, gelap) + pipa("M810,295 H734", W.laut, 5))) +
      `<g class="nolink">${kotak(500, 30, 306, 78, "#17222d", "#facc15")}${teks(516, 56, "suhu bahan bakar")}${ubah("tf", 792, 56, "normal", "end", "font-weight:700;fill:#fdba74")}${teks(516, 88, "panas pergi ke")}${ubah("ke", 792, 88, "pendingin D₂O", "end", "font-weight:700;fill:#5eead4")}</g>` +
      efek("modmati", silang(608, 420, 24))
    );
  },
};
