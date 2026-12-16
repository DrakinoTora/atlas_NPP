/* Gambar rinci sistem GFR. Semua memakai viewBox 820×540. */
(() => {
  const bejana = (x, y, w, h) => `<path d="M${x},${y + 40} Q${x},${y} ${x + w / 2},${y} Q${x + w},${y} ${x + w},${y + 40} V${y + h - 40} Q${x + w},${y + h} ${x + w / 2},${y + h} Q${x},${y + h} ${x},${y + h - 40} Z" fill="#12283f" stroke="#94a3b8" stroke-width="6"/>`;
  const turbin = (x, y) => `<path d="M${x},${y - 18} L${x + 90},${y - 40} V${y + 40} L${x},${y + 18} Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/><path d="M${x},${y - 18} L${x + 90},${y - 40} V${y + 40} L${x},${y + 18} Z" fill="url(#gHP)"/>`;

  GAMBAR.gfr = {
    depres() {
      return (
        tp("guard", `<rect x="60" y="60" width="480" height="440" rx="12" fill="#0e161e" stroke="#4b5b6b" stroke-width="8"/>`) +
        efek("isi", `<rect x="66" y="66" width="468" height="428" rx="8" fill="#38bdf8" opacity=".14"/>`) +
        tp("rpv", bejana(200, 110, 160, 340)) +
        tp("teras", `<rect x="240" y="290" width="80" height="90" fill="url(#gCore)"/><rect x="240" y="290" width="80" height="90" fill="url(#batang)"/>`) +
        siaga("normal", `<path class="flow" d="M256,380 V300 M280,380 V300 M304,380 V300"/>`) +
        tp("dhr", kotak(400, 90, 80, 56, "#2e2552", "#a78bfa", 8) + teks(440, 124, "DHR", "middle", "font-weight:600")) +
        siaga("blower", pipa("M300,150 V80 H400 V104", W.panas, 6) + pipa("M440,146 V420 H340 V400", W.dingin, 6) + pompa(440, 300, 12, "#c4b5fd", "")) +
        tp("n2", kotak(90, 420, 80, 56, "#1e1b3a", "#818cf8", 20) + teks(130, 453, "N₂", "middle", "font-weight:600")) +
        efek("n2", semburan(170, 430, "#c7d2fe", [[30, -20], [44, -40], [20, -50]], 6) + teks(100, 400, "nitrogen masuk", "start", "font-size:13px;fill:#c7d2fe")) +
        efek("putus", semburan(360, 220, "#e2e8f0", [[40, -20], [50, 0], [40, 20], [60, -10]], 8) + peringatan(300, 530, "helium keluar ke pengungkung")) +
        `<rect x="640" y="120" width="40" height="340" rx="6" fill="#0b1117" stroke="#94a3b8" stroke-width="2"/>` +
        gerak("tek", `<rect x="642" y="122" width="36" height="336" fill="#38bdf8" opacity=".75"/>`, "isi", "scaleY(1)") +
        teks(660, 104, "tekanan primer", "middle", "font-size:13px") + ubah("p", 660, 494, "7 MPa", "middle", "font-size:20px;font-weight:700") +
        teks(300, 484, "pengungkung pelindung", "middle", "font-size:13px")
      );
    },

    dhr() {
      return (
        tp("air", `<rect x="560" y="40" width="200" height="120" rx="8" fill="#0c2a4a" stroke="#60a5fa" stroke-width="2"/><rect x="564" y="80" width="192" height="76" fill="#2563eb" opacity=".45"/>` + teks(660, 66, "kolam air", "middle", "font-size:13px")) +
        tp("teras", bejana(120, 170, 180, 330) + `<rect x="170" y="330" width="80" height="90" fill="url(#gCore)"/><rect x="170" y="330" width="80" height="90" fill="url(#batang)"/>`) +
        siaga("!siaga", pipa("M210,330 V100 H380", W.panas, 6) + pipa("M460,100 H500 V460 H290", W.dingin, 6)) +
        tp("hx", kotak(380, 70, 80, 60, "#2e2552", "#a78bfa", 8) + teks(420, 105, "DHR", "middle", "font-weight:600")) +
        tp("blow", pompa(500, 300, 16, "#c4b5fd", "")) + teks(526, 305, "blower DHR", "start", "font-size:13px") +
        siaga("air", pipa("M420,70 V30 H600 V80", W.umpan, 5)) + efek("air", semburan(700, 40, "#fdba74", [[-10, -30], [0, -36], [10, -30]], 6)) +
        efek("alami", teks(330, 230, "naik sendiri", "middle", "font-size:15px;fill:#fca5a5;font-weight:600") + teks(330, 250, "karena helium rapat", "middle", "font-size:13px;fill:#fca5a5")) +
        efek("blower", `<g class="pulsa">${panah(500, 380, 500, 330, "#c4b5fd", 4)}</g>` + teks(560, 380, "didorong blower", "start", "font-size:15px;fill:#c4b5fd;font-weight:600")) +
        efek("siaga", teks(420, 170, "katup DHR tertutup", "middle", "font-size:14px;fill:#94a3b8")) +
        teks(210, 520, "bejana reaktor", "middle", "font-size:13px") + panah(60, 420, 60, 120, "#94a3b8", 3) + teks(46, 270, "beda tinggi", "end", "font-size:12px")
      );
    },

    siklus() {
      return (
        tp("t1", bejana(40, 170, 110, 200) + `<rect x="70" y="250" width="50" height="60" fill="url(#gCore)"/>` + teks(95, 400, "teras", "middle", "font-size:13px")) +
        tp("t2", kotak(200, 170, 50, 200, "#1f2937", "#e5e7eb", 10) + teks(225, 400, "IHX", "middle", "font-size:13px")) +
        tp("t3", turbin(320, 270) + teks(365, 400, "turbin gas", "middle", "font-size:13px")) +
        tp("t4", kotak(500, 170, 60, 200, "#162230", "#94a3b8", 8) + teks(530, 400, "HRSG", "middle", "font-size:13px")) +
        tp("t5", turbin(640, 270) + teks(685, 400, "turbin uap", "middle", "font-size:13px")) +
        siaga("s1", pipa("M95,170 V130 H225 V170", W.panas, 7) + pipa("M225,370 V420 H95 V370", W.dingin, 7)) +
        siaga("s2", pipa("M250,200 H290 V258 H320", W.naPanas, 7) + pipa("M300,470 H250 V340", W.naDingin, 7)) +
        siaga("s3", pipa("M410,270 H460 V190 H500", W.naPanas, 7) + pipa("M530,370 V470 H300", W.naDingin, 7)) +
        siaga("s4", pipa("M560,200 H600 V262 H640", W.uap, 7)) +
        teks(160, 120, "helium", "middle", "font-size:13px;fill:#fca5a5") + teks(400, 500, "gas sekunder", "middle", "font-size:13px;fill:#f9a8d4") + teks(600, 160, "uap", "middle", "font-size:13px;fill:#fdba74")
      );
    },
  };
})();
