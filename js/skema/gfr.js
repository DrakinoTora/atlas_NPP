/* Skema GFR 2400: bejana helium 7 MPa, teras karbida tanpa grafit, siklus tidak langsung helium → turbin gas → uap */
SKEMA.gfr = () => {
  const batang = [160, 182].map((x) => `<rect x="${x - 7}" y="188" width="14" height="30" rx="3" fill="#64748b"/><path d="M${x},222 V420" stroke="#475569" stroke-width="3"/><rect class="rod" x="${x - 3.5}" y="420" width="7" height="40" rx="2" fill="#e2e8f0"/>`).join("");
  return (
    cmp("ctmt", `<path d="M30,872 V120 H460 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="10"/>`) +
    efek("guard", `<rect x="36" y="126" width="418" height="740" fill="#38bdf8" opacity=".07"/>` + teks(250, 852, "tekanan pengungkung tertahan ±1 MPa", "middle", "font-size:14px;fill:#7dd3fc;font-weight:600")) +
    /* bejana dan teras */
    cmp("rpv", `<path d="M120,300 Q120,220 200,220 Q280,220 280,300 V680 Q280,760 200,760 Q120,760 120,680 Z" fill="#12283f" stroke="#94a3b8" stroke-width="8"/>` +
      `<path d="M124,300 Q124,226 200,226 Q276,226 276,300 V460 H124 Z" fill="#ef4444" opacity=".22"/><path d="M124,600 H276 V680 Q276,754 200,754 Q124,754 124,680 Z" fill="#38bdf8" opacity=".22"/>`) +
    cmp("core", `<rect x="136" y="460" width="128" height="140" fill="#475569"/><rect x="150" y="474" width="100" height="112" fill="url(#gCore)" filter="url(#glow)" opacity=".7"/><rect x="150" y="474" width="100" height="112" fill="url(#gCore)"/><rect x="150" y="474" width="100" height="112" fill="url(#batang)"/><rect id="decay" x="144" y="468" width="112" height="124" fill="#f97316"/>`) +
    cmp("crd", batang) +
    /* primer */
    lp("pr",
      `<path class="flow" d="M200,596 V478 M216,596 V478 M236,596 V478"/>` +
      pipa("M220,474 V270 H360 V300", W.panas, 10) +
      pipa("M360,622 V720 H230 V600", W.dingin, 8), "pm") +
    cmp("ihx", `<rect x="336" y="300" width="48" height="322" rx="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/><path d="M346,316 V606 M356,316 V606 M366,316 V606 M376,316 V606" stroke="#f472b6" stroke-width="2" opacity=".7"/>`) +
    cmp("blower", pompa(360, 670, 18, "#5eead4", "rcpfan") + `<g class="berhenti">${silang(360, 670, 13)}</g>`) +
    /* DHR: penukar panas di atas teras */
    siaga("dhr", pipa("M124,300 H112 V170 H100", W.darurat, 5) + pipa("M70,230 V700 H176 V604", W.darurat, 5)) +
    cmp("dhr", `<rect x="40" y="150" width="60" height="80" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><path d="M50,166 H90 M50,182 H90 M50,198 H90 M50,214 H90" stroke="#a78bfa" stroke-width="3"/>${pompa(70, 470, 12, "#c4b5fd", "")}`) +
    efek("dhr", semburan(70, 140, "#fdba74", [[-10, -40], [0, -50], [10, -40]], 6)) +
    cmp("n2", `<rect x="40" y="776" width="80" height="56" rx="22" fill="#1e1b3a" stroke="#818cf8" stroke-width="2"/><text x="80" y="810" text-anchor="middle" font-weight="600">N₂</text>`) +
    efek("n2", semburan(120, 790, "#c7d2fe", [[40, -20], [56, -40], [30, -56]], 6) + teks(130, 760, "nitrogen masuk", "start", "font-size:13px;fill:#c7d2fe")) +
    /* sekunder: turbin gas, HRSG, kompresor */
    lp("mo", pipa("M384,320 H470 V255 H520", W.naPanas, 8) + pipa("M600,255 H670 V380", W.naPanas, 7) + pipa("M670,620 V700 H500", W.naDingin, 7) + pipa("M450,700 H410 V600 H384", W.naDingin, 7), "pmod") +
    cmp("gt", `<path d="M520,240 L600,215 V295 L520,270 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/><path d="M520,240 L600,215 V295 L520,270 Z" fill="url(#gHP)"/>` +
      `<path d="M560,215 V192" stroke="#64748b" stroke-width="5"/><circle cx="560" cy="170" r="22" fill="#3f3a1d" stroke="#facc15" stroke-width="2"/><text x="560" y="176" text-anchor="middle" font-weight="600" style="font-size:15px">G</text>` +
      `<path d="M500,676 L450,688 V712 L500,724 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>`) +
    efek("gtOff", silang(560, 255, 14)) +
    cmp("hrsg", `<rect x="640" y="380" width="60" height="240" rx="8" fill="#162230" stroke="#94a3b8" stroke-width="3"/>` + [410, 450, 490, 530, 570].map((y, i) => `<path d="M650,${y} H690" stroke="${i < 2 ? "#fb923c" : "#60a5fa"}" stroke-width="4"/>`).join("")) +
    lp("ws", pipa("M760,640 H720 V600 H700", W.umpan, 6) + pipa("M700,400 H730 V200 H800", W.uap, 10)) +
    /* efek kecelakaan */
    efek("depress", semburan(300, 270, "#e2e8f0", [[-20, -44], [0, -56], [24, -44], [34, -20]], 9) + peringatan(380, 196, "helium keluar")) +
    efek("panas", peringatan(300, 806, "kelongsong memanas")) +
    pulauTurbin({ daya: "±1.100 MWe", uap: "uap HRSG", umpan: "air umpan", tengah: ["Pemanas", "ulang"], yUap: 178 }) +
    `<g class="nolink">
      ${teks(36, 110, "Pengungkung pelindung")}${teks(36, 252, "Loop DHR", "start", "font-size:13px")}
      ${teks(170, 640, "Teras", "middle", "fill:#fdba74;font-weight:600")}
      ${teks(392, 470, "IHX", "start", "font-size:13px")}${teks(334, 700, "Blower", "end", "font-size:13px")}
      ${teks(560, 324, "Turbin gas", "middle", "font-size:13px")}${teks(532, 176, "Generator", "end", "font-size:13px")}
      ${teks(475, 748, "Kompresor", "middle", "font-size:13px")}${teks(706, 520, "HRSG", "start", "font-size:13px")}
      ${teks(560, 400, "gas sekunder", "middle", "font-size:13px;fill:#f9a8d4")}
      ${tag(300, 270, "850 °C", W.panas)}${tag(300, 720, "±400 °C", W.dingin)}
    </g>`
  );
};
