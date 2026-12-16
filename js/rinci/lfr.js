/* Gambar rinci sistem LFR. Semua memakai viewBox 820×540. */
(() => {
  const X = (t) => 100 + (t - 250) * 1.6; // skala suhu sistem "beku"
  const tabungSG = (x, y, h) => kotak(x, y, 60, h, "#1f2937", "#e5e7eb", 10) + [12, 24, 36, 48].map((d) => `<path d="M${x + d},${y + 12} V${y + h - 12}" stroke="${W.umpan}" stroke-width="2" opacity=".7"/>`).join("");

  GAMBAR.lfr = {
    level() {
      return (
        `<path d="M78,80 V522 H542 V80 M202,80 V470 H418 V80" fill="none" stroke="#94a3b8" stroke-width="4"/>` +
        tp("dingin", `<rect x="80" y="470" width="460" height="50" fill="#38bdf8" opacity=".55"/>` + gerak("dingin", `<rect x="80" y="100" width="122" height="370" fill="#38bdf8" opacity=".55"/>`, "isi", "scaleY(.946)")) +
        tp("panas", gerak("panas", `<rect x="418" y="100" width="122" height="370" fill="#ef4444" opacity=".5"/>`, "isi", "scaleY(.73)")) +
        tp("teras", `<rect x="436" y="400" width="86" height="62" fill="url(#gCore)"/><rect x="436" y="400" width="86" height="62" fill="url(#batang)"/>`) +
        tp("sg", tabungSG(610, 180, 220)) +
        tp("pompa", pompa(720, 440, 16, "#7dd3fc", "")) + efek("henti", silang(720, 440, 12)) +
        siaga("alir", pipa("M140,120 V496 H480 V464", W.dingin, 6) + pipa("M480,398 V270 H640 V398", W.panas, 6)) +
        siaga("pompa", pipa("M640,400 V440 H704 M736,440 H760 V50 H140 V110", W.dingin, 6)) +
        siaga("alami", pipa("M640,404 V496 H546", W.dingin, 5)) +
        tp("udara", kotak(250, 110, 110, 56, "#2e2552", "#a78bfa", 8) + teks(305, 136, "pendingin", "middle", "font-size:13px") + teks(305, 154, "udara", "middle", "font-size:13px")) +
        siaga("udara", pipa("M200,300 H280 V166", W.darurat, 5) + pipa("M330,166 V330 H200", W.darurat, 5)) +
        efek("udara", semburan(305, 104, "#fdba74", [[-10, -40], [0, -50], [10, -40]], 6)) +
        teks(140, 70, "kolam dingin 420 °C", "middle", "font-size:13px") + teks(480, 70, "ruang panas 540 °C", "middle", "font-size:13px") +
        teks(640, 172, "generator uap", "middle", "font-size:13px") + teks(720, 476, "pompa", "middle", "font-size:13px") + teks(480, 490, "teras", "middle", "font-size:13px;fill:#fdba74") +
        ubah("dh", 310, 260, "Δh besar", "middle", "font-size:22px;font-weight:700;fill:#fff")
      );
    },

    beku() {
      const tanda = [[250, "250"], [327, "beku 327"], [340, "340"], [420, "420"], [540, "540"], [600, "600 °C"]];
      return (
        tp("skala", `<defs><linearGradient id="gSuhuLfr" x1="0" x2="1"><stop offset="0" stop-color="#38bdf8"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs><rect x="100" y="100" width="560" height="22" rx="6" fill="url(#gSuhuLfr)" opacity=".75"/>` +
          tanda.map(([t, l]) => `<path d="M${X(t)},96 V128" stroke="${t === 327 ? "#7dd3fc" : "#e6edf3"}" stroke-width="${t === 327 ? 4 : 2}"/>` + teks(t === 327 ? X(t) - 4 : t === 340 ? X(t) + 4 : X(t), 148, l, t === 327 ? "end" : t === 340 ? "start" : "middle", `font-size:12px${t === 327 ? ";fill:#7dd3fc;font-weight:600" : ""}`)).join("")) +
        gerak("pen", `<path d="M92,72 H108 L100,92 Z" fill="#fff"/>`, "", "translateX(272px)") +
        ubah("t", 700, 118, "420 °C", "start", "font-size:20px;font-weight:700") +
        /* tabung generator uap */
        `<rect x="100" y="210" width="260" height="270" rx="8" fill="#94a3b8" opacity=".45"/>` +
        efek("kerak", tp("kerak", `<circle cx="230" cy="345" r="74" fill="#e0f2fe" opacity=".85" class="pulsa"/>`) + peringatan(230, 510, "kerak timbal padat")) +
        tp("tabung", `<circle cx="230" cy="345" r="46" fill="#64748b"/><circle cx="230" cy="345" r="38" fill="#60a5fa"/>`) +
        efek("aman", teks(230, 510, "timbal tetap cair", "middle", "font-size:14px;fill:#86efac;font-weight:600")) +
        teks(230, 200, "potongan tabung generator uap", "middle", "font-size:13px") + teks(230, 350, "air", "middle", "font-size:13px;fill:#0b1117;font-weight:600") +
        /* dinding bejana */
        `<rect x="450" y="210" width="80" height="270" fill="#94a3b8" opacity=".45"/>` +
        tp("dinding", `<rect x="530" y="210" width="20" height="270" fill="#cbd5e1"/><rect x="550" y="210" width="170" height="270" fill="#57534e"/>` + `<path d="M530,340 L550,346 L548,352 L530,348 Z" fill="#0b1117"/>`) +
        efek("segel", `<path d="M528,338 L556,346 C568,350 572,358 562,362 L528,352 Z" fill="#e5e7eb"/>` + teks(640, 300, "timbal membeku", "middle", "font-size:13px;fill:#7dd3fc;font-weight:600") + teks(640, 318, "di retakan", "middle", "font-size:13px;fill:#7dd3fc;font-weight:600")) +
        teks(585, 200, "dinding bejana", "middle", "font-size:13px") + teks(490, 500, "timbal", "middle", "font-size:12px") + teks(540, 500, "baja", "middle", "font-size:12px") + teks(635, 500, "beton", "middle", "font-size:12px")
      );
    },

    uap() {
      return (
        `<rect x="60" y="70" width="520" height="20" rx="4" fill="#374151" stroke="#94a3b8" stroke-width="2"/>` +
        tp("gas", `<rect x="70" y="90" width="500" height="60" fill="#12283f"/>` + teks(120, 126, "ruang gas", "start", "font-size:13px")) +
        tp("kolam", `<rect x="70" y="150" width="500" height="330" fill="#94a3b8" opacity=".35"/><path d="M70,150 H570" stroke="#cbd5e1" stroke-width="3"/>` + teks(120, 180, "kolam timbal", "start", "font-size:13px")) +
        `<path d="M60,90 V490 H580 V90" fill="none" stroke="#cbd5e1" stroke-width="5"/>` +
        tp("teras", `<rect x="140" y="370" width="130" height="70" fill="url(#gCore)"/><rect x="140" y="370" width="130" height="70" fill="url(#batang)"/>` + teks(205, 460, "teras", "middle", "font-size:13px;fill:#fdba74")) +
        tp("sg", tabungSG(400, 190, 230)) + teks(430, 440, "generator uap", "middle", "font-size:13px") +
        siaga("!tutup", pipa("M412,30 V200", W.umpan, 6) + pipa("M448,200 V30", W.uap, 6)) +
        efek("tutup", silang(412, 50, 11) + silang(448, 50, 11)) +
        tp("katup", `<path d="M520,90 V40 H640" stroke="#94a3b8" stroke-width="6" fill="none"/><circle cx="560" cy="40" r="11" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/>` + teks(560, 24, "katup pelepas", "middle", "font-size:12px")) +
        efek("lepas", semburan(640, 40, "#e2e8f0", [[30, -10], [36, 8], [24, -22]], 6)) +
        efek("pecah", semburan(430, 330, "#e2e8f0", [[-30, -14], [30, -20], [-24, 18], [0, -34]], 7) + peringatan(300, 520, "tabung pecah, air 24,5 MPa keluar")) +
        efek("naik", semburan(436, 300, "#e2e8f0", [[0, -170], [10, -160], [-8, -150]], 6) + semburan(480, 300, "#e2e8f0", [[0, -170], [-6, -160]], 5)) +
        efek("teras", semburan(400, 400, "#e2e8f0", [[-150, 10], [-170, -6], [-130, 20]], 6) + peringatan(205, 356, "gelembung sampai teras")) +
        teks(700, 104, "tekanan gas", "middle", "font-size:13px") + ubah("p", 700, 134, "±0,1 MPa", "middle", "font-size:20px;font-weight:700") +
        teks(700, 250, "air di tabung", "middle", "font-size:13px") + teks(700, 278, "24,5 MPa", "middle", "font-size:20px;font-weight:700;fill:#93c5fd")
      );
    },
  };
})();
