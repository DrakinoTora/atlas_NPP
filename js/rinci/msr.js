/* Gambar rinci sistem MSR. Semua memakai viewBox 820×540. */
(() => {
  const NP = W.naPanas, ND = W.naDingin, HIJAU = "#a3e635";
  const alat = (id, x, y, w, h, t1, t2, tepi = "#94a3b8") => tp(id, kotak(x, y, w, h, "#17222d", tepi, 14) + teks(x + w / 2, y + h / 2 - 2, t1, "middle", "font-weight:600") + teks(x + w / 2, y + h / 2 + 16, t2, "middle", "font-size:12px"));
  const butir = (daftar, r, warna, t) => daftar.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${warna}"/>` + (t ? `<text x="${x}" y="${y + 4}" text-anchor="middle" style="font-size:11px;font-weight:700;fill:#0b1117">${t}</text>` : "")).join("");

  GAMBAR.msr = {
    umpan() {
      const batang = Array.from({ length: 7 }, (_, i) => `<rect x="${118 + i * 32}" y="180" width="20" height="260" fill="#57534e" stroke="#292524"/>`).join("");
      return (
        tp("teras", `<path d="M90,190 Q90,130 224,130 Q358,130 358,190 V430 Q358,490 224,490 Q90,490 90,430 Z" fill="#b45309" stroke="#cbd5e1" stroke-width="7"/>`) + tp("grafit", batang) +
        efek("panas", `<path class="pulsa" d="M94,190 Q94,134 224,134 Q354,134 354,190 V430 Q354,486 224,486 Q94,486 94,430 Z" fill="#ef4444" opacity=".5"/>`) +
        efek("dingin", `<path class="pulsa" d="M94,190 Q94,134 224,134 Q354,134 354,190 V430 Q354,486 224,486 Q94,486 94,430 Z" fill="#0ea5e9" opacity=".45"/>`) +
        `<path class="flow" d="M144,440 V180 M176,440 V180 M208,440 V180 M240,440 V180 M272,440 V180 M304,440 V180"/>` +
        tp("pipa", pipa("M300,140 V90 H400", W.panas, 12) + pipa("M500,90 H590 V130", W.panas, 12) + pipa("M590,400 V510 H224 V492", W.dingin, 12)) +
        tp("mangkuk", `<path d="M400,50 H500 V118 Q500,136 450,136 Q400,136 400,118 Z" fill="#1f2937" stroke="#94a3b8" stroke-width="5"/>` + gerak("muai", `<rect x="404" y="58" width="92" height="66" fill="#ef4444" opacity=".8"/>`, "isi") + teks(450, 40, "mangkuk pompa", "middle") + pompa(450, 106, 16, "#fca5a5", "pk")) +
        efek("panas", peringatan(520, 70, "garam memuai ke sini", "start")) +
        tp("ihx", `<rect x="550" y="130" width="90" height="270" rx="26" fill="#1f2937" stroke="#e5e7eb" stroke-width="4"/>` + pipa("M590,134 V396", "#f59e0b", 7) + pipa("M780,370 H616 V170 H780", NP, 7) + teks(700, 290, "ke turbin", "middle")) +
        efek("tunda", butir([[590, 180], [590, 250], [590, 320], [500, 510], [400, 510], [540, 90]], 9, "#fde047", "n") + teks(440, 486, "neutron tunda lahir di luar teras", "middle", "fill:#fde047")) +
        efek("panas", panah(340, 200, 380, 170, "#fde047", 4) + teks(370, 220, "bahan bakar", "start", "fill:#fde047") + teks(370, 238, "terdorong keluar", "start", "fill:#fde047")) +
        kotak(390, 300, 130, 120, "#111a23", "#334155") + teks(455, 324, "keluar teras", "middle", "font-size:13px") + ubah("t", 455, 350, "704 °C", "middle", "font-size:19px;font-weight:700;fill:#fca5a5") + teks(455, 380, "daya", "middle", "font-size:13px") + ubah("p", 455, 406, "100%", "middle", "font-size:19px;font-weight:700;fill:#fdba74")
      );
    },

    kuras() {
      return (
        `<path d="M120,60 H360 V180 Q360,206 330,206 H150 Q120,206 120,180 Z" fill="#1f2937"/>` +
        tp("teras", gerak("teras", `<path d="M124,74 H356 V180 Q356,202 330,202 H150 Q124,202 124,180 Z" fill="#ef4444"/>`, "isi") + `<path d="M120,60 H360 V180 Q360,206 330,206 H150 Q120,206 120,180 Z" fill="none" stroke="#cbd5e1" stroke-width="7"/>${[150, 182, 214, 246, 278, 310].map((x) => `<rect x="${x}" y="84" width="18" height="100" fill="#57534e"/>`).join("")}` + teks(240, 46, "bejana dan grafit", "middle")) +
        `<path d="M226,208 V330 M254,208 V330" stroke="#94a3b8" stroke-width="4"/>`+ efek("udara leleh", `<rect x="228" y="208" width="24" height="40" fill="#ef4444" opacity=".7"/>`) +
        efek("turun", pipa("M240,206 V350", "#fb923c", 20)) +
        tp("katup", `<path d="M226,236 L218,248 V286 L226,298 M254,236 L262,248 V286 L254,298" fill="none" stroke="#7dd3fc" stroke-width="5"/>` + gerak("sumbat", `<rect x="223" y="246" width="34" height="42" rx="5" fill="#e0f2fe"/>`, "tengah") + teks(206, 262, "katup beku", "end") + ubah("t", 206, 282, "sumbat < 499 °C", "end", "font-size:13px;fill:#7dd3fc")) +
        tp("kipas", `<circle cx="400" cy="267" r="24" fill="#12283f" stroke="#7dd3fc" stroke-width="3"/><g transform="translate(400,267) scale(1.7)"><g class="sx" data-x="udara"><g class="spin">${kipas}</g></g></g>` + efek("udara", panah(370, 256, 272, 256, "#7dd3fc", 4) + panah(370, 278, 272, 278, "#7dd3fc", 4)) + `<g class="sx" data-x="!udara">${silang(400, 267, 14)}</g>` + teks(434, 272, "peniup udara")) +
        efek("leleh", semburan(240, 290, "#fdba74", [[-10, 26], [0, 40], [10, 26]], 6)) +
        tp("imbang", `<path d="M130,360 H70 V80 H118" fill="none" stroke="#a3e635" stroke-width="5"/>` + teks(60, 180, "gas", "end") + efek("turun", panah(70, 300, 70, 200, HIJAU, 4))) +
        `<rect x="130" y="344" width="260" height="170" rx="30" fill="#111a23"/>` +
        tp("tangki", gerak("tangki", `<path d="M134,380 H386 V486 Q386,510 360,510 H160 Q134,510 134,486 Z" fill="#f97316"/>`, "isi", "scaleY(0)") + `<rect x="130" y="344" width="260" height="170" rx="30" fill="none" stroke="#a78bfa" stroke-width="6"/>` + teks(260, 534, "tangki kuras 70,8 m³", "middle")) +
        tp("tabung", [160, 190, 220, 250, 280, 310, 340].map((x) => `<path d="M${x},352 V480 a8,8 0 0 0 16,0 V352" fill="none" stroke="#c4b5fd" stroke-width="4"/>`).join("")) +
        tp("buang", siaga("dingin", pipa("M390,400 H520 V130 H600", "#c4b5fd", 8) + pipa("M700,170 V460 H390", W.darurat, 8)) + `<path d="M600,180 V80 L624,50 H676 L700,80 V180 Z" fill="#2e2552" stroke="#a78bfa" stroke-width="4"/><path d="M610,130 H690 M610,146 H690 M610,162 H690" stroke="#a78bfa" stroke-width="5"/>` + teks(716, 110, "pembuang") + teks(716, 128, "panas") + efek("dingin", semburan(650, 46, "#fdba74", [[-12, -26], [0, -32], [12, -26]], 7))) +
        teks(540, 330, "garam bersih, 40 rangkaian", "start", "font-size:13px")
      );
    },

    olah() {
      const aktif = (n, d) => efek(n, `<g class="pulsa"><path d="${d}" fill="none" stroke="${HIJAU}" stroke-width="7"/></g>`);
      return (
        `<g fill="none" stroke="#475569" stroke-width="4"><path d="M130,130 H190"/><path d="M300,130 H360"/><path d="M470,130 H530"/><path d="M415,170 V270"/><path d="M590,170 V270"/><path d="M530,310 H505 V420 H75 V170"/><path d="M245,90 V50 H700 V310 H650"/></g>` +
        alat("loop", 20, 90, 110, 80, "loop reaktor", "U, Th, Pa", "#ef4444") +
        alat("fluor", 190, 90, 110, 80, "fluorinator", "F₂ masuk") +
        alat("ekstrak", 360, 90, 110, 80, "ekstraksi", "bismut cair") +
        alat("tanah", 530, 90, 120, 80, "tanah jarang", "Bi dan LiCl") +
        alat("simpan", 355, 270, 120, 80, "Pa meluruh", "27 hari", "#fbbf24") +
        alat("reduksi", 530, 270, 120, 80, "reduksi", "H₂ masuk") +
        aktif("a", "M130,130 H190") + aktif("b", "M300,130 H360 M245,90 V50 H700 V310 H650") + aktif("c", "M415,170 V270") + aktif("e", "M470,130 H530 M590,170 V270") + aktif("f", "M530,310 H505 V420 H75 V170") +
        teks(470, 40, "uranium sebagai gas UF₆", "middle", "fill:#d9f99d") + teks(190, 444, "garam bersih kembali ke reaktor", "middle") +
        efek("d", semburan(415, 352, "#fde047", [[-40, 14], [-16, 24], [16, 24], [40, 14]], 5) + teks(340, 300, "Pa-233 → U-233", "end", "fill:#fde047") + `<path d="M355,330 H320 V470 H590 V352" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="8 6"/>` + teks(455, 490, "U-233 diambil dan dikembalikan", "middle", "fill:#fde047")) +
        efek("e", panah(650, 150, 730, 190, "#fca5a5", 4) + teks(736, 200, "limbah", "start", "fill:#fca5a5")) +
        gerak("p", `<circle cx="75" cy="90" r="13" fill="${HIJAU}" stroke="#fff" stroke-width="3"/>`) +
        teks(40, 520, "titik hijau = posisi langkah yang sedang dijelaskan", "start", "font-size:13px")
      );
    },

    xenon() {
      const xe = [[120, 180], [150, 260], [196, 220], [230, 320], [170, 360], [270, 190], [280, 290], [130, 330]];
      return (
        `<rect x="80" y="110" width="250" height="320" rx="30" fill="#b45309" stroke="#cbd5e1" stroke-width="6"/>` +
        tp("grafit", [100, 162, 224, 286].map((x) => `<rect x="${x - 4}" y="140" width="32" height="260" fill="#57534e"/><g fill="#1c1917">${[150, 176, 202, 228, 254, 280, 306, 332, 358, 384].map((y, i) => `<circle cx="${x + 6 + (i % 2) * 12}" cy="${y}" r="3"/>`).join("")}</g>`).join("") + teks(190, 460, "grafit berpori", "end")) +
        efek("xe", butir(xe, 12, "#c084fc", "Xe")) +
        pipa("M205,110 V60 H420", W.panas, 14) + pipa("M420,60 H640 V250 H560", W.panas, 14) + pipa("M560,250 H470 V490 H205 V432", W.dingin, 14) +
        tp("inj", `<path d="M492,40 L514,54 L536,40 V80 L514,66 L492,80 Z" fill="#1f2937" stroke="#7dd3fc" stroke-width="3"/><path d="M514,10 V52" stroke="#7dd3fc" stroke-width="5"/>` + teks(528, 22, "helium masuk")) +
        efek("gel", `<g fill="#e0f2fe">${[[560, 60], [590, 56], [616, 66], [636, 96], [644, 130], [636, 164], [644, 200], [620, 250]].map(([x, y], i) => `<circle class="pulsa" style="animation-delay:${(i * 0.2).toFixed(1)}s" cx="${x}" cy="${y}" r="6"/>`).join("")}</g>`) +
        tp("pisah", `<rect x="500" y="224" width="100" height="52" rx="18" fill="#1f2937" fill-opacity=".85" stroke="#a3e635" stroke-width="3"/><path d="M516,250 q12,-18 24,0 t24,0 t24,0" fill="none" stroke="#a3e635" stroke-width="3"/>` + teks(550, 300, "pemisah pusaran", "middle")) +
        siaga("pisah", pipa("M550,222 V150 H590 V120 H730 V180", HIJAU, 6)) +
        tp("arang", kotak(680, 180, 110, 180, "#1f2a10", HIJAU) + [204, 228, 252, 276, 300, 324].map((y) => `<path d="M694,${y} H776" stroke="#3f3f46" stroke-width="13" stroke-dasharray="7 4"/>`).join("") + teks(735, 382, "unggun arang", "middle")) +
        efek("arang", butir([[712, 210], [750, 234], [722, 262], [756, 290]], 11, "#c084fc", "Xe")) +
        tp("simpan", siaga("arang", pipa("M735,390 V436", HIJAU, 5)) + kotak(690, 436, 90, 44, "#1f2937", "#94a3b8", 20) + teks(735, 463, "Kr-85", "middle")) +
        tp("logam", `<g fill="#e5e7eb">${[[478, 330], [462, 360], [478, 392], [462, 420], [478, 450]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>` + teks(492, 396, "Mo, Ru, Te menempel", "start", "font-size:13px")) +
        ubah("r", 190, 92, "racun: tinggi", "end", "font-weight:700;fill:#d8b4fe")
      );
    },

    korosi() {
      return (
        tp("bahan", `<rect x="40" y="90" width="250" height="330" rx="8" fill="#b45309"/>` + teks(165, 116, "garam bahan bakar", "middle") + butir([[90, 170], [210, 200], [130, 300], [230, 340], [80, 380]], 17, "#fbbf24", "UF₄") + butir([[160, 235]], 17, "#5eead4", "UF₃")) +
        tp("dinding", `<rect x="290" y="90" width="90" height="330" fill="#64748b"/><path d="M290,150 L330,170 L380,140 M330,170 L320,240 L380,262 M320,240 L290,260 M320,240 L336,330 L380,350 M336,330 L290,350 M336,330 L330,420" stroke="#334155" stroke-width="3" fill="none"/>` + butir([[308, 200], [352, 200], [310, 300], [356, 306], [312, 390], [356, 390]], 10, "#a7f3d0", "Cr") + teks(335, 80, "Hastelloy N", "middle")) +
        tp("garam2", `<rect x="380" y="90" width="190" height="330" fill="#6d2c5b"/>` + teks(475, 116, "garam pendingin", "middle") + teks(475, 136, "NaBF₄–NaF", "middle", "font-size:13px")) +
        tp("uap", `<rect x="570" y="90" width="36" height="330" fill="#64748b"/><rect x="606" y="90" width="174" height="330" rx="8" fill="#7c3f12"/>` + teks(693, 116, "air dan uap", "middle") + teks(588, 80, "tabung SG", "middle")) +
        tp("be", `<rect x="60" y="20" width="14" height="110" rx="4" fill="#e2e8f0"/>` + teks(84, 40, "batang berilium")) +
        tp("te", butir([[284, 160], [284, 258], [284, 348]], 9, "#fca5a5", "Te") + teks(276, 400, "telurium", "end", "font-size:13px;fill:#fecaca")) +
        efek("krom", `<g class="pulsa">${panah(304, 200, 246, 182, "#a7f3d0", 4)}${panah(306, 300, 256, 280, "#a7f3d0", 4)}</g>` + butir([[236, 178], [246, 276]], 12, "#a7f3d0", "Cr") + peringatan(150, 352, "krom larut", "middle")) +
        efek("endap", `<g fill="#1f2937" stroke="#fbbf24" stroke-width="2"><path d="M60,420 q20,-26 40,-6 t40,0 t40,-2 t40,2 t40,6 Z"/></g>` + peringatan(140, 352, "uranium mengendap", "middle")) +
        efek("trit", butir([[200, 270]], 10, "#f0abfc", "T") + `<g class="l-pr"><path class="flow" style="stroke:#f0abfc;stroke-width:5;stroke-opacity:1" d="M214,270 H470"/></g>` + butir([[490, 270]], 10, "#f0abfc", "T") + `<path d="M508,270 H600" stroke="#f0abfc" stroke-width="2" stroke-dasharray="3 9"/>` + teks(475, 240, "ditangkap di sini", "middle", "fill:#f5d0fe") + teks(690, 275, "sebagian kecil lolos", "middle", "font-size:13px")) +
        /* penunjuk redoks */
        `<path d="M330,500 A80,80 0 0 1 490,500" fill="none" stroke="#334155" stroke-width="12"/><path d="M372,434 A80,80 0 0 1 448,434" fill="none" stroke="#5eead4" stroke-width="12"/><g transform="translate(410,504)">${gerak("jarum", '<path d="M-5,0 L0,-72 L5,0 Z" fill="#facc15"/>')}<circle r="8" fill="#facc15"/></g>` +
        teks(322, 516, "reduktif", "end") + teks(498, 516, "oksidatif") + ubah("k", 690, 490, "UF₄/UF₃ ±20–100", "middle", "font-weight:700;fill:#fde047")
      );
    },
  };

  GESER["msr/kuras"] = {
    label: "Menit setelah padam", min: 5, max: 600, step: 5, tulis: (v) => (v < 60 ? v + " menit" : koma(v / 60) + " jam"),
    hitung(v) {
      const q = peluruhan(2250, v * 60), f = v < 15 ? 0 : v < 45 ? (v - 15) / 30 : 1;
      return {
        j: f === 0 ? "Sumbat sedang meleleh" : f < 1 ? "Garam sedang turun" : "Tangki membuang panas",
        t: f === 0 ? "Panas peluruhan masih di teras. Garam memanas pelan sambil menunggu katup terbuka." : f < 1 ? "Waktunya mengikuti MSRE: katup terbuka dalam 15 menit dan pengurasan sekitar 30 menit." : "Semua garam di tangki. Panasnya berada di bawah kemampuan pendingin tangki.",
        x: f === 0 ? "leleh" : f < 1 ? "turun" : "dingin",
        g: { teras: `scaleY(${(1 - f).toFixed(2)})`, tangki: `scaleY(${f.toFixed(2)})`, sumbat: `scale(${f === 0 ? Math.max(0.2, 1 - v / 18).toFixed(2) : 0})` },
        tx: { t: f === 0 ? "naik ke ±499 °C" : "terbuka" },
        s: [["Panas peluruhan", koma(q) + " MW"], ["Kemampuan maksimum tangki", "53 MW"], ["Garam di tangki", Math.round(f * 100) + "%"]], b: [f === 0 ? 1 : f < 1 ? 2 : 3],
      };
    },
  };
})();
