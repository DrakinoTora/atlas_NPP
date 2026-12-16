/* Skema HTR-PM: satu modul pebble bed lengkap, modul kedua sebagai kotak */
SKEMA.htr = () => {
  const bola = Array.from({ length: 24 }, (_, b) => Array.from({ length: 7 }, (_, k) => {
    const x = 196 + k * 12 + (b % 2) * 6;
    return x > 268 ? "" : `<circle cx="${x}" cy="${257 + b * 12}" r="5.4"/>`;
  }).join("")).join("");
  const batang = [162, 290].map((x) => `<rect class="rod" x="${x}" y="146" width="8" height="84" rx="2" fill="#e2e8f0"/><rect x="${x - 4}" y="134" width="16" height="22" rx="3" fill="#64748b"/>`).join("");
  return (
    cmp("ctmt", `<path d="M40,872 V104 H720 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="10"/>`) +
    efek("vent", pipa("M560,150 V56", W.uapBasah, 7, "stroke:#334155") + semburan(560, 50, "#cbd5e1", [[-20, -30], [0, -38], [20, -30]], 7) + teks(586, 46, "helium keluar lewat ventilasi", "start", "fill:#cbd5e1")) +
    /* RCCS: panel mengapit bejana, menara di atap */
    lp("ec", `<path d="M116,160 V690 M344,160 V548 M344,624 V690" stroke="#5b4b8a" stroke-width="9"/>` + pipa("M116,690 V150 H250 V78", W.darurat, 5) + pipa("M344,540 V150 H290 V78", W.darurat, 5)) +
    cmp("rccs", `<rect x="226" y="34" width="88" height="48" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><path d="M234,58 h72 M234,66 h72 M234,50 h72" stroke="#a78bfa" stroke-width="2"/><rect x="108" y="200" width="16" height="440" fill="#a78bfa" opacity=".18"/>`) +
    efek("rccs", `<path d="M136,300 h-14 M136,380 h-14 M136,460 h-14 M324,300 h14 M324,380 h14 M324,460 h14" stroke="#fb923c" stroke-width="4" class="pulsa"/>` + semburan(270, 28, "#fdba74", [[-18, -20], [0, -24], [18, -20]], 6)) +
    /* bejana dan reflektor */
    cmp("rpv", `<path d="M140,210 Q140,122 230,122 Q320,122 320,210 V620 Q320,706 230,706 Q140,706 140,620 Z" fill="#12283f" stroke="#94a3b8" stroke-width="7"/>`) +
    cmp("refl", `<path d="M154,210 H306 V640 H154 Z" fill="#3f4650" stroke="#64748b" stroke-width="2"/><path d="M190,250 H270 V540 L244,566 H216 L190,540 Z" fill="#0b1117"/>`) +
    cmp("core", `<path d="M190,250 H270 V540 L244,566 H216 L190,540 Z" fill="url(#gTerasTurun)" filter="url(#glow)" opacity=".4"/><g fill="url(#gBolaHtr)" stroke="#0b1117" stroke-width="1">${bola}</g><rect id="decay" x="190" y="250" width="80" height="300" fill="#f97316"/>`) +
    `<defs><linearGradient id="gTerasTurun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7f1d1d"/><stop offset="1" stop-color="#ef4444"/></linearGradient><linearGradient id="gBolaHtr" gradientUnits="userSpaceOnUse" x1="0" y1="250" x2="0" y2="545"><stop offset="0" stop-color="#78716c"/><stop offset=".4" stop-color="#c2410c"/><stop offset="1" stop-color="#f97316"/></linearGradient></defs>` +
    cmp("crd", batang) +
    /* helium: naik di reflektor, turun di teras */
    lp("pr",
      pipa("M480,556 H322 V652 H180 V232 H205 V250", W.dingin, 5) + pipa("M322,652 H280 V232 H255 V250", W.dingin, 5) +
      `<path class="flow" d="M212,256 V540 M230,256 V560 M248,256 V540"/>` +
      pipa("M230,566 V588 H532 V634", W.panas, 12), "pm") +
    cmp("duct", `<path d="M322,545 H476 M322,631 H476" stroke="#94a3b8" stroke-width="6"/><rect x="322" y="545" width="154" height="86" fill="#94a3b8" opacity=".12"/>`) +
    /* generator uap dan blower */
    cmp("sg", `<path d="M474,500 V790 Q474,852 542,852 Q610,852 610,790 V500 Z" fill="#162230" stroke="#94a3b8" stroke-width="6"/><rect x="500" y="636" width="64" height="160" fill="#274b7a" opacity=".6"/>` +
      Array.from({ length: 8 }, (_, i) => `<path d="M502,${648 + i * 19} Q532,${660 + i * 19} 562,${648 + i * 19}" fill="none" stroke="${i < 3 ? "#fb923c" : i < 5 ? "#cbd5e1" : "#60a5fa"}" stroke-width="5"/>`).join("")) +
    lp("pr", pipa("M532,798 V826 H590 V470 H566", W.dingin, 7) + pipa("M518,470 H488 V545", W.dingin, 7), "pm") +
    cmp("circ", `<path d="M474,502 V470 Q474,420 542,420 Q610,420 610,470 V502" fill="#162230" stroke="#94a3b8" stroke-width="6"/>` + pompa(542, 466, 22, "#5eead4", "rcpfan") + `<g class="berhenti">${silang(542, 466)}</g>`) +
    efek("sgtr", semburan(532, 700, "#7dd3fc", [[-26, -24], [26, -22], [-28, 12], [28, 14], [0, -34]], 7) + peringatan(466, 860, "air masuk ke helium", "end")) +
    efek("brk", semburan(400, 545, "#e2e8f0", [[-26, -44], [0, -56], [26, -44], [-10, -50], [14, -60]], 9) + peringatan(405, 470, "PIPA PUTUS")) +
    /* penanganan bola */
    lp("mo", pipa("M230,640 V764 H168", W.moderator, 6) + pipa("M64,740 V126 H230 V240", W.moderator, 4)) +
    cmp("fhs", `<rect x="54" y="740" width="114" height="56" rx="10" fill="#0f3b38" stroke="#2dd4bf" stroke-width="2"/><text x="111" y="763" text-anchor="middle" style="font-size:14px" font-weight="600">Periksa bola</text><text x="111" y="783" text-anchor="middle" class="lbl" style="font-size:12px">utuh? burnup?</text>`) +
    lp("mo", pipa("M111,796 V836 H200", W.moderator, 4) + teks(208, 841, "bola bekas ke kanister")) +
    /* uap dan air */
    lp("ws", pipa("M566,650 H640 V136 H745 V200 H800", W.uap, 10) + pipa("M760,640 H735 V784 H566", W.umpan, 7) + pipa("M692,300 V136", W.uap, 6) + pipa("M735,640 V384 H716", W.umpan, 5)) +
    cmp("mod2", `<rect x="654" y="300" width="62" height="130" rx="10" fill="#1b2836" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/><text x="685" y="352" text-anchor="middle" font-weight="600">Modul</text><text x="685" y="374" text-anchor="middle" font-weight="600">2</text>`) +
    siaga("dump", pipa("M590,812 H760", W.darurat, 5)) +
    cmp("dump", `<rect x="760" y="782" width="150" height="56" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="835" y="805" text-anchor="middle" style="font-size:14px" font-weight="600">Tangki buang</text><text x="835" y="824" text-anchor="middle" class="lbl" style="font-size:12px">isi generator uap</text>`) +
    pulauTurbin({ daya: "210 MWe", uap: "13,25 MPa", umpan: "205 °C", tengah: null, yUap: 112 }) +
    `<g class="nolink">
      ${teks(322, 62, "RCCS: pendingin udara")}
      ${garis("M317,180 H360")}${teks(364, 185, "Batang kendali")}
      ${garis("M300,300 H360")}${teks(364, 305, "Reflektor grafit")}
      ${garis("M262,400 H360")}${teks(364, 405, "Teras 420.000 bola", "start", "fill:#fdba74;font-weight:600")}
      ${teks(364, 690, "Bejana reaktor")}${garis("M308,672 H360 V685")}
      ${teks(468, 438, "Blower", "end")}
      ${teks(466, 800, "Generator uap", "end")}${teks(466, 818, "tabung heliks", "end")}
      ${teks(72, 720, "bola kembali", "start", "font-size:13px;fill:#5eead4")}
      ${teks(380, 894, "Gedung reaktor berventilasi", "middle", "font-size:13px")}
      ${tag(405, 588, "750 °C", W.panas)}${tag(405, 530, "250 °C", W.dingin)}${tag(230, 596, "7 MPa", "#e2e8f0")}${tag(640, 230, "571 °C", W.uap)}
    </g>`
  );
};
