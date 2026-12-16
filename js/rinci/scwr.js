/* Gambar rinci sistem SCWR. Semua memakai viewBox 820×540. */
(() => {
  const batangV = (xs, y1, y2) => xs.map((x) => `<rect x="${x - 7}" y="${y1}" width="14" height="${y2 - y1}" rx="4" fill="#64748b"/><rect x="${x - 4}" y="${y1 + 6}" width="8" height="${y2 - y1 - 12}" fill="#c2410c"/>`).join("");

  GAMBAR.scwr = {
    tiga() {
      const kolom = (id, x, warna, nama) => tp(id, `<rect x="${x}" y="150" width="100" height="260" rx="6" fill="${warna}" stroke="#94a3b8" stroke-width="3"/><rect x="${x}" y="150" width="100" height="260" fill="url(#batang)"/>` + teks(x + 50, 286, nama, "middle", "font-size:13px;font-weight:600;paint-order:stroke;stroke:#0b1117;stroke-width:4px"));
      return (
        kolom("eva", 110, "#701a75", "evaporator") + kolom("sh1", 290, "#7f1d1d", "superheater 1") + kolom("sh2", 470, "#7c2d12", "superheater 2") +
        tp("mix", kotak(110, 92, 280, 48, "#17222d", "#e879f9", 8) + kotak(290, 420, 280, 48, "#17222d", "#f87171", 8) + teks(250, 86, "pencampur atas", "middle", "font-size:13px") + teks(430, 490, "pencampur bawah", "middle", "font-size:13px")) +
        tp("masuk", pipa("M160,530 V414", W.umpan, 12) + teks(176, 520, "air umpan 280 °C")) +
        tp("keluar", pipa("M520,146 V40 H620", W.uap, 12) + teks(540, 32, "ke turbin")) +
        siaga("masuk", pipa("M160,530 V414", W.umpan, 6)) +
        siaga("eva", pipa("M160,404 V150", W.evap, 6)) +
        siaga("mixa", pipa("M160,116 H340", W.evap, 6)) +
        siaga("sh1", pipa("M340,146 V404", W.sh1, 6)) +
        siaga("mixb", pipa("M340,444 H520", W.sh1, 6)) +
        siaga("sh2", pipa("M520,404 V150", W.uap, 6)) +
        siaga("keluar", pipa("M520,146 V40 H620", W.uap, 6)) +
        /* tampak atas */
        teks(700, 186, "tampak atas teras", "middle", "font-size:13px") +
        tp("sh2", '<circle cx="700" cy="290" r="90" fill="#c2410c" stroke="#0b1117" stroke-width="3"/>') +
        tp("sh1", '<circle cx="700" cy="290" r="62" fill="#b91c1c" stroke="#0b1117" stroke-width="3"/>') +
        tp("eva", '<circle cx="700" cy="290" r="34" fill="#a21caf" stroke="#0b1117" stroke-width="3"/>') +
        ubah("t", 700, 420, "280 °C", "middle", "font-size:24px;font-weight:700;fill:#fff") + ubah("r", 700, 446, "777 kg/m³", "middle", "font-size:15px;fill:#fdba74")
      );
    },

    mod() {
      return (
        tp("celah", `<rect x="76" y="60" width="24" height="420" fill="#1e3a8a"/><rect x="400" y="60" width="24" height="420" fill="#1e3a8a"/>` + teks(88, 500, "celah", "middle", "font-size:13px")) +
        tp("pend", `<defs><linearGradient id="gPendScwr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#60a5fa"/><stop offset=".45" stop-color="#e879f9"/><stop offset="1" stop-color="#fb923c"/></linearGradient></defs><rect x="104" y="60" width="118" height="420" fill="url(#gPendScwr)" opacity=".75"/><rect x="278" y="60" width="118" height="420" fill="url(#gPendScwr)" opacity=".75"/>`) +
        tp("dinding", `<path d="M102,60 V480 M398,60 V480 M226,60 V480 M274,60 V480" stroke="#cbd5e1" stroke-width="6"/>`) +
        tp("modk", `<rect x="229" y="60" width="42" height="420" fill="#2563eb"/>` + teks(250, 500, "kotak", "middle", "font-size:13px")) +
        tp("batang", batangV([134, 170, 206, 294, 330, 366], 80, 460)) +
        siaga("turun", pipa("M250,62 V478", "#bfdbfe", 5) + pipa("M88,62 V478", "#bfdbfe", 4) + pipa("M412,62 V478", "#bfdbfe", 4)) +
        siaga("naik", pipa("M152,478 V62", "#fed7aa", 4) + pipa("M188,478 V62", "#fed7aa", 4) + pipa("M312,478 V62", "#fed7aa", 4) + pipa("M348,478 V62", "#fed7aa", 4)) +
        efek("tanpa", `<rect x="226" y="60" width="48" height="420" fill="#fb923c" opacity=".9"/>` + silang(250, 270, 18) + peringatan(250, 40, "kotak dihapus")) +
        efek("bocor", `<g class="pulsa">${[150, 250, 350].map((y) => panah(206, y, 238, y, "#ef4444", 4) + panah(294, y, 262, y, "#ef4444", 4)).join("")}</g>` + peringatan(250, 40, "panas bocor ke kotak")) +
        teks(250, 530, "potongan tegak satu perangkat, aliran pendingin ke atas", "middle", "font-size:12px") +
        /* batang rapat */
        `<rect x="520" y="120" width="80" height="340" rx="4" fill="none" stroke="#475569" stroke-width="2"/><rect x="660" y="120" width="80" height="340" rx="4" fill="none" stroke="#475569" stroke-width="2"/>` +
        gerak("pend", `<rect x="522" y="122" width="76" height="336" fill="#fb923c"/>`, "isi", "scaleY(.91)") +
        gerak("modr", `<rect x="662" y="122" width="76" height="336" fill="#60a5fa"/>`, "isi", "scaleY(.91)") +
        teks(560, 484, "pendingin", "middle") + teks(700, 484, "air kotak", "middle") +
        ubah("rc", 560, 104, "777", "middle", "font-size:20px;font-weight:700") + ubah("rm", 700, 104, "777", "middle", "font-size:20px;font-weight:700") +
        teks(630, 70, "rapat air, kg/m³", "middle", "font-size:13px")
      );
    },

    lof() {
      return (
        tp("kolam", kotak(330, 470, 250, 62, "#0c2a4a", "#60a5fa", 8) + teks(455, 506, "kolam supresi", "middle", "font-size:13px")) +
        `<path d="M140,130 A90,70 0 0 1 320,130 V420 A90,60 0 0 1 140,420 Z" fill="#12283f" stroke="#94a3b8" stroke-width="9"/>` +
        tp("kubah", `<path d="M146,130 A84,64 0 0 1 314,130 V180 H146 Z" fill="#2563eb" opacity=".55"/>` + teks(230, 120, "kubah", "middle", "font-size:13px")) +
        tp("teras", `<rect x="180" y="250" width="100" height="150" fill="url(#gCore)"/><rect x="180" y="250" width="100" height="150" fill="url(#batang)"/>`) +
        efek("henti", `<rect x="180" y="250" width="100" height="150" fill="#fef08a" opacity=".45" class="pulsa"/>` + peringatan(230, 236, "kelongsong memanas")) +
        tp("pompa", pompa(560, 430, 18, W.umpan, "") + teks(560, 462, "pompa air umpan", "middle", "font-size:13px")) +
        efek("henti", silang(560, 430, 14)) +
        `<path d="M700,430 H578 M542,430 H420 V110 H320" stroke="#334155" stroke-width="8" fill="none"/><path d="M320,220 H760" stroke="#334155" stroke-width="10" fill="none"/>` +
        siaga("normal", pipa("M700,430 H578", W.umpan, 6) + pipa("M542,430 H420 V110 H320", W.umpan, 6) + pipa("M320,220 H760", W.uap, 8) + pipa("M300,180 V420 H230 V260", W.umpan, 5) + pipa("M230,250 V200 H320", W.uap, 5)) +
        teks(700, 246, "ke turbin", "start", "font-size:13px") +
        tp("ads", `<circle cx="400" cy="232" r="12" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/>` + teks(416, 260, "ADS", "start", "font-size:13px")) +
        siaga("ads", pipa("M230,250 V200 H400 V490", W.uapBasah, 6)) +
        efek("ads", semburan(400, 496, "#e2e8f0", [[-30, -12], [30, -12], [-16, -26], [16, -26]], 6)) +
        efek("kubah", pipa("M300,150 V420 H230 V262", "#93c5fd", 6) + teks(500, 160, "air kubah mengembang", "start", "font-size:13px;fill:#93c5fd") + teks(500, 178, "dan turun lewat teras", "start", "font-size:13px;fill:#93c5fd")) +
        tp("lpci", kotak(20, 300, 100, 56, "#2e2552", "#a78bfa", 8) + teks(70, 333, "LPCI", "middle", "font-weight:600")) +
        siaga("lpci", pipa("M340,516 H70 V356", W.darurat, 5) + pipa("M70,300 V280 H144", W.darurat, 6)) +
        efek("lpci", [196, 230, 264].map((x, i) => `<circle class="drop" cx="${x}" cy="262" r="3" fill="#c4b5fd" style="animation-delay:${i * 0.3}s"/>`).join("")) +
        teks(600, 70, "tekanan", "end", "font-size:13px") + ubah("p", 612, 70, "25 MPa", "start", "font-size:18px;font-weight:700") +
        teks(600, 100, "aliran teras", "end", "font-size:13px") + ubah("q", 612, 100, "100%", "start", "font-size:18px;font-weight:700;fill:#93c5fd")
      );
    },
  };
})();
