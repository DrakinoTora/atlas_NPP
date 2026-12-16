/* Skema BWR-5 dengan pengungkung Mark II */
SKEMA.bwr = () => {
  const bilah = [300, 320, 340, 360].map((x) => `<rect class="rod" x="${x - 4}" y="505" width="7" height="122" fill="#e2e8f0"/>`).join("");
  const crd = [300, 320, 340, 360].map((x) => `<rect x="${x - 6}" y="604" width="11" height="40" rx="2" fill="#64748b"/>`).join("");
  const gelembung = Array.from({ length: 22 }, (_, i) => `<circle class="bub" cx="${294 + ((i * 37) % 73)}" cy="${420 + ((i * 23) % 70)}" r="${1.6 + (i % 3)}" fill="#fff" style="animation-delay:${((i * 0.27) % 2).toFixed(2)}s"/>`).join("");
  return (
    cmp("bldg", `<rect x="20" y="22" width="730" height="856" rx="14" fill="#0e161e" stroke="#2c3a48" stroke-width="2" stroke-dasharray="10 6"/>`) +
    cmp("dw", `<path d="M190,110 A140,60 0 0 1 470,110 L600,650 H60 Z" fill="#101c28" stroke="#4b5b6b" stroke-width="9"/>`) +
    cmp("pool", `<rect x="60" y="654" width="540" height="206" fill="#101c28" stroke="#4b5b6b" stroke-width="9"/><rect x="65" y="742" width="530" height="113" fill="#2563eb" opacity=".5"/><path d="M65,742 q22,-7 44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t44,0 t46,0" fill="none" stroke="#60a5fa" stroke-width="3"/>` +
      [110, 170, 480, 520].map((x) => `<rect x="${x - 7}" y="652" width="14" height="140" fill="#64748b"/>`).join("")) +
    efek("panaspool", `<rect x="65" y="742" width="530" height="113" fill="#ef4444" opacity=".35"/>`) +
    /* resirkulasi */
    lp("rc",
      pipa("M400,505 H470 V572", W.dingin, 10) + pipa("M488,590 H496 V392 H404", W.dingin, 8) +
      pipa("M260,505 H190 V572", W.dingin, 10) + pipa("M172,590 H164 V392 H256", W.dingin, 8), "pm") +
    cmp("recirc", pompa(470, 590, 18, "#5eead4", "rcpfan") + pompa(190, 590, 18, "#5eead4", "rcpfan") + `<g class="berhenti">${silang(470, 590, 13)}${silang(190, 590, 13)}</g>`) +
    /* bejana */
    cmp("rpv", `<path d="M250,170 A80,55 0 0 1 410,170 V540 A80,60 0 0 1 250,540 Z" fill="#12283f" stroke="#94a3b8" stroke-width="7"/>`) +
    `<svg x="253" y="118" width="154" height="480" viewBox="253 118 154 480"><path d="M253,170 A77,52 0 0 1 407,170 V262 H253 Z" fill="#fb923c" opacity=".28"/><path d="M253,262 H407 V540 A77,57 0 0 1 253,540 Z" fill="#2563eb" opacity=".5"/></svg>` +
    lp("rc", `<path class="flow" d="M266,300 V560 H300 M394,300 V560 H360"/><path class="flow" d="M330,585 V504"/>`, "pm") +
    cmp("dryer", `<path d="M276,178 H384 V206 H276 Z" fill="#3b2412" stroke="#fdba74" stroke-width="2"/>` + [290, 306, 322, 338, 354, 370].map((x) => `<path d="M${x},180 l5,6 l-5,6 l5,6 l-5,6" fill="none" stroke="#fdba74"/>`).join("")) +
    cmp("sep", [290, 310, 330, 350, 370].map((x) => `<rect x="${x - 6}" y="222" width="12" height="46" rx="4" fill="#475569" stroke="#cbd5e1"/><path d="M${x},268 V300" stroke="#cbd5e1" stroke-width="5"/>`).join("") + `<path d="M280,318 Q280,300 330,300 Q380,300 380,318" fill="#334155" stroke="#cbd5e1" stroke-width="2"/>`) +
    `<path d="M280,316 V512 M380,316 V512" stroke="#cbd5e1" stroke-width="4"/><rect x="283" y="318" width="94" height="52" fill="url(#gBoil)" opacity=".6"/>` +
    cmp("jet", [263, 387].map((x) => `<path d="M${x},392 h10 l-2,14 v44 l4,50 h-14 l4,-50 v-44 Z" fill="#0f766e" stroke="#5eead4" stroke-width="1.5"/>`).join("")) +
    cmp("core", `<rect x="286" y="370" width="88" height="130" fill="url(#gCore)" filter="url(#glow)" opacity=".5"/><rect x="286" y="370" width="88" height="130" fill="url(#gCore)"/><rect id="decay" x="286" y="370" width="88" height="130" fill="#f97316"/><rect x="286" y="370" width="88" height="130" fill="url(#batang)"/>${gelembung}`) +
    cmp("crd", crd + bilah) +
    lp("ws", `<path class="flow" d="M330,366 V302"/><path class="flow" style="stroke:#fed7aa" d="M310,218 V170 M350,218 V170 M330,170 V150 H396 V196"/>`) +
    efek("kering", `<path d="M254,170 A76,51 0 0 1 406,170 V440 H254 Z" fill="#0b1117" opacity=".66"/><text x="330" y="345" text-anchor="middle" style="font-size:12px;font-weight:700">uap</text>`) +
    /* uap utama & umpan */
    lp("ws", pipa("M410,200 H800", W.uap, 11) + pipa("M760,640 H742 V285 H410", W.umpan, 8)) +
    efek("rcic", pipa("M704,285 H410", W.darurat, 8)) +
    `<g class="nolink">${katup(462, 200, "msiv")}${katup(530, 200, "msiv")}</g>` + cmp("msiv", `<rect x="446" y="184" width="100" height="32" fill="transparent"/>`) +
    siaga("srv", pipa("M434,206 V262 L530,442 V812", W.uapBasah, 6)) +
    cmp("srv", `<circle cx="434" cy="226" r="9" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/>`) +
    efek("srv", semburan(530, 812, "#e2e8f0", [[-34, -18], [34, -18], [-18, -34], [18, -34]], 7)) +
    /* sistem siaga */
    siaga("rcic", pipa("M690,206 V226", W.uap, 5) + pipa("M602,800 H628 V247 H646", W.darurat, 4) + pipa("M704,268 V284", W.darurat, 5)) +
    cmp("rcic", `<rect x="646" y="226" width="88" height="42" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="690" y="253" text-anchor="middle" font-weight="600">RCIC</text>`) +
    siaga("slcs", pipa("M662,328 H374", W.darurat, 4)) +
    cmp("slcs", `<rect x="662" y="304" width="72" height="50" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="698" y="326" text-anchor="middle" font-weight="600">SLCS</text><text x="698" y="343" text-anchor="middle" class="lbl" style="font-size:12px">boron</text>`) +
    siaga("eccs", pipa("M602,826 H688 V640", W.darurat, 6) + pipa("M650,560 V358 H374", W.darurat, 6)) +
    cmp("eccs", `<rect x="622" y="560" width="112" height="80" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="678" y="588" text-anchor="middle" font-weight="600">ECCS</text><text x="678" y="607" text-anchor="middle" class="lbl" style="font-size:12px">HPCS · LPCS</text><text x="678" y="624" text-anchor="middle" class="lbl" style="font-size:12px">LPCI (RHR)</text>`) +
    efek("eccs", [300, 320, 340, 360].map((x, i) => `<circle class="drop" cx="${x}" cy="350" r="2.6" fill="#c4b5fd" style="animation-delay:${i * 0.3}s"/>`).join("")) +
    efek("brk", semburan(470, 530, "#e2e8f0", [[40, -24], [52, 6], [36, 34], [48, -8], [46, 22]], 8) + peringatan(330, 704, "PIPA RESIRKULASI PUTUS")) +
    efek("vent", [110, 170, 480, 520].map((x) => semburan(x, 792, "#e2e8f0", [[-18, 24], [18, 24]], 6)).join("")) +
    pulauTurbin({ daya: "1.062 MWe", uap: "7,0 MPa", umpan: "216 °C", yUap: 178 }) +
    cmp("offgas", `<rect x="1160" y="520" width="150" height="50" rx="10" fill="#292524" stroke="#a8a29e" stroke-width="2"/><text x="1235" y="541" text-anchor="middle" style="font-size:14px" font-weight="600">Off-gas</text><text x="1235" y="559" text-anchor="middle" class="lbl" style="font-size:12px">H₂, O₂, gas mulia</text><path d="M1100,478 V500 H1235 V520" fill="none" stroke="#a8a29e" stroke-width="3" stroke-dasharray="6 5"/>`) +
    cmp("perisai", `<rect x="756" y="76" width="476" height="226" rx="14" fill="none" stroke="#f87171" stroke-width="2.5" stroke-dasharray="3 7"/><rect x="1010" y="54" width="222" height="26" rx="6" fill="#2a1416" stroke="#f87171"/><text x="1121" y="72" text-anchor="middle" style="font-size:13px">Perisai: uap membawa N-16</text>`) +
    efek("cdmg", `<rect x="278" y="420" width="104" height="26" rx="6" fill="#7f1d1d" stroke="#f87171"/><text x="330" y="438" text-anchor="middle" style="font-size:13px;font-weight:700">teras rusak</text>`) +
    efek("ctfail", peringatan(330, 76, "PENGUNGKUNG GAGAL")) +
    efek("flux", peringatan(330, 704, "FLUKS NEUTRON MELONJAK")) +
    `<g class="nolink">
      ${garis("M274,192 H150")}${teks(144, 190, "Pengering", "end")}${teks(144, 207, "uap", "end")}
      ${garis("M282,245 H138")}${teks(132, 243, "Separator", "end")}${teks(132, 260, "uap", "end")}
      ${garis("M284,440 H108")}${teks(102, 436, "Teras", "end", "fill:#fdba74;font-weight:600")}${teks(102, 454, "mendidih", "end", "fill:#fdba74;font-weight:600")}
      ${garis("M262,352 V335 H118 M268,392 V352")}${teks(112, 340, "Jet pump", "end")}
      ${teks(190, 630, "Pompa", "middle", "font-size:13px")}${teks(190, 645, "resirkulasi", "middle", "font-size:13px")}
      ${garis("M392,632 H372")}${teks(396, 637, "Bilah kendali", "start", "font-size:13px")}
      ${teks(330, 826, "Kolam supresi (wetwell)", "middle")}${teks(330, 728, "", "middle")}
      ${teks(462, 176, "", "middle")}${teks(496, 240, "MSIV", "middle", "font-size:13px")}
      ${teks(40, 48, "Gedung reaktor")}${teks(90, 620, "Drywell", "start", "font-size:13px")}
      ${tag(430, 128, "286 °C", W.uap)}${tag(530, 505, "278 °C", W.dingin)}
    </g>`
  );
};
