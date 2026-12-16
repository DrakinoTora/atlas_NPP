/* Gambar rinci sistem HTR. Semua memakai viewBox 820×540. */
(() => {
  /* tumpukan bola di dalam kotak, baris genap digeser setengah */
  const tumpuk = (x, y, w, h, r, warna = "#c2410c") => {
    const d = 2 * r + 1, isi = [];
    for (let b = 0; b * d * 0.9 < h - r; b++) for (let k = 0; k * d < w - r - (b % 2) * r; k++)
      isi.push(`<circle cx="${(x + r + k * d + (b % 2) * r).toFixed(1)}" cy="${(y + r + b * d * 0.9).toFixed(1)}" r="${r}"/>`);
    return `<g fill="${warna}" stroke="#1c1917" stroke-width="1">${isi.join("")}</g>`;
  };
  const kipasAngin = (x, y, nyala) => efek(nyala, pompa(x, y, 16, "#cbd5e1", ""));

  GAMBAR.htr = {
    bola() {
      return (
        tp("teras", `<path d="M90,96 H210 V360 L166,400 H134 L90,360 Z" fill="#1c1917" stroke="#64748b" stroke-width="8"/>` + tumpuk(96, 130, 110, 236, 7) + teks(230, 250, "±420.000 bola") + teks(230, 270, "bergerak turun pelan", "start", "font-size:13px")) +
        siaga("masuk kembali", pipa("M150,20 V110", W.moderator, 10)) +
        efek("turun", panah(150, 180, 150, 300, "#5eead4", 5)) +
        tp("baru", kotak(30, 10, 92, 34, "#0f3b38", "#2dd4bf") + teks(76, 32, "bola baru", "middle", "font-size:13px")) + siaga("masuk", pipa("M122,27 H150", W.moderator, 8)) +
        /* jalur bawah */
        pipa("M150,402 V428 H495", "#115e59", 16) +
        tp("ambil", `<circle cx="150" cy="428" r="26" fill="#17222d" stroke="#94a3b8" stroke-width="4"/>` + [0, 60, 120, 180, 240, 300].map((a) => `<circle cx="${150 + 15 * Math.cos((a * Math.PI) / 180)}" cy="${428 + 15 * Math.sin((a * Math.PI) / 180)}" r="5" fill="#0b1117"/>`).join("") + teks(150, 476, "alat pengambil", "middle")) +
        tp("pecah", kotak(300, 396, 90, 62, "#17222d", "#fca5a5") + teks(345, 388, "utuh?", "middle") + siaga("pecah", pipa("M345,458 V492", "#fca5a5", 7)) + kotak(312, 492, 66, 30, "#3b1d1d", "#fca5a5") + teks(345, 512, "pecahan", "middle", "font-size:12px")) +
        tp("ukur", kotak(450, 396, 90, 62, "#17222d", "#facc15") + teks(495, 480, "burnup?", "middle") + efek("ukur", `<path class="pulsa" d="M512,412 q8,-6 16,0 t16,0 t16,0 M512,442 q8,-6 16,0 t16,0 t16,0" stroke="#facc15" stroke-width="3" fill="none"/>`) + kotak(560, 408, 78, 40, "#3f3a1d", "#facc15") + teks(599, 432, "detektor", "middle", "font-size:13px")) +
        tp("angkat", siaga("kembali", pipa("M495,396 V20 H150", W.moderator, 10)) + teks(508, 130, "didorong gas") + teks(508, 150, "ke puncak teras")) +
        tp("bekas", siaga("buang", pipa("M495,412 V340 H690 V380", "#fdba74", 8)) + kotak(640, 380, 130, 120, "#292524", "#fdba74", 16) + tumpuk(654, 420, 102, 70, 7, "#78716c") + teks(705, 406, "kanister bekas", "middle", "font-size:13px")) +
        gerak("b", `<circle cx="150" cy="110" r="11" fill="#5eead4" stroke="#fff" stroke-width="3"/>`) +
        ubah("ket", 640, 60, "bola hijau = satu bola yang diikuti", "middle", "fill:#5eead4")
      );
    },

    rccs() {
      const pancar = [170, 230, 290, 350, 410].map((y) => panah(448, y, 506, y, "#fb923c", 3) + panah(232, y, 174, y, "#fb923c", 3)).join("");
      return (
        `<defs><radialGradient id="gPanasHtr"><stop offset="0" stop-color="#fef08a"/><stop offset=".45" stop-color="#f97316"/><stop offset="1" stop-color="#7f1d1d" stop-opacity="0"/></radialGradient></defs>` +
        tp("menara", `<path d="M560,30 H700 L680,130 H580 Z" fill="#1e1b3a" stroke="#a78bfa" stroke-width="4"/><path d="M590,86 h80 M590,96 h80 M590,106 h80" stroke="#a78bfa" stroke-width="4"/>` + teks(710, 72, "menara") + teks(710, 92, "udara") + efek("rccs", semburan(630, 36, "#fdba74", [[-18, -24], [0, -30], [18, -24]], 6))) +
        tp("panel", `<rect x="512" y="120" width="16" height="360" fill="#4c3d7a" stroke="#a78bfa" stroke-width="2"/><rect x="152" y="120" width="16" height="360" fill="#4c3d7a" stroke="#a78bfa" stroke-width="2"/>` + teks(546, 330, "panel air") + teks(546, 350, "0,3 MPa", "start", "font-size:13px")) +
        siaga("rccs", pipa("M520,476 V110 H600 V90", W.darurat, 6) + pipa("M660,108 V500 H520 V482", "#818cf8", 6)) +
        siaga("rccs", pipa("M160,476 V70 H590", W.darurat, 5)) +
        /* bejana, grafit, teras */
        tp("bejana", `<path d="M236,140 Q236,60 340,60 Q444,60 444,140 V440 Q444,510 340,510 Q236,510 236,440 Z" fill="#12283f" stroke="#94a3b8" stroke-width="9"/>` + teks(344, 82, "bejana", "middle")) +
        tp("grafit", `<rect x="256" y="110" width="168" height="372" rx="6" fill="#4b5563"/>`) +
        tp("teras", `<rect x="298" y="134" width="84" height="300" fill="#1c1917"/>` + tumpuk(299, 136, 84, 296, 6)) +
        `<g clip-path="url(#kTerasHtr)">${gerak("panas", `<ellipse cx="340" cy="320" rx="92" ry="190" fill="url(#gPanasHtr)" opacity=".75"/>`, "tengah")}</g><clipPath id="kTerasHtr"><rect x="256" y="110" width="168" height="372"/></clipPath>` +
        efek("helium", pipa("M320,120 V440 M360,120 V440", "#ef4444", 4)) +
        efek("alami", `<g class="l-pr">${pipa("M340,420 V150 H400 V420 Z", "#fca5a5", 4)}</g>`) +
        efek("hilang", teks(340, 470, "helium ≈ 1 atm", "middle", "font-size:13px;fill:#fca5a5")) +
        efek("radiasi", `<g class="pulsa">${pancar}</g>`) +
        ubah("t", 340, 290, "±930 °C", "middle", "font-size:20px;font-weight:700;fill:#fff") + teks(340, 310, "bahan bakar terpanas", "middle", "font-size:12px;fill:#fff") +
        teks(700, 400, "panas teras:", "start", "font-size:13px") + ubah("q", 700, 424, "250 MWt", "start", "font-size:18px;font-weight:700;fill:#fdba74") +
        teks(90, 515, "beton rongga", "middle", "font-size:13px")
      );
    },

    rod() {
      const btg = [196, 484].map((x) => `<rect x="${x}" y="20" width="22" height="220" rx="4" fill="#e2e8f0" stroke="#475569"/>`).join("");
      const butir = (x) => Array.from({ length: 60 }, (_, i) => `<circle cx="${x + 5 + (i % 3) * 7}" cy="${478 - Math.floor(i / 3) * 13}" r="4"/>`).join("");
      return (
        tp("refl", `<rect x="150" y="150" width="402" height="350" rx="6" fill="#4b5563" stroke="#94a3b8" stroke-width="3"/><g fill="#0b1117"><rect x="193" y="150" width="28" height="330"/><rect x="481" y="150" width="28" height="330"/><rect x="155" y="150" width="28" height="336"/><rect x="519" y="150" width="28" height="336"/></g>`) +
        tp("teras", `<path d="M236,180 H466 V440 L380,490 H322 L236,440 Z" fill="#1c1917"/>` + tumpuk(240, 196, 226, 240, 8) + `<rect x="300" y="290" width="102" height="30" rx="8" fill="#0b1117" opacity=".7"/>` + teks(351, 311, "teras bola", "middle")) +
        efek("panas", `<rect x="236" y="180" width="230" height="262" fill="#fde047" opacity=".35" class="pulsa"/>` + peringatan(351, 350, "lebih panas, daya turun", "middle")) +
        efek("neutron", [[250, 230], [250, 300], [250, 370]].map(([x, y]) => `<path d="M${x + 30},${y} H226 Q208,${y} 226,${y + 22} H${x + 30}" stroke="#7dd3fc" stroke-width="3" fill="none"/>`).join("") + [[452, 230], [452, 300], [452, 370]].map(([x, y]) => `<path d="M${x - 30},${y} H476 Q494,${y} 476,${y + 22} H${x - 30}" stroke="#7dd3fc" stroke-width="3" fill="none"/>`).join("")) +
        tp("rod", gerak("rod", btg) + teks(230, 60, "batang kendali")) +
        tp("sas", `<rect x="140" y="60" width="50" height="76" rx="8" fill="#17222d" stroke="#22d3ee" stroke-width="3"/><rect x="512" y="60" width="50" height="76" rx="8" fill="#17222d" stroke="#22d3ee" stroke-width="3"/><g class="sx" data-x="!sas" fill="#22d3ee">${[148, 160, 172, 184].map((x) => [70, 84, 98, 112, 126].map((y) => `<circle cx="${x - 2}" cy="${y}" r="4"/><circle cx="${x + 370}" cy="${y}" r="4"/>`).join("")).join("")}</g>` +
          `<g fill="#22d3ee">${gerak("sas", butir(157) + butir(521), "isi", "scaleY(0)")}</g>` + teks(130, 88, "bola", "end") + teks(130, 106, "penyerap", "end")) +
        tp("up", `<path d="M533,490 V516 H590 V96 H562" fill="none" stroke="#155e75" stroke-width="6"/>` + teks(600, 300, "pipa") + teks(600, 318, "pengembali")) +
        teks(351, 528, "reflektor samping grafit", "middle", "font-size:13px") +
        efek("batang", panah(610, 190, 610, 250, "#facc15", 5) + teks(624, 226, "masuk", "start", "fill:#fde047"))
      );
    },

    sg() {
      const spiral = (y0, n, warna) => Array.from({ length: n }, (_, i) => `<path d="M330,${y0 + i * 20} Q410,${y0 + 18 + i * 20} 490,${y0 + i * 20}" fill="none" stroke="${warna}" stroke-width="9"/><path d="M330,${y0 + i * 20} Q410,${y0 - 14 + i * 20} 490,${y0 + i * 20}" fill="none" stroke="${warna}" stroke-width="9" opacity=".35"/>`).join("");
      return (
        tp("shell", `<path d="M280,130 Q280,30 410,30 Q540,30 540,130 V450 Q540,520 410,520 Q280,520 280,450 Z" fill="#122033" stroke="#94a3b8" stroke-width="8"/>`) +
        `<path d="M310,180 V470 M510,180 V470" stroke="#cbd5e1" stroke-width="3"/>` +
        tp("hot", siaga("alir", pipa("M40,160 H410 V186", W.panas, 22)) + siaga("alir", pipa("M276,122 H40", W.dingin, 8) + pipa("M276,198 H40", W.dingin, 8)) + teks(44, 108, "celah luar: helium 250 °C ke reaktor") + teks(44, 226, "pipa tengah: helium 750 °C dari teras")) +
        tp("coil", spiral(216, 4, "#fb923c") + `<g>${spiral(392, 4, "#60a5fa")}</g>` + gerak("didih", spiral(296, 4, "#cbd5e1") + gelembung([[360, 320], [400, 340], [440, 316], [470, 346], [380, 360]], 5))) +
        siaga("alir", pipa("M296,470 V120 M524,470 V70 H436", W.dingin, 7) + pipa("M384,70 H296 V110", W.dingin, 7)) +
        tp("blow", pompa(410, 72, 26, "#5eead4", "pk") + teks(560, 66, "blower 96 kg/s") + efek("tutup", silang(410, 72))) +
        tp("steam", siaga("alir", pipa("M490,216 H780", W.uap, 12)) + katup(640, 216, "tutup") + teks(780, 196, "uap 13,9 MPa, 571 °C", "end")) +
        tp("feed", siaga("alir", pipa("M780,452 H490", W.umpan, 10)) + katup(640, 452, "tutup") + teks(780, 434, "air umpan 205 °C", "end")) +
        `<g class="nolink">${teks(600, 262, "superpanas", "start", "fill:#fdba74")}${garis("M496,256 H594")}${ubah("z", 600, 330, "mendidih ±336 °C", "start")}${garis("M496,326 H594")}${teks(600, 400, "air memanas", "start", "fill:#93c5fd")}${garis("M496,396 H594")}</g>` +
        efek("bocor", semburan(410, 330, "#7dd3fc", [[-60, -30], [60, -30], [-60, 20], [60, 24], [0, -50]], 8) + peringatan(410, 300, "uap masuk ke helium")) +
        tp("dump", siaga("buang", pipa("M410,514 V530 H700", W.darurat, 8)) + kotak(700, 490, 100, 44, "#2e2552", "#a78bfa") + teks(750, 517, "tangki buang", "middle", "font-size:13px")) +
        efek("pelan", teks(60, 290, "semua aliran 50%", "start", "fill:#fde047"))
      );
    },

    conf() {
      return (
        tp("ged", `<path d="M60,520 V120 H560 V520 Z" fill="#101b25" stroke="#78909c" stroke-width="12"/>` + teks(80, 150, "gedung reaktor")) +
        tp("rpv", `<path d="M130,250 Q130,190 200,190 Q270,190 270,250 V440 Q270,500 200,500 Q130,500 130,440 Z" fill="#12283f" stroke="#94a3b8" stroke-width="7"/><rect x="146" y="230" width="108" height="240" fill="#4b5563"/><rect x="172" y="246" width="56" height="200" fill="#1c1917"/>` + tumpuk(173, 248, 56, 196, 6)) +
        tp("pipa", `<path d="M273,400 H350 M273,440 H350 M410,400 H440 M410,440 H440" stroke="#94a3b8" stroke-width="6"/><rect x="440" y="290" width="76" height="200" rx="34" fill="#162230" stroke="#94a3b8" stroke-width="6"/>` + teks(478, 400, "SG", "middle") + `<g class="sx" data-x="!pecah"><path d="M350,400 H410 M350,440 H410" stroke="#94a3b8" stroke-width="6"/></g>`) +
        efek("lepas", semburan(380, 400, "#e2e8f0", [[-50, -80], [-16, -110], [20, -116], [54, -80], [0, -60]], 11)) +
        efek("pecah", peringatan(380, 474, "pipa putus")) +
        /* jalur cepat dan filter */
        tp("lepas", siaga("lepas", pipa("M340,210 V70 H690 V40", W.uapBasah, 14)) + katup(480, 70, "!lepas") + teks(480, 52, "saluran lepas cepat", "middle")) +
        tp("filter", siaga("isap saring", pipa("M540,300 H600 M660,300 H690 V60", "#5eead4", 8)) + kotak(600, 272, 60, 56, "#0f3b38", "#2dd4bf") + `<path d="M612,280 v40 M622,280 v40 M632,280 v40 M642,280 v40" stroke="#5eead4" stroke-width="3"/>` + teks(630, 350, "filter", "middle") + kipasAngin(690, 220, "isap saring") + teks(714, 225, "kipas")) +
        `<path d="M672,10 V530 M708,10 V530" stroke="#78909c" stroke-width="5"/>` + teks(724, 120, "cerobong") +
        efek("isap", panah(20, 330, 80, 330, "#7dd3fc", 4) + teks(16, 310, "udara", "start", "font-size:13px")) +
        efek("udara", panah(390, 380, 290, 416, "#7dd3fc", 4) + teks(300, 372, "udara", "start", "fill:#7dd3fc") + `<rect x="150" y="440" width="100" height="30" fill="#f97316" opacity=".7" class="pulsa"/>` + teks(284, 502, "grafit teroksidasi", "start", "font-size:12px;fill:#fdba74"))
      );
    },
  };

  const luruh = (jam) => peluruhan(250, jam * 3600);
  /* suhu puncak: hanya ilustrasi, melewati 930 °C di awal dan 1.493 °C pada jam ke-26 */
  const SUHU = [[0, 930], [2, 1150], [5, 1290], [10, 1400], [18, 1475], [26, 1493], [40, 1460], [70, 1350], [100, 1250]];
  const suhu = (j) => {
    const i = Math.min(SUHU.length - 2, SUHU.findIndex((a, k) => k < SUHU.length - 1 && j <= SUHU[k + 1][0]));
    const [a, b] = [SUHU[i], SUHU[i + 1]];
    return a[1] + ((j - a[0]) * (b[1] - a[1])) / (b[0] - a[0]);
  };
  GESER["htr/rccs"] = {
    label: "Jam setelah helium hilang", min: 1, max: 100, step: 1, tulis: (v) => v + " jam",
    hitung(v) {
      const q = luruh(v), t = suhu(v), naik = v < 26;
      return {
        j: naik ? "Panas masih menumpuk" : "Teras mendingin",
        t: naik ? "Panas peluruhan lebih besar daripada yang dibuang RCCS. Selisihnya menaikkan suhu grafit dan bola." : "Panas peluruhan sudah di bawah kemampuan RCCS, jadi suhu turun pelan.",
        x: "hilang rccs radiasi", g: { panas: `scale(${(0.55 + (t - 930) / 1250).toFixed(2)})` },
        tx: { t: `±${(Math.round(t / 10) / 100).toFixed(2)}0 °C`, q: koma(q) + " MW" },
        s: [["Panas peluruhan", koma(q) + " MW"], ["Dibanding 1,2 MW RCCS", koma(q / 1.2) + " kali"], ["Batas 1.620 °C", "tidak terlampaui"]], b: naik ? [5] : [3, 5],
      };
    },
  };
})();
