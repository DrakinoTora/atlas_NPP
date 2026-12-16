/* Gambar rinci sistem FBR. Semua memakai viewBox 820×540. Na = natrium. */
(() => {
  const NP = W.naPanas, ND = W.naDingin;
  const inti = (x, y, r, warna, nama, sub) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${warna}" stroke="#0b1117" stroke-width="3"/><text x="${x}" y="${y + 1}" text-anchor="middle" style="font-size:19px;font-weight:700;fill:#0b1117">${nama}</text><text x="${x}" y="${y + 19}" text-anchor="middle" style="font-size:12px;fill:#0b1117">${sub}</text>`;

  GAMBAR.fbr = {
    kolam() {
      return (
        tp("guard", `<path d="M160,70 V400 Q160,520 410,520 Q660,520 660,400 V70" fill="#0b1117" stroke="#78909c" stroke-width="8"/>`) +
        `<path d="M184,70 V392 Q184,496 410,496 Q636,496 636,392 V70" fill="#12283f" stroke="#cbd5e1" stroke-width="6"/>` +
        tp("cold", `<path d="M187,300 H320 V356 H500 V300 H633 V392 Q633,493 410,493 Q187,493 187,392 Z" fill="#0c4a6e"/>` + ubah("bawah", 410, 482, "354 °C", "middle", "font-weight:700;fill:#7dd3fc")) +
        tp("hot", `<path d="M187,130 H633 V300 H500 V356 H320 V300 H187 Z" fill="#7f1d1d"/>` + ubah("atas", 320, 210, "547 °C", "middle", "font-weight:700;font-size:20px;fill:#fecaca")) +
        tp("argon", `<rect x="187" y="70" width="446" height="61" fill="#1e293b"/>` + gerak("muka", `<rect x="187" y="104" width="446" height="27" fill="#7f1d1d"/><path d="M187,104 H633" stroke="#fca5a5" stroke-width="3"/>`) + teks(410, 92, "argon", "middle")) +
        tp("sekat", `<path d="M187,300 H320 V356 H500 V300 H633" fill="none" stroke="#e2e8f0" stroke-width="5"/>`) +
        `<rect x="130" y="46" width="560" height="26" rx="4" fill="#374151" stroke="#94a3b8" stroke-width="2"/>` +
        tp("teras", `<rect x="340" y="396" width="140" height="18" fill="#475569"/><rect x="350" y="336" width="120" height="58" fill="url(#gCore)"/><rect x="350" y="336" width="120" height="58" fill="url(#batang)"/>` + teks(410, 370, "teras", "middle")) +
        tp("pompa", `<path d="M240,46 V380" stroke="#94a3b8" stroke-width="8"/><rect x="222" y="8" width="36" height="40" rx="6" fill="#475569" stroke="#cbd5e1"/>${pompa(240, 396, 22, "#7dd3fc", "pk")}` + teks(266, 28, "motor") + efek("alami", silang(240, 396, 16))) +
        tp("ihx", `<rect x="550" y="130" width="56" height="268" rx="12" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/>` + pipa("M568,18 V380", ND, 5) + pipa("M590,380 V18", NP, 5) + teks(616, 28, "sekunder")) +
        /* aliran primer */
        siaga("pompa", pipa("M262,404 H340", W.dingin, 8) + pipa("M410,336 V270", W.panas, 10) + pipa("M440,290 V180 H550", W.panas, 9) + pipa("M578,400 V462 H240 V420", W.dingin, 9)) +
        efek("alami", `<g style="--k:3">${pipa("M262,404 H340", W.dingin, 4) + pipa("M440,330 V180 H550", W.panas, 5) + pipa("M578,400 V462 H240 V420", W.dingin, 5)}</g>` + peringatan(320, 240, "naik karena ringan")) +
        efek("bocor", semburan(640, 400, "#fca5a5", [[10, 20], [12, 34], [6, 48]], 6) + `<path d="M164,404 Q170,500 410,514 Q650,500 656,404 V440 Q640,508 410,516 Q180,508 164,440 Z" fill="#f59e0b"/>` + peringatan(738, 420, "tertahan di celah", "middle")) +
        efek("ihxbocor", semburan(556, 250, NP, [[-40, -20], [-46, 0], [-40, 20]], 6) + peringatan(320, 240, "natrium bersih masuk", "middle")) +
        teks(40, 330, "bejana") + teks(40, 348, "pelindung") + garis("M104,338 H158")
      );
    },

    biak() {
      const X = [100, 300, 490, 680];
      return (
        tp("pu", inti(X[0], 190, 50, "#fbbf24", "Pu-239", "fisil")) +
        tp("u8", inti(X[1], 190, 50, "#94a3b8", "U-238", "99,3% U alam")) +
        tp("u9", inti(X[2], 190, 46, "#7dd3fc", "U-239", "23,5 menit")) +
        tp("np", inti(X[3], 190, 46, "#a78bfa", "Np-239", "2,36 hari")) +
        tp("pu2", inti(X[3], 400, 50, "#fbbf24", "Pu-239", "baru")) +
        tp("olah", kotak(300, 366, 190, 70, "#1f2937", "#94a3b8") + teks(395, 396, "pabrik olah ulang", "middle") + teks(395, 416, "dan pembuatan MOX", "middle", "font-size:13px")) +
        `<g opacity=".45">${panah(156, 190, 244, 190)}${panah(354, 190, 438, 190)}${panah(540, 190, 628, 190)}${panah(680, 240, 680, 344)}${panah(626, 400, 498, 400)}<path d="M300,400 H100 V246" fill="none" stroke="#e6edf3" stroke-width="3"/>${panah(100, 270, 100, 246)}</g>` +
        efek("fisi", semburan(100, 190, "#fde047", [[-50, -80], [0, -96], [50, -80]], 8) + `<circle cx="66" cy="300" r="20" fill="#fb923c"/><circle cx="134" cy="306" r="16" fill="#fb923c"/>` + teks(160, 310, "dua pecahan fisi", "start", "font-size:13px") + teks(100, 66, "±2,9 neutron baru", "middle", "fill:#fde047")) +
        efek("tangkap", `<g class="pulsa">${panah(156, 190, 244, 190, "#fde047", 5)}</g>` + teks(200, 172, "neutron", "middle", "fill:#fde047")) +
        efek("luruh1", semburan(490, 150, "#f9a8d4", [[0, -60], [34, -50]], 6) + teks(490, 76, "keluar 1 elektron", "middle", "fill:#f9a8d4") + panah(354, 190, 438, 190, "#fde047", 5)) +
        efek("luruh2", semburan(680, 150, "#f9a8d4", [[0, -60], [34, -50]], 6) + teks(680, 76, "keluar 1 elektron", "middle", "fill:#f9a8d4") + panah(680, 240, 680, 344, "#fde047", 5)) +
        efek("olah", `<g class="pulsa">${panah(626, 400, 498, 400, "#5eead4", 6)}<path d="M300,400 H100 V250" fill="none" stroke="#5eead4" stroke-width="6"/></g>`) +
        gerak("n", `<circle cx="100" cy="190" r="60" fill="none" stroke="#facc15" stroke-width="5" stroke-dasharray="10 8"/>`) +
        teks(410, 500, "Neutron yang tersisa dari fisi dipakai untuk membuat bahan bakar pengganti", "middle")
      );
    },

    padam() {
      const tabung = (x, w) => `<rect x="${x}" y="60" width="${w}" height="390" rx="4" fill="#17222d" stroke="#94a3b8" stroke-width="3"/>`;
      const bahan = [150, 208, 266, 396, 454].map((x) => `<rect x="${x}" y="300" width="50" height="110" fill="url(#gCore)"/><rect x="${x}" y="300" width="50" height="110" fill="url(#batang)"/>`).join("");
      return (
        tp("masuk", `<rect x="120" y="456" width="480" height="44" rx="8" fill="#0c4a6e" stroke="#7dd3fc" stroke-width="2"/>` + teks(360, 484, "ruang pembagi natrium", "middle")) +
        tp("plenum", `<rect x="140" y="180" width="440" height="116" fill="#7c4a12" opacity=".75" stroke="#f59e0b" stroke-width="2"/>` + teks(132, 234, "ruang", "end") + teks(132, 252, "natrium atas", "end")) +
        tp("teras", bahan + `<path d="M140,298 H580 M140,412 H580" stroke="#94a3b8" stroke-width="2"/>` + teks(120, 360, "teras", "end") + teks(120, 378, "0,88 m", "end", "font-size:13px")) +
        tp("pasif", tabung(326, 60) + efek("alir", `<g class="pulsa">${panah(340, 446, 340, 330, "#7dd3fc", 4)}${panah(372, 446, 372, 330, "#7dd3fc", 4)}</g>`) + gerak("apung", `<rect x="338" y="130" width="36" height="140" rx="8" fill="#a78bfa" stroke="#fff" stroke-width="2"/><text x="356" y="206" text-anchor="middle" style="font-size:14px;fill:#0b1117;font-weight:700">B₄C</text>`) + teks(356, 48, "batang pasif", "middle", "fill:#c4b5fd")) +
        tp("aktif", tabung(514, 60) + gerak("biasa", `<path d="M544,-120 V130" stroke="#cbd5e1" stroke-width="5"/><rect x="526" y="130" width="36" height="140" rx="8" fill="#e2e8f0"/><text x="544" y="206" text-anchor="middle" style="font-size:14px;fill:#0b1117;font-weight:700">B₄C</text>`) + teks(590, 48, "batang padam biasa")) +
        siaga("alir pelan", pipa("M30,478 H118", W.dingin, 10)) +
        `<g class="sx" data-x="!void">${[175, 233, 291, 421, 479].map((x) => `<path class="flow" d="M${x},450 V190"/>`).join("")}</g>` +
        efek("void", gelembung([[170, 260], [200, 230], [235, 270], [270, 240], [300, 262], [410, 240], [440, 268], [480, 236], [496, 262]], 9, "#fef3c7") + [180, 260, 440, 490].map((x) => panah(x, 250, x, 110, "#fde047", 4)).join("") + teks(230, 100, "neutron lolos ke atas", "middle", "fill:#fde047")) +
        kotak(630, 200, 160, 84, "#111a23", "#334155") + teks(710, 226, "laju natrium", "middle") + ubah("f", 710, 264, "100%", "middle", "font-size:28px;font-weight:700;fill:#7dd3fc") +
        teks(710, 310, "ambang jatuh: 50%", "middle", "font-size:13px")
      );
    },

    sg() {
      const mod = (id, x, h, nama) => tp(id, `<rect x="${x}" y="110" width="96" height="${h}" rx="30" fill="#4a2a45" stroke="#94a3b8" stroke-width="5"/>${[22, 48, 74].map((d) => `<path d="M${x + d},122 V${98 + h}" stroke="#cbd5e1" stroke-width="10"/><path d="M${x + d},122 V${98 + h}" stroke="${id === "sup" ? W.uap : W.umpan}" stroke-width="5"/>`).join("")}` + teks(id === "sup" ? x + 38 : x + 56, 100, nama, id === "sup" ? "end" : "start", "font-size:12px"));
      return (
        mod("evap", 250, 300, "penguap") + mod("sup", 470, 220, "superheater") +
        siaga("na", pipa("M120,60 H420 V70 H590 V150 H566", NP, 9)) + teks(60, 50, "natrium panas dari IHX") +
        siaga("na", pipa("M470,300 H410 V150 H346", NP, 9) + pipa("M250,380 H120 V470 H40", ND, 9)) + teks(40, 496, "ke pompa sekunder") +
        tp("katup", siaga("air", pipa("M760,450 H298 V412", W.umpan, 8)) + siaga("air", pipa("M298,108 V84 H440 V350 H518 V332", W.uapBasah, 7, "stroke:#334155")) + siaga("air", pipa("M518,108 V30 H760", W.uap, 9)) + katup(680, 450, "tutup") + katup(680, 30, "tutup") + teks(760, 438, "air 210 °C", "end") + teks(760, 54, "uap 490 °C", "end")) +
        efek("kecil", semburan(518, 220, "#fef08a", [[-34, -20], [34, -16], [-30, 18], [34, 20]], 5) + peringatan(612, 226, "bocor halus", "start")) +
        efek("besar", semburan(518, 220, "#fef08a", [[-44, -60], [44, -50], [-46, 30], [46, 40], [0, -80], [0, 60]], 13) + peringatan(612, 226, "reaksi hebat", "start")) +
        tp("det", `<circle cx="180" cy="380" r="17" fill="#3f3a1d" stroke="#facc15" stroke-width="3"/>` + teks(180, 385, "H₂", "middle", "font-size:13px") + kotak(90, 300, 130, 40, "#111a23", "#facc15") + ubah("h", 155, 325, "H₂: normal", "middle", "fill:#fde047") + garis("M180,340 V362")) +
        tp("cakram", `<path d="M620,130 H640" stroke="${NP}" stroke-width="9"/><path d="M590,130 H640 V142" fill="none" stroke="${NP}" stroke-width="7"/><rect x="622" y="146" width="36" height="8" fill="#fca5a5"/>` + teks(668, 156, "cakram pecah")) +
        tp("sep", siaga("pecahc", pipa("M640,160 V184 H730 V280", "#fde68a", 9)) + kotak(690, 280, 80, 100, "#1f2937", "#fde68a", 22) + teks(730, 334, "pemisah", "middle") + siaga("pecahc", pipa("M770,300 H796 V90", "#f8fafc", 6)) + teks(790, 82, "H₂", "end")) +
        tp("tangki", siaga("buang", pipa("M346,360 H380 V470", ND, 9)) + siaga("buang", pipa("M470,316 H420 V470", ND, 7)) + kotak(330, 470, 160, 56, "#2e2552", "#a78bfa", 24) + teks(410, 503, "tangki buang", "middle"))
      );
    },

    dhr() {
      return (
        tp("kolam", `<path d="M60,250 V470 Q60,525 190,525 Q320,525 320,470 V250 Z" fill="#12283f" stroke="#cbd5e1" stroke-width="6"/><path d="M64,280 H316 V470 Q314,521 190,521 Q66,521 64,470 Z" fill="#7f1d1d"/><rect x="110" y="436" width="90" height="34" fill="url(#gCore)"/><rect x="110" y="436" width="90" height="34" fill="url(#batang)"/>` + ubah("t", 166, 380, "547 °C", "start", "font-size:19px;font-weight:700;fill:#fff") + teks(155, 508, "teras", "middle")) +
        efek("panas", `<path class="pulsa" d="M64,280 H316 V470 Q314,521 190,521 Q66,521 64,470 Z" fill="#fde047" opacity=".4"/>`) +
        siaga("pompa primer", `<g style="--k:2">${pipa("M155,430 V316 H250", W.panas, 7) + pipa("M270,464 V494 H216 V456", W.dingin, 6)}</g>`) +
        tp("ihx", `<rect x="248" y="296" width="44" height="168" rx="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/>` + teks(330, 284, "IHX")) +
        /* loop sekunder: panas naik ke penukar udara */
        siaga("udara", pipa("M260,440 V170 H500", NP, 8) + pipa("M620,200 H660 V240 H400 V300 H282 V440", ND, 8)) +
        siaga("sg", pipa("M260,440 V170 H380 V400 H470", NP, 6) + pipa("M470,470 H350 V300 H282 V440", ND, 6)) +
        tp("sg", kotak(470, 370, 90, 130, "#162230", "#94a3b8", 30) + teks(515, 440, "SG", "middle") + `<g class="sx" data-x="!sg">${silang(440, 400, 12)}${silang(440, 470, 12)}</g>`) +
        tp("em", kotak(560, 224, 60, 32, "#2e2552", "#a78bfa", 6) + teks(590, 245, "EM", "middle") + efek("em", `<rect class="pulsa" x="560" y="224" width="60" height="32" rx="6" fill="none" stroke="#fde047" stroke-width="4"/>`) + teks(590, 280, "pompa EM", "middle", "font-size:13px")) +
        /* cerobong udara */
        tp("ahx", `<path d="M496,216 V96 L526,60 V6 H594 V60 L624,96 V216" fill="#1e1b3a" stroke="#a78bfa" stroke-width="5"/><path d="M504,170 H616 M504,185 H616 M504,200 H616" stroke="${NP}" stroke-width="5"/>` + teks(640, 150, "penukar natrium–udara")) +
        tp("damper", `<g transform="translate(560,92)">${gerak("damper", '<rect x="-30" y="-4" width="60" height="8" rx="3" fill="#facc15"/>')}</g>` + teks(640, 96, "damper")) +
        efek("udara", panah(470, 150, 494, 150, "#7dd3fc", 4) + panah(540, 60, 540, 20, "#fdba74", 4) + panah(580, 60, 580, 20, "#fdba74", 4) + teks(400, 130, "udara luar")) +
        teks(700, 350, "panas dari teras", "middle", "font-size:13px") + ubah("q", 700, 380, "2.100 MWt", "middle", "font-size:22px;font-weight:700;fill:#fdba74")
      );
    },
  };

  GESER["fbr/padam"] = {
    label: "Laju natrium", min: 10, max: 100, step: 5, tulis: (v) => v + "%",
    hitung(v) {
      const f = (v / 100) ** 2, jatuh = v < 50;
      return {
        j: jatuh ? "Dorongan kalah, batang jatuh" : "Batang tetap mengapung",
        t: jatuh ? "Dorongan aliran lebih kecil daripada berat batang. Batang turun ke teras dan reaktor padam tanpa sinyal." : "Dorongan aliran masih menahan batang di atas teras.",
        x: jatuh ? "alir pelan" : "alir", g: { apung: `translateY(${jatuh ? 150 : 0}px)` }, tx: { f: v + "%" },
        s: [["Laju", v + "%"], ["Dorongan (∝ laju²)", Math.round(f * 100) + "%"], ["Berat batang (setara)", "25%"]], b: [jatuh ? 1 : 0],
      };
    },
  };

  /* kenaikan suhu kolam bila seluruh panas peluruhan diserap natrium */
  const naik = (jam) => {
    let e = 0, t = 1;
    while (t < jam * 3600) { const dt = Math.max(0.5, t * 0.01); e += peluruhan(2100, t + dt / 2) * dt; t += dt; }
    return e / 1270; // MJ / (1.000 t × 1,27 kJ/kgK)
  };
  GESER["fbr/dhr"] = {
    label: "Jam tanpa pendinginan sama sekali", min: 0.5, max: 12, step: 0.5, tulis: (v) => koma(v) + " jam",
    hitung(v) {
      const t = 450 + naik(v), q = peluruhan(2100, v * 3600), didih = t >= 880;
      return {
        j: didih ? "Natrium mulai mendidih" : "Kolam masih menyerap panas",
        t: didih ? "Suhu rata-rata kolam mencapai titik didih. Sampai titik ini, satu damper yang terbuka saja sudah mengubah ceritanya." : "Suhu kolam naik pelan karena massanya besar. Masih ada waktu untuk membuka damper.",
        x: "panas", tx: { t: (didih ? "≥ 880" : "±" + Math.round(t)) + " °C", q: koma(q) + " MW" },
        s: [["Panas peluruhan", koma(q) + " MW"], ["Kenaikan suhu kolam", Math.round(t - 450) + " °C"], ["Sisa ke titik didih", Math.max(0, Math.round(880 - t)) + " °C"]], b: [3],
      };
    },
  };
})();
