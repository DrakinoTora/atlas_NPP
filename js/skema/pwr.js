/* Skema PWR 4 loop Westinghouse (satu loop digambar lengkap) */
SKEMA.pwr = () => {
  const batang = [279, 298, 317].map((x) => `<rect class="rod" x="${x}" y="430" width="6" height="228" fill="#e2e8f0"/><rect x="${x - 4}" y="412" width="14" height="66" rx="3" fill="#64748b"/>`).join("");
  return (
    cmp("ctmt", `<path d="M40,872 V230 A340,210 0 0 1 720,230 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="12"/><path d="M50,866 V232 A330,200 0 0 1 710,232 V866" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`) +
    efek("sump", `<rect x="48" y="836" width="664" height="30" fill="#2563eb" opacity=".6"/><text x="200" y="856" text-anchor="middle" style="font-size:13px">air terkumpul di sump</text>`) +
    /* bejana */
    cmp("rpv", `<path d="M230,545 A70,50 0 0 1 370,545 V770 A70,60 0 0 1 230,770 Z" fill="#12283f" stroke="#94a3b8" stroke-width="7"/>`) +
    lp("pr",
      `<rect x="258" y="560" width="84" height="88" fill="#ef4444" opacity=".55"/>` +
      pipa("M395,640 H356 V800 H300 V772", W.dingin, 9) + pipa("M192,640 H244 V800 H300", W.dingin, 9), "pm") +
    `<path d="M258,556 V786 M342,556 V786" stroke="#cbd5e1" stroke-width="3"/>` +
    cmp("core", `<rect x="264" y="652" width="72" height="118" fill="url(#gCore)" filter="url(#glow)" opacity=".5"/><rect x="264" y="652" width="72" height="118" fill="url(#gCore)"/><rect id="decay" x="264" y="652" width="72" height="118" fill="#f97316"/><rect x="264" y="652" width="72" height="118" fill="url(#batang)"/>`) +
    cmp("crd", batang) +
    lp("pr", `<path class="flow" d="M283,766 V606 M300,766 V606 M318,766 V606"/>` + pipa("M300,600 H515 V548", W.panas, 13) + pipa("M300,600 H192", W.panas, 9), "pm") +
    cmp("loop3", `<rect x="62" y="582" width="130" height="76" rx="10" fill="#1b2836" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/><text x="127" y="614" text-anchor="middle" font-weight="600">3 loop lain</text><text x="127" y="636" text-anchor="middle" class="lbl">SG + RCP</text>`) +
    lp("pr", pipa("M192,726 H214 V646", W.dingin, 4), "pm") +
    cmp("cvcs", `<rect x="62" y="698" width="130" height="54" rx="10" fill="#172554" stroke="#60a5fa" stroke-width="2"/><text x="127" y="721" text-anchor="middle" font-weight="600">CVCS</text><text x="127" y="740" text-anchor="middle" class="lbl">boron, inventaris</text>`) +
    /* pressurizer */
    lp("pr", `<path class="pipe" d="M423,525 V600" stroke="#ef4444" stroke-width="7"/>`) +
    cmp("prz", `<rect x="398" y="356" width="50" height="170" rx="25" fill="#162230" stroke="#94a3b8" stroke-width="5"/><svg x="401" y="359" width="44" height="164" viewBox="0 0 44 164"><rect width="44" height="164" rx="22" fill="#fb923c" opacity=".45"/><path d="M0,66 H44 V142 A22,22 0 0 1 0,142 Z" fill="#3b82f6" opacity=".85"/><path d="M12,160 V126 M22,162 V120 M32,160 V126" stroke="#fde047" stroke-width="3"/></svg>`) +
    efek("porv", semburan(423, 350, "#e2e8f0", [[-22, -40], [0, -52], [22, -40], [-10, -48]], 7) + peringatan(458, 284, "PORV macet terbuka", "end")) +
    /* SG */
    cmp("sg", `<path d="M475,190 Q475,130 540,130 Q605,130 605,190 V300 L590,340 V530 A50,48 0 0 1 490,530 V340 L475,300 Z" fill="#162230" stroke="#94a3b8" stroke-width="5"/><path d="M478,250 H602 V299 L587,339 V526 H493 V339 L478,299 Z" fill="#2563eb" opacity=".45"/><path d="M490,528 H590 M540,528 V576" stroke="#94a3b8" stroke-width="4"/>` +
      [494, 516, 538, 560, 582].map((x) => `<rect x="${x - 6}" y="206" width="12" height="34" rx="3" fill="#64748b"/>`).join("")) +
    lp("pr", `<path d="M492,532 H538 V574 A48,46 0 0 1 492,532 Z" fill="#ef4444" opacity=".8"/><path d="M542,532 H588 A48,46 0 0 1 542,574 Z" fill="#38bdf8" opacity=".8"/>` + pipa("M512,528 V392 Q512,362 540,362 Q568,362 568,392 V528", "url(#gUtube)", 5) + pipa("M526,528 V404 Q526,384 540,384 Q554,384 554,404 V528", "url(#gUtube)", 5), "pm") +
    lp("ws", `<path class="flow" style="stroke:#bfdbfe;stroke-opacity:.6" d="M500,500 V262 M580,500 V262"/><path class="flow" style="stroke:#fdba74" d="M505,200 V166 M540,200 V146 M575,200 V166"/>`) +
    efek("sgtr", semburan(526, 450, "#ef4444", [[-22, -24], [-26, 6], [-16, 28], [-28, -8]], 6) + peringatan(602, 452, "tabung pecah", "start")) +
    /* kaki dingin + RCP */
    lp("pr", pipa("M565,560 V745 H440 V712", W.dingin, 12) + pipa("M420,690 H395 V640 H352", W.dingin, 12), "pm") +
    cmp("rcp", `<rect x="427" y="620" width="26" height="50" rx="5" fill="#0f766e" stroke="#5eead4" stroke-width="2"/>` + pompa(440, 690, 22, "#5eead4", "rcpfan") + `<g class="berhenti">${silang(440, 690)}</g>`) +
    efek("brk", semburan(395, 668, "#e2e8f0", [[-26, 44], [6, 56], [30, 40], [-8, 50], [18, 52]], 9) + `<text x="336" y="862" class="warn">PIPA KAKI DINGIN PUTUS</text>`) +
    efek("kering", `<path d="M235,548 A65,45 0 0 1 365,548 V735 H235 Z" fill="#0b1117" opacity=".68"/><text x="300" y="716" text-anchor="middle" style="font-size:12px;font-weight:700">uap</text>`) +
    /* sistem siaga */
    siaga("eccs", pipa("M760,792 H408 V694", W.darurat, 5)) +
    siaga("acc", pipa("M668,726 V792 H408 V694", W.darurat, 5)) +
    cmp("acc", `<rect x="636" y="636" width="64" height="92" rx="26" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><path d="M638,676 H698" stroke="#a78bfa"/><text x="668" y="666" text-anchor="middle" style="font-size:12px">N₂</text><text x="668" y="700" text-anchor="middle" style="font-size:12px">air+B</text>`) +
    siaga("afw", pipa("M760,724 H735 V650", W.darurat, 5)) +
    cmp("afw", `<rect x="760" y="702" width="150" height="46" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="835" y="722" text-anchor="middle" style="font-size:14px" font-weight="600">Air umpan bantu</text><text x="835" y="739" text-anchor="middle" class="lbl" style="font-size:12px">turbin uap + motor</text>`) +
    cmp("eccs", `<rect x="760" y="764" width="150" height="62" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="835" y="788" text-anchor="middle" style="font-size:14px" font-weight="600">ECCS + RWST</text><text x="835" y="808" text-anchor="middle" class="lbl" style="font-size:12px">injeksi air borat</text>`) +
    siaga("resirk", pipa("M600,852 H742 V808 H760", W.darurat, 5)) +
    efek("spray", Array.from({ length: 12 }, (_, i) => `<circle class="drop" cx="${110 + i * 48}" cy="${150 + (i % 2) * 14}" r="3" fill="#c4b5fd" style="animation-delay:${((i * 0.31) % 1.5).toFixed(2)}s"/>`).join("") + teks(250, 130, "semprotan pengungkung", "middle", "fill:#c4b5fd")) +
    /* uap & umpan */
    lp("ws", pipa("M540,128 V88 H745 V200 H800", W.uap, 11) + pipa("M760,640 H735 V285 H605", W.umpan, 8)) +
    efek("afw", pipa("M735,650 V285 H605", W.darurat, 8)) +
    `<g class="nolink">${katup(655, 88)}${katup(745, 150, "msiv")}</g>` +
    efek("adv", semburan(655, 80, "#fed7aa", [[-14, -44], [6, -50], [20, -42]], 7) + teks(640, 34, "uap dibuang ke atmosfer", "end", "fill:#fdba74")) +
    pulauTurbin({ daya: "1.148 MWe", uap: "≈6,9 MPa", umpan: "227 °C" }) +
    efek("cdmg", `<rect x="250" y="676" width="100" height="26" rx="6" fill="#7f1d1d" stroke="#f87171"/><text x="300" y="694" text-anchor="middle" style="font-size:13px;font-weight:700">teras rusak</text>`) +
    efek("ctfail", peringatan(380, 60, "PENGUNGKUNG BOCOR")) +
    `<g class="nolink">
      ${garis("M274,444 H196")}${teks(190, 449, "Batang kendali (CRDM)", "end")}
      ${garis("M231,520 H196 V505")}${teks(190, 506, "Bejana tekan reaktor", "end")}
      ${garis("M262,690 H222 V800 H196")}${teks(190, 805, "Teras 193 perangkat", "end", "fill:#fdba74;font-weight:600")}
      ${teks(423, 318, "Pressurizer", "middle")}
      ${garis("M474,230 H450")}${teks(444, 235, "Generator uap", "end")}${teks(444, 253, "(tabung U)", "end")}
      ${teks(470, 682, "Pompa RCP")}
      ${teks(668, 626, "Akumulator", "middle")}
      ${teks(380, 896, "Gedung pengungkung (beton prategang)", "middle", "font-size:13px")}
      ${tag(470, 600, "327 °C", W.panas)}${tag(505, 745, "293 °C", W.dingin)}${tag(423, 337, "15,5 MPa", "#e2e8f0")}
    </g>`
  );
};
