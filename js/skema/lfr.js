/* Skema BREST-OD-300: kolam timbal dalam bejana logam-beton, generator uap terendam, tanpa loop perantara.
   Pompa mengangkat timbal ke sisi dingin; beda tinggi permukaan (Δh) mendorong timbal lewat teras. */
SKEMA.lfr = () => {
  const batang = [206, 240].map((x) => `<path d="M${x},332 V520" stroke="#475569" stroke-width="3"/><rect x="${x - 9}" y="270" width="18" height="36" rx="3" fill="#64748b"/><rect class="rod" x="${x - 4}" y="520" width="8" height="40" rx="2" fill="#e2e8f0"/>`).join("");
  return (
    cmp("ctmt", `<path d="M30,872 V120 H730 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="10"/>`) +
    /* bejana beton, pelapis baja, timbal */
    cmp("vessel", `<rect x="50" y="312" width="420" height="540" rx="14" fill="#44403c" stroke="#a8a29e" stroke-width="4"/><path d="M58,330 V842 M462,330 V842" stroke="#57534e" stroke-width="6" stroke-dasharray="4 10"/>`) +
    cmp("pool",
      `<rect x="72" y="332" width="376" height="496" fill="#12283f" stroke="#cbd5e1" stroke-width="4"/>` +
      `<rect x="74" y="420" width="372" height="406" fill="#38bdf8" opacity=".22"/>` +
      `<rect x="172" y="420" width="136" height="50" fill="#12283f"/><rect x="172" y="470" width="136" height="166" fill="#ef4444" opacity=".32"/>` +
      `<path d="M74,420 H168 M312,420 H446" stroke="#7dd3fc" stroke-width="3"/><path d="M172,470 H308" stroke="#fca5a5" stroke-width="3"/>` +
      `<path d="M170,384 V636 M310,384 V636 M170,636 H186 M294,636 H310" stroke="#94a3b8" stroke-width="4" fill="none"/>`) +
    cmp("lid", `<rect x="46" y="304" width="428" height="28" rx="4" fill="#374151" stroke="#94a3b8" stroke-width="2"/>`) +
    cmp("core", `<rect x="186" y="640" width="108" height="76" fill="url(#gCore)" filter="url(#glow)" opacity=".7"/><rect x="186" y="640" width="108" height="76" fill="url(#gCore)"/><rect x="186" y="640" width="108" height="76" fill="url(#batang)"/><rect id="decay" x="180" y="634" width="120" height="88" fill="#f97316"/><rect x="186" y="716" width="108" height="10" fill="#475569"/>`) +
    cmp("crd", batang) +
    /* primer: naik di teras, turun di generator uap, diangkat pompa, turun di sisi luar */
    lp("pr",
      `<path class="flow" d="M204,716 V646 M224,716 V646 M256,716 V646 M276,716 V646"/>` +
      pipa("M282,640 V500 H355 V646", W.panas, 7) +
      pipa("M355,654 V692 H414 V436 H432 V804 H252 V728", W.dingin, 7) +
      pipa("M84,430 V804 H228 V728", W.dingin, 5), "pm") +
    cmp("sg", `<rect x="332" y="482" width="46" height="170" rx="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/><path d="M342,496 V640 M350,496 V640 M360,496 V640 M368,496 V640" stroke="${W.umpan}" stroke-width="2" opacity=".7"/>`) +
    cmp("pump", `<path d="M414,300 V586" stroke="#94a3b8" stroke-width="5"/><rect x="398" y="262" width="32" height="42" rx="5" fill="#475569" stroke="#cbd5e1"/>${pompa(414, 600, 15, "#7dd3fc", "rcpfan")}<g class="berhenti">${silang(414, 600, 12)}</g>`) +
    /* air dan uap */
    lp("ws", pipa("M760,640 H700 V270 H368 V484", W.umpan, 7) + pipa("M344,484 V200 H800", W.uap, 10)) +
    /* pendingin darurat udara */
    siaga("dhr", pipa("M142,452 V204", W.darurat, 5) + pipa("M112,204 V452", W.darurat, 5)) +
    cmp("dhr", `<rect x="102" y="452" width="50" height="124" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><path d="M112,466 V562 M127,466 V562 M142,466 V562" stroke="#a78bfa" stroke-width="2"/>` +
      `<path d="M92,204 V128 L108,108 V40 H146 V108 L162,128 V204 Z" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/><path d="M102,186 H152 M102,172 H152 M102,158 H152" stroke="#a78bfa" stroke-width="4"/>`) +
    efek("dhr", semburan(127, 50, "#fdba74", [[-12, -40], [0, -48], [12, -40]], 7)) +
    /* efek kecelakaan */
    efek("bocorSG", semburan(356, 600, "#e2e8f0", [[-16, -20], [18, -24], [0, -36], [20, 8]], 6) + peringatan(600, 680, "air 24,5 MPa masuk ke timbal")) +
    efek("naik", semburan(394, 560, "#e2e8f0", [[0, -130], [4, -120], [-3, -110]], 5) + semburan(400, 300, "#e2e8f0", [[0, -60], [10, -56]], 6) + teks(470, 456, "gelembung uap ke ruang gas", "start", "font-size:13px;fill:#e2e8f0")) +
    efek("tutupSG", silang(740, 640, 12) + silang(720, 200, 12)) +
    efek("beku", `<rect x="334" y="560" width="42" height="90" rx="8" fill="#e0f2fe" opacity=".7" class="pulsa"/>` + peringatan(600, 680, "timbal membeku di tabung")) +
    efek("bocorPb", `<path d="M448,700 C456,710 452,730 460,744 C466,760 456,780 462,800 L466,800 C468,770 470,740 466,700 Z" fill="#cbd5e1"/>` + peringatan(600, 740, "timbal merembes ke beton")) +
    efek("segel", teks(600, 770, "membeku dan menyumbat retakan", "middle", "font-size:14px;fill:#7dd3fc;font-weight:600")) +
    pulauTurbin({ daya: "300 MWe", uap: "±24,5 MPa", umpan: "340 °C", tengah: ["Pemanas", "ulang"], yUap: 178 }) +
    `<g class="nolink">
      ${teks(176, 150, "Pengungkung")}${teks(170, 60, "Pendingin udara")}${teks(170, 77, "darurat")}
      ${teks(432, 254, "Pompa", "middle", "font-size:13px")}
      ${teks(240, 396, "gas", "middle", "font-size:13px")}
      ${`<path d="M188,422 V468 M182,422 H194 M182,468 H194" stroke="#e2e8f0" stroke-width="2"/>`}${teks(196, 451, "Δh", "start", "font-size:14px;font-weight:600")}
      ${teks(166, 684, "Teras", "end", "fill:#fdba74;font-weight:600")}
      ${garis("M380,520 H500")}${teks(506, 516, "Generator uap")}${teks(506, 533, "terendam", "start", "font-size:13px")}
      ${garis("M430,610 H500")}${teks(506, 614, "Pompa timbal")}
      ${teks(260, 868, "Kolam timbal dalam bejana logam-beton", "middle")}
      ${tag(240, 600, "540 °C", W.panas)}${tag(330, 780, "420 °C", W.dingin)}${tag(560, 226, "505 °C", W.uap)}${tag(560, 296, "340 °C", W.umpan)}
    </g>`
  );
};
