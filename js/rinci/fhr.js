/* Gambar rinci sistem FHR. Semua memakai viewBox 820×540. */
(() => {
  GAMBAR.fhr = {
    apung() {
      const bola = [];
      for (let b = 0; b < 28; b++) for (let k = 0; k < 9; k++) {
        const x = 222 + k * 15 + (b % 2) * 7;
        if (x < 342) bola.push(`<circle cx="${x}" cy="${88 + b * 13.2}" r="6.4"/>`);
      }
      return (
        tp("refl", `<rect x="180" y="60" width="200" height="420" rx="6" fill="#3f4650" stroke="#64748b" stroke-width="2"/>`) +
        tp("teras", `<rect x="210" y="80" width="140" height="380" fill="#0b1117"/><rect x="210" y="80" width="140" height="380" fill="#38bdf8" opacity=".15"/><g fill="#57534e" stroke="#0b1117">${bola.join("")}</g>`) +
        efek("naik", [240, 280, 320].map((x) => `<g class="pulsa">${panah(x, 420, x, 330, "#fde68a", 4)}</g>`).join("")) +
        tp("masuk", `<path d="M480,40 V500 H280 V462" stroke="#334155" stroke-width="8" fill="none"/>` + siaga("masuk", pipa("M480,40 V500 H280 V462", W.moderator, 5)) + teks(492, 300, "bola masuk", "start", "font-size:13px")) +
        tp("ambil", `<path d="M280,80 V30 H630 V200" stroke="#334155" stroke-width="8" fill="none"/>` + siaga("ambil", pipa("M280,80 V30 H630 V200", W.moderator, 5)) + teks(560, 22, "bola keluar", "middle", "font-size:13px")) +
        tp("periksa", kotak(560, 200, 140, 64, "#0f3b38", "#2dd4bf", 10) + teks(630, 228, "Periksa", "middle", "font-weight:600") + teks(630, 248, "burnup, utuh?", "middle", "font-size:12px")) +
        efek("periksa", panah(630, 268, 630, 330, "#2dd4bf", 3) + teks(630, 350, "layak: kembali ke bawah", "middle", "font-size:13px;fill:#5eead4") + teks(630, 372, "habis: disimpan", "middle", "font-size:13px;fill:#cbd5e1")) +
        gerak("bola", `<circle cx="280" cy="440" r="11" fill="#f97316" stroke="#fff" stroke-width="3"/>`, "", "translateY(0px)") +
        teks(280, 520, "teras: bola menumpuk di atas karena mengapung", "middle", "font-size:13px") +
        teks(110, 90, "Flibe", "middle", "font-size:13px") + teks(110, 108, "mengalir naik", "middle", "font-size:13px") + panah(110, 300, 110, 130, "#93c5fd", 3)
      );
    },

    perantara() {
      return (
        tp("flibe", kotak(70, 220, 100, 160, "#1f2937", "#ef4444", 10) + `<rect x="84" y="250" width="72" height="100" fill="url(#gCore)"/>` + teks(120, 400, "teras", "middle", "font-size:13px")) +
        siaga("alir", pipa("M120,220 V130 H250", W.panas, 8) + pipa("M250,390 H120 V380", W.dingin, 8)) +
        tp("ihx", kotak(250, 110, 44, 300, "#1f2937", "#e5e7eb", 10)) +
        siaga("alir", pipa("M294,390 H520", W.naDingin, 8) + pipa("M294,130 H520", W.naPanas, 8)) +
        tp("nitrat", `<rect x="300" y="150" width="210" height="220" rx="10" fill="#f472b6" opacity=".08"/>` + pompa(410, 390, 14, W.naDingin, "")) +
        tp("sg", kotak(520, 110, 44, 300, "#162230", "#94a3b8", 10)) +
        siaga("alir", pipa("M564,130 H760", W.uap, 8) + pipa("M760,390 H564", W.umpan, 8)) +
        tp("air", `<path d="M700,160 L760,140 V200 L700,180 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>` + teks(730, 230, "turbin", "middle", "font-size:13px")) +
        teks(180, 96, "Flibe", "middle", "font-weight:600") + teks(410, 96, "garam nitrat", "middle", "font-weight:600") + teks(670, 96, "air dan uap", "middle", "font-weight:600") +
        teks(272, 440, "IHX", "middle", "font-size:13px") + teks(542, 440, "generator uap", "middle", "font-size:13px") +
        teks(180, 480, "beku 459 °C", "middle", "font-size:13px;fill:#7dd3fc") + teks(410, 480, "beku ±220 °C", "middle", "font-size:13px;fill:#7dd3fc") +
        efek("tritium", semburan(150, 260, "#fde047", [[90, -40], [100, 0], [96, 40]], 5) + semburan(300, 260, "#fde047", [[60, -20], [60, 20]], 4) + teks(410, 260, "tritium ditangkap", "middle", "font-size:14px;fill:#fde047;font-weight:600")) +
        efek("bocor", semburan(542, 260, "#7dd3fc", [[-30, -20], [-30, 20], [-40, 0]], 7) + peringatan(542, 520, "air masuk ke garam nitrat")) +
        efek("beku", `<rect x="252" y="320" width="40" height="88" rx="8" fill="#e0f2fe" opacity=".7" class="pulsa"/>` + peringatan(272, 520, "Flibe bisa membeku di sini"))
      );
    },

    pasif() {
      return (
        tp("pasif", `<rect x="222" y="90" width="16" height="390" rx="4" fill="#a78bfa" opacity=".35"/><rect x="582" y="90" width="16" height="390" rx="4" fill="#a78bfa" opacity=".35"/>`) +
        tp("garam", `<rect x="262" y="100" width="296" height="390" fill="#38bdf8" opacity=".22"/><rect x="262" y="100" width="296" height="120" fill="#ef4444" opacity=".25"/>`) +
        tp("dinding", `<path d="M258,70 V490 Q258,510 280,510 H540 Q562,510 562,490 V70" fill="none" stroke="#cbd5e1" stroke-width="6"/>`) +
        tp("teras", `<rect x="350" y="260" width="120" height="140" fill="url(#gCore)"/><rect x="350" y="260" width="120" height="140" fill="url(#batang)"/>`) +
        siaga("pompa", pipa("M410,410 V130", W.panas, 6) + pipa("M300,130 V450 H400", W.dingin, 6) + pipa("M520,130 V450 H420", W.dingin, 6)) +
        siaga("alami", pipa("M396,400 V150", W.panas, 4) + pipa("M312,150 V436 H392", W.dingin, 4) + pipa("M508,150 V436 H428", W.dingin, 4)) +
        pompa(660, 300, 18, "#7dd3fc", "") + teks(660, 340, "pompa Flibe", "middle", "font-size:13px") + efek("henti", silang(660, 300, 14)) +
        efek("dinding", `<g class="pulsa">${[160, 260, 360, 450].map((y) => panah(262, y, 232, y, "#fb923c", 4) + panah(558, y, 588, y, "#fb923c", 4)).join("")}</g>` + semburan(230, 80, "#fdba74", [[-8, -40], [0, -50], [8, -40]], 6) + semburan(590, 80, "#fdba74", [[-8, -40], [0, -50], [8, -40]], 6)) +
        teks(410, 530, "potongan bejana", "middle", "font-size:13px") + teks(160, 300, "pendingin", "middle", "font-size:13px") + teks(160, 318, "pasif", "middle", "font-size:13px") +
        teks(720, 110, "aliran Flibe", "middle", "font-size:13px") + ubah("q", 720, 140, "100%", "middle", "font-size:20px;font-weight:700;fill:#93c5fd")
      );
    },
  };
})();
