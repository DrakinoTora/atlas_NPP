/* Gambar rinci sistem BWR. Semua memakai viewBox 820×540. */
GAMBAR.bwr = {
  eccs() {
    const pm = (id, x, y, nama, dy = 36) => tp(id, pompa(x, y, 17, W.darurat) + teks(x, y + dy, nama, "middle"));
    const lpci = [["A", 290], ["B", 370], ["C", 450]].map(([n, y], i) =>
      siaga(n === "C" ? "lpci minl" : "lpci minl kolam", pipa(`M626,${455 + i * 12} H${672 + i * 10} V${y} H702`, W.darurat, 5)) +
      siaga("lpci", pipa(`M738,${y} H${n === "C" ? 760 : 795 - i * 12} V${210 + i * 10} H524`, W.darurat, 5)) +
      (n === "C" ? "" : siaga("kolam", pipa(`M738,${y} H762`, "#5eead4", 6))) +
      tp("lpci", pompa(720, y, 16, W.darurat) + teks(720, y - 22, `LPCI ${n}`, "middle", "font-size:13px"))).join("");
    return (
      /* pengungkung Mark II */
      tp("dw", `<path d="M395,20 H575 L645,392 H325 Z" fill="#101b25" stroke="#94a3b8" stroke-width="5"/>` + teks(398, 378, "drywell")) +
      tp("pool", `<rect x="325" y="392" width="320" height="130" fill="#101b25" stroke="#94a3b8" stroke-width="5"/><rect x="328" y="428" width="314" height="91" fill="#1e3a8a"/>` + teks(485, 510, "kolam supresi", "middle")) +
      /* sumber air */
      tp("cst", kotak(20, 40, 120, 130, "#16314f", "#94a3b8") + `<rect x="23" y="70" width="114" height="97" fill="#2563eb"/>` + teks(80, 120, "tangki", "middle") + teks(80, 138, "kondensat", "middle")) +
      siaga("hpcs", pipa("M140,150 H190 V200 H202", W.kondensat, 6)) + siaga("hpcsp", pipa("M328,470 H160 V206 H202", W.darurat, 6)) +
      siaga("hpcs hpcsp", pipa("M237,200 H290 V150 H452", W.darurat, 7)) +
      siaga("lpcs minl", pipa("M328,490 H180 V400 H202", W.darurat, 6)) + siaga("lpcs", pipa("M237,400 H308 V176 H452", W.darurat, 7)) +
      pm("hpcs", 220, 200, "HPCS") + pm("lpcs", 220, 400, "LPCS") +
      tp("dg", kotak(40, 250, 90, 44, "#17222d", "#facc15") + teks(85, 269, "diesel khusus", "middle", "font-size:13px") + teks(85, 285, "divisi 3", "middle", "font-size:13px")) + efek("nodg", silang(85, 272, 22)) +
      lpci + tp("hx", kotak(762, 274, 34, 112, "#134e4a", "#14b8a6", 6) + teks(779, 335, "HX", "middle", "font-size:13px")) +
      siaga("kolam", pipa("M779,386 V500 H645", "#5eead4", 5)) +
      /* bejana */
      tp("rpv", `<rect x="430" y="46" width="110" height="300" rx="52" fill="#3a2513" stroke="#94a3b8" stroke-width="6"/><clipPath id="kB1"><rect x="433" y="49" width="104" height="294" rx="50"/></clipPath><g clip-path="url(#kB1)">${gerak("lev", '<rect x="433" y="112" width="104" height="234" fill="#1d4ed8"/><path d="M433,113 H537" stroke="#bfdbfe" stroke-width="3"/>', "isi")}</g><rect x="456" y="232" width="58" height="80" fill="url(#gCore)"/><rect x="456" y="232" width="58" height="80" fill="url(#batang)"/><path d="M450,140 V318 M520,140 V318" stroke="#94a3b8" stroke-width="3"/>`) +
      `<path d="M452,150 H518 M452,176 H518" stroke="#c4b5fd" stroke-width="4"/>` +
      efek("hpcs hpcsp", semburan(485, 154, "#c4b5fd", [[-22, 40], [0, 50], [22, 40]], 4)) + efek("lpcs", semburan(485, 180, "#c4b5fd", [[-24, 34], [0, 42], [24, 34]], 5)) +
      `<g class="nolink">${[["L8", 92], ["L2", 168], ["L1", 206]].map(([t, y]) => `<path d="M424,${y} H436" stroke="#facc15" stroke-width="3"/>` + teks(420, y + 5, t, "end", "font-size:13px;fill:#facc15")).join("")}</g>` +
      ubah("p", 485, 76, "7,1 MPa", "middle", "font-size:16px;font-weight:700;fill:#fff") +
      /* ADS */
      tp("ads", siaga("ads", pipa("M538,96 H592 V470 H560", W.uap, 8)) + katup(592, 250, "!ads") + teks(606, 254, "ADS")) +
      efek("ads", gelembung([[545, 480], [560, 468], [575, 482], [530, 470]], 5)) +
      efek("brk", semburan(430, 330, "#fca5a5", [[-40, 20], [-50, 36], [-30, 44]], 6) + peringatan(392, 342, "bocor", "end"))
    );
  },

  jet() {
    const kolomTeras = [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${84 + i * 32}" y="170" width="22" height="200" fill="url(#gCore)"/><rect x="${84 + i * 32}" y="170" width="22" height="200" fill="url(#batang)"/>`).join("");
    return (
      `<path d="M30,60 V470 Q30,525 110,525 H470 Q560,525 560,450 V60" fill="#12263d" stroke="#94a3b8" stroke-width="8"/>` +
      `<clipPath id="kJ"><path d="M34,64 V470 Q34,521 110,521 H470 Q556,521 556,450 V64 Z"/></clipPath><g clip-path="url(#kJ)">` +
      gerak("lev", `<rect x="30" y="78" width="530" height="460" fill="#1d4ed8" opacity=".75"/><path d="M30,79 H560" stroke="#bfdbfe" stroke-width="3"/>`, "isi") + `</g>` +
      tp("core", kolomTeras + teks(170, 160, "teras", "middle")) +
      efek("brk", `<path d="M34,237 H300" stroke="#facc15" stroke-width="3" stroke-dasharray="8 6"/>` + teks(590, 204, "garis kuning = 2/3 tinggi teras", "start", "fill:#facc15")) +
      tp("shroud", `<path d="M300,90 V420" stroke="#cbd5e1" stroke-width="8"/><path d="M300,420 H344 M456,420 H556" stroke="#cbd5e1" stroke-width="8"/>` + teks(290, 112, "shroud", "end")) +
      /* aliran teras */
      `<g class="alir">${pipa("M400,470 Q400,500 340,500 H180 V380", "#60a5fa", 8)}</g>` +
      efek("!brk", panah(180, 150, 180, 100, "#e6edf3", 4)) +
      /* riser dan nosel */
      tp("riser", siaga("pompa", pipa("M556,330 H505 V126 Q505,86 452,86 Q400,86 400,118", W.darurat, 13)) + teks(522, 208, "riser")) +
      tp("nosel", `<path d="M386,112 H414 L406,142 H394 Z" fill="#c4b5fd" stroke="#0b1117"/>` + garis("M392,130 L336,196") + teks(332, 206, "nosel", "end")) +
      efek("pompa", `<path d="M400,142 V300" stroke="#ede9fe" stroke-width="7" opacity=".85"/><path class="flow" style="animation-duration:.4s" d="M400,142 V300"/>`) +
      /* isapan, mixer, diffuser */
      tp("isap", efek("pompa natc", panah(344, 110, 372, 150, "#7dd3fc", 5) + panah(460, 100, 428, 150, "#7dd3fc", 5)) + teks(336, 102, "air terisap", "middle", "font-size:13px;fill:#7dd3fc")) +
      tp("mixer", `<path d="M362,146 Q380,158 380,180 V318 M438,146 Q420,158 420,180 V318" fill="none" stroke="#e2e8f0" stroke-width="6"/>` + teks(430, 262, "mixer")) +
      tp("diff", `<path d="M380,318 L352,426 V446 M420,318 L448,426 V446" fill="none" stroke="#e2e8f0" stroke-width="6"/>` + teks(452, 384, "diffuser")) +
      efek("pompa natc", panah(400, 340, 400, 420, "#e6edf3", 5)) +
      /* loop luar */
      tp("pump", siaga("pompa", pipa("M556,470 H690 V440", W.darurat, 13) + pipa("M690,396 V330 H562", W.darurat, 13)) + pompa(690, 418, 26, W.darurat, "pr") + teks(726, 414, "pompa") + teks(726, 432, "resirkulasi")) +
      efek("brk", silang(630, 470, 18) + semburan(630, 470, "#fca5a5", [[20, 40], [44, 30], [0, 48]], 7) + peringatan(650, 530, "pipa isap putus")) +
      /* angka */
      `<g class="nolink">${teks(590, 90, "aliran teras", "start")}${ubah("qt", 800, 90, "100%", "end", "font-size:20px;font-weight:700;fill:#fff")}${teks(590, 124, "digerakkan pompa")}${ubah("qd", 800, 124, "1/3", "end", "font-size:20px;font-weight:700;fill:#c4b5fd")}${teks(590, 158, "terisap dari annulus")}${ubah("qs", 800, 158, "2/3", "end", "font-size:20px;font-weight:700;fill:#7dd3fc")}</g>`
    );
  },

  sep() {
    const tabung = [250, 330, 410, 490, 570].map((x) =>
      `<rect x="${x - 10}" y="330" width="20" height="120" fill="#7f6a4d" stroke="#cbd5e1"/><rect x="${x - 24}" y="196" width="48" height="140" rx="5" fill="#1f2d3b" stroke="#cbd5e1" stroke-width="2"/>` +
      [214, 258, 302].map((y) => `<path d="M${x - 15},${y + 14} q15,-14 30,0 M${x - 15},${y + 5} q15,-14 30,0" stroke="#7dd3fc" fill="none" stroke-width="2"/>`).join("")).join("");
    return (
      `<path d="M120,520 V150 Q120,18 410,18 Q700,18 700,150 V520" fill="#2d1f12" stroke="#94a3b8" stroke-width="9"/>` +
      `<clipPath id="kS"><path d="M125,540 V150 Q125,23 410,23 Q695,23 695,150 V540 Z"/></clipPath><g clip-path="url(#kS)">` +
      tp("level", gerak("lev", `<rect x="120" y="290" width="580" height="400" fill="#1d4ed8"/><path d="M120,291 H700" stroke="#bfdbfe" stroke-width="4"/>`)) + `</g>` +
      tp("plenum", `<path d="M205,540 V470 Q205,450 230,450 H590 Q615,450 615,470 V540" fill="#5b4a33" stroke="#cbd5e1" stroke-width="6"/>` + gelembung([[260, 520], [300, 500], [350, 525], [400, 505], [450, 522], [500, 500], [550, 520]], 7) + teks(410, 485, "campuran air–uap dari teras", "middle")) +
      tp("sep", tabung) +
      efek("!kering", gelembung([[250, 420], [330, 400], [410, 425], [490, 405], [570, 420]], 5)) +
      [250, 330, 410, 490, 570].map((x) => panah(x, 190, x, 168, "#fdba74", 3)).join("") +
      efek("!bawah", [290, 370, 450, 530].map((x) => panah(x, 316, x, 350, "#93c5fd", 3)).join("")) +
      tp("dry", `<path d="M190,150 H630" stroke="#cbd5e1" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5].map((k) => `<rect x="${208 + k * 70}" y="82" width="52" height="66" fill="#1f2d3b" stroke="#cbd5e1" stroke-width="2"/>` + [0, 1, 2].map((i) => `<path d="M${218 + k * 70 + i * 15},88 l6,9 -6,9 6,9 -6,9 6,9 -6,9" fill="none" stroke="#e2e8f0" stroke-width="2"/>`).join("")).join("")) +
      tp("drain", `<path d="M196,150 V300 M624,150 V300" stroke="#93c5fd" stroke-width="4" stroke-dasharray="5 6"/>`) +
      tp("out", pipa("M660,110 H800", W.uap, 16) + ubah("uap", 800, 92, "uap < 0,1% air", "end")) +
      tp("feed", pipa("M20,370 H170", W.umpan, 11) + `<circle cx="170" cy="370" r="8" fill="#94a3b8"/><circle cx="650" cy="370" r="8" fill="#94a3b8"/>` + teks(20, 352, "air umpan")) +
      efek("basah", [230, 300, 370, 440, 510, 580].map((x, i) => `<circle class="jet" cx="${x}" cy="160" r="4" fill="#93c5fd" style="--dx:6px;--dy:-70px;animation-delay:${i * 0.2}s"/>`).join("") + peringatan(410, 66, "air ikut terbawa ke turbin")) +
      efek("bawah", gelembung([[160, 470], [172, 440], [650, 468], [662, 440], [156, 500], [668, 505]], 6, "#fed7aa") + peringatan(410, 526, "uap ikut turun ke jet pump")) +
      panah(152, 400, 152, 500, "#93c5fd", 4) + panah(668, 400, 668, 500, "#93c5fd", 4) +
      `<g class="nolink"><path d="M112,230 H128 M112,330 H128" stroke="#facc15" stroke-width="4"/>${teks(106, 235, "L8", "end", "fill:#facc15")}${teks(106, 335, "L3", "end", "fill:#facc15")}${teks(716, 250, "separator")}${teks(716, 268, "3 tingkat")}${teks(716, 140, "pengering", "start")}${teks(716, 480, "downcomer")}</g>`
    );
  },

  mk2() {
    const vent = [270, 340, 480, 550];
    return (
      tp("dw", `<path d="M310,20 H510 L610,280 H210 Z" fill="#101b25" stroke="#94a3b8" stroke-width="7"/>` + teks(318, 46, "drywell", "start") + teks(318, 64, "nitrogen", "start", "font-size:13px")) +
      tp("ww", `<rect x="210" y="280" width="400" height="235" fill="#101b25" stroke="#94a3b8" stroke-width="7"/>` + teks(622, 500, "wetwell")) +
      efek("uapdw", `<path d="M312,24 H508 L606,277 H214 Z" fill="#fb923c" opacity=".3"/>` + gelembung([[300, 230], [340, 180], [480, 200], [520, 240], [540, 180], [290, 260]], 6, "#fed7aa")) +
      `<clipPath id="kM"><rect x="214" y="284" width="392" height="227"/></clipPath><g clip-path="url(#kM)">` +
      tp("pool", gerak("air", `<rect x="214" y="370" width="392" height="200" fill="#1e40af"/><path d="M214,371 H606" stroke="#bfdbfe" stroke-width="4"/>`)) + `</g>` +
      tp("floor", `<rect x="207" y="272" width="406" height="16" fill="url(#beton)" stroke="#94a3b8"/>`) +
      /* pipa vent: kolom air di dalamnya terdorong keluar */
      tp("vent", vent.map((x) => `<rect x="${x - 10}" y="262" width="20" height="178" fill="#0b1117" stroke="#e2e8f0" stroke-width="3"/>`).join("") +
        `<clipPath id="kV">${vent.map((x) => `<rect x="${x - 8}" y="264" width="16" height="175"/>`).join("")}</clipPath><g clip-path="url(#kV)">${gerak("kolom", vent.map((x) => `<rect x="${x - 8}" y="370" width="16" height="70" fill="#1e40af"/>`).join(""))}</g>`) +
      efek("alirvent", vent.map((x) => `<path class="flow" d="M${x},268 V436"/>`).join("")) +
      efek("udara", vent.map((x) => `<ellipse class="pulsa" cx="${x}" cy="456" rx="32" ry="20" fill="#e2e8f0" opacity=".55"/>`).join("") + teks(410, 504, "gelembung nitrogen", "middle")) +
      efek("kond", vent.map((x) => `<ellipse class="pulsa" cx="${x}" cy="448" rx="15" ry="11" fill="#fdba74"/>`).join("") + teks(410, 504, "uap mengembun di mulut pipa", "middle")) +
      efek("chug", vent.map((x) => panah(x, 466, x, 410, "#93c5fd", 4)).join("") + teks(410, 504, "air tersedot masuk pipa, berulang", "middle")) +
      /* bejana */
      tp("rpv", `<rect x="370" y="70" width="80" height="180" rx="38" fill="#2b1d12" stroke="#94a3b8" stroke-width="5"/><rect x="388" y="150" width="44" height="60" fill="url(#gCore)"/><path d="M386,250 V515 M434,250 V515" stroke="#64748b" stroke-width="9"/>`) +
      efek("brk", semburan(452, 190, "#fdba74", [[40, -20], [60, 6], [50, 30], [66, -8]], 8) + peringatan(500, 150, "pipa putus", "start")) +
      /* pemecah vakum dan semprotan */
      tp("vb", `<path d="M592,288 V262 H576" stroke="#94a3b8" stroke-width="6" fill="none"/>` + katup(584, 262, "!balik") + efek("balik", panah(592, 330, 592, 292, "#5eead4", 4))) + teks(622, 262, "pemecah vakum") +
      tp("spray", siaga("semprot", pipa("M610,470 H700 V120 H556", "#5eead4", 7) + pompa(700, 400, 17, "#5eead4") + kotak(680, 290, 40, 60, "#134e4a", "#14b8a6") ) + teks(730, 324, "HX RHR") + teks(730, 404, "pompa RHR")) +
      efek("semprot", semburan(540, 124, "#5eead4", [[-30, 60], [-10, 70], [-50, 46]], 5)) +
      tp("srv", `<path d="M372,96 H236 V470" stroke="#64748b" stroke-width="5" fill="none"/>` + `<circle cx="236" cy="474" r="9" fill="#94a3b8"/>` + teks(228, 210, "SRV ke dasar kolam", "end", "font-size:13px")) +
      /* alat ukur */
      `<g class="nolink">${kotak(16, 300, 172, 104, "#17222d", "#facc15")}${teks(28, 324, "tekanan drywell")}${ubah("pd", 176, 348, "normal", "end", "font-weight:700;fill:#fdba74")}${teks(28, 372, "tekanan wetwell")}${ubah("pw", 176, 394, "normal", "end", "font-weight:700;fill:#93c5fd")}</g>`
    );
  },

  rcic() {
    return (
      tp("pool", `<rect x="30" y="400" width="360" height="125" rx="8" fill="#101b25" stroke="#94a3b8" stroke-width="5"/><rect x="33" y="430" width="354" height="92" fill="#1e3a8a"/>` + efek("panas", `<rect x="33" y="430" width="354" height="92" fill="#b91c1c" opacity=".4"/>`) + teks(56, 512, "kolam supresi") + ubah("tk", 376, 512, "", "end")) +
      tp("rpv", `<rect x="70" y="50" width="130" height="310" rx="60" fill="#3a2513" stroke="#94a3b8" stroke-width="7"/><clipPath id="kR"><rect x="74" y="54" width="122" height="302" rx="56"/></clipPath><g clip-path="url(#kR)">${gerak("lev", '<rect x="74" y="140" width="122" height="220" fill="#1d4ed8"/><path d="M74,141 H196" stroke="#bfdbfe" stroke-width="3"/>', "isi")}</g><rect x="100" y="240" width="70" height="80" fill="url(#gCore)"/><rect x="100" y="240" width="70" height="80" fill="url(#batang)"/>` + gelembung([[115, 230], [135, 210], [155, 226]], 4)) +
      ubah("p", 135, 88, "7,1 MPa", "middle", "font-weight:700;fill:#fff") +
      `<g class="nolink">${[["L8", 118], ["L2", 186], ["TAF", 240]].map(([t, y]) => `<path d="M62,${y} H76" stroke="#facc15" stroke-width="3"/>` + teks(56, y + 5, t, "end", "font-size:13px;fill:#facc15")).join("")}</g>` +
      /* jalur uap utama tertutup */
      tp("msiv", siaga("normal", pipa("M198,100 H800", W.uap, 10)) + katup(330, 100, "!normal") + katup(380, 100, "!normal") + teks(355, 80, "MSIV", "middle") + teks(800, 82, "ke turbin", "end")) +
      tp("srv", siaga("srv", pipa("M250,100 V470 H280", W.uap, 7)) + katup(250, 210, "!srv") + teks(236, 236, "SRV", "end")) + efek("srv", gelembung([[290, 480], [305, 468], [320, 482], [275, 476]], 5)) +
      /* RCIC */
      tp("turb", siaga("rcic", pipa("M290,100 V180 H500", W.uap, 5) + pipa("M545,204 V452 H340", W.uapBasah, 6)) + `<path d="M500,166 L570,150 V210 L500,194 Z" fill="#1e293b" stroke="${W.uap}" stroke-width="3"/>` + teks(534, 138, "turbin RCIC", "middle")) +
      `<path d="M570,180 H630" stroke="#94a3b8" stroke-width="6"/>` + efek("rcic", `<path class="flow" style="animation-duration:.5s" d="M570,180 H630"/>`) +
      tp("pump", pompa(650, 180, 20, W.darurat) + teks(650, 144, "pompa", "middle")) +
      siaga("rcic", pipa("M650,200 V310 H202", W.darurat, 8)) + teks(440, 300, "lewat pipa air umpan", "middle", "font-size:13px") +
      tp("cst", kotak(700, 230, 104, 130, "#16314f", "#94a3b8") + gerak("cst", `<rect x="702" y="252" width="100" height="106" fill="#2563eb"/>`, "isi") + teks(752, 300, "tangki", "middle") + teks(752, 318, "kondensat", "middle")) +
      siaga("daricst", pipa("M752,230 V180 H670", W.kondensat, 7)) + siaga("darikolam", pipa("M386,490 H690 V190 H670", W.darurat, 7)) +
      tp("dc", kotak(560, 400, 110, 60, "#17222d", "#facc15") + teks(615, 425, "baterai DC", "middle") + ubah("bat", 615, 446, "siap", "middle", "font-size:13px;fill:#facc15")) + efek("habis", silang(615, 430, 26))
    );
  },

  crd() {
    const takik = Array.from({ length: 12 }, (_, i) => `<path d="M188,${-30 + i * 36} h44 v22 l-8,8 v6 h8 h-44 h8 v-6 l-8,-8 Z" fill="#cbd5e1"/>`).join("");
    const kol = (id, x, y, n, t) => tp(id, katup(x, y, `!${n}`) + teks(x, y - 13, t, "middle", "font-size:13px"));
    return (
      /* mekanisme: silinder, torak, tabung bertakik */
      `<text x="210" y="24" text-anchor="middle" class="lbl">ke bilah kendali</text>` +
      tp("cyl", `<rect x="150" y="40" width="120" height="450" rx="8" fill="#13293f" stroke="#94a3b8" stroke-width="6"/>`) +
      `<clipPath id="kC"><rect x="153" y="30" width="114" height="457"/></clipPath><g clip-path="url(#kC)">` +
      efek("bawahP", `<rect x="153" y="300" width="114" height="190" fill="#f59e0b" opacity=".35"/>`) + efek("atasP", `<rect x="153" y="190" width="114" height="200" fill="#38bdf8" opacity=".3"/>`) +
      tp("index", gerak("batang", takik + `<rect x="198" y="-60" width="24" height="460" fill="#94a3b8"/>`, "cepat")) +
      tp("piston", gerak("torak", `<rect x="155" y="396" width="110" height="30" rx="4" fill="#e2e8f0" stroke="#0b1117"/><rect x="155" y="404" width="110" height="5" fill="#475569"/>`, "cepat")) + `</g>` +
      tp("collet", gerak("cl", `<path d="M156,150 h18 l14,12 -14,6 h-18 Z" fill="#facc15" stroke="#0b1117"/>`, "cepat") + gerak("cr", `<path d="M264,150 h-18 l-14,12 14,6 h18 Z" fill="#facc15" stroke="#0b1117"/>`, "cepat") + teks(140, 164, "collet", "end")) +
      teks(140, 420, "torak", "end") + teks(140, 300, "tabung", "end") + teks(140, 318, "bertakik", "end") +
      tp("ball", `<rect x="60" y="452" width="90" height="24" fill="#13293f" stroke="#94a3b8" stroke-width="3"/><circle cx="104" cy="464" r="9" fill="#e2e8f0"/>` + siaga("ball", pipa("M24,464 H88 M118,464 H156", "#fb923c", 7)) + teks(24, 446, "air reaktor 7,1 MPa", "start", "font-size:13px")) +
      /* jalur bawah torak (P-under) dan atas torak (P-over) */
      siaga("scram", pipa("M560,440 H460 V470 H272", "#f59e0b", 9)) + siaga("scram ball", pipa("M272,90 H460 V70 H640", "#fca5a5", 9)) +
      siaga("sisip", pipa("M700,290 H400 V470 H272", W.darurat, 6) + pipa("M272,90 H360 V240 H700", "#94a3b8", 6)) +
      siaga("tarik", pipa("M700,290 H430 V90 H272", W.darurat, 6) + pipa("M272,470 H330 V240 H700", "#94a3b8", 6)) +
      siaga("dingin", pipa("M700,340 H520 V470 H272", "#7dd3fc", 3)) +
      /* HCU */
      tp("acc", kotak(560, 390, 80, 130, "#16314f", "#f59e0b", 14) + gerak("acc", `<rect x="563" y="393" width="74" height="72" rx="10" fill="#f59e0b" opacity=".8"/>`, "isi") + teks(600, 428, "air", "middle") + teks(600, 504, "N₂", "middle") + teks(650, 452, "akumulator") + ubah("pa", 650, 472, "9,7 MPa", "start", "font-weight:700;fill:#fbbf24")) +
      kol("sin", 500, 440, "scram", "katup scram masuk") + kol("sout", 560, 70, "scram", "katup scram keluar") +
      tp("sdv", kotak(640, 40, 150, 60, "#1b2a3a", "#fca5a5", 24) + `<clipPath id="kD"><rect x="642" y="42" width="146" height="56" rx="22"/></clipPath><g clip-path="url(#kD)">${gerak("sdv", '<rect x="642" y="42" width="146" height="56" fill="#b91c1c"/>', "isi", "scaleY(0)")}</g>` + teks(715, 66, "volume buangan", "middle", "font-size:13px") + ubah("psdv", 715, 84, "kosong, ±1 atm", "middle", "font-size:13px")) +
      tp("dcv", teks(560, 228, "header buangan", "middle", "font-size:13px") + teks(560, 278, "header penggerak +1,8 MPa", "middle", "font-size:13px") + teks(620, 358, "air pendingin", "middle", "font-size:13px") + kotak(700, 222, 100, 136, "#17222d", "#94a3b8") + teks(750, 284, "katup arah", "middle", "font-size:13px") + teks(750, 302, "dan pompa CRD", "middle", "font-size:13px")) +
      efek("naik", panah(300, 380, 300, 320, "#facc15", 5)) + efek("turun", panah(300, 320, 300, 380, "#facc15", 5))
    );
  },
};
