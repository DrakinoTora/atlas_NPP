/* Skema BN-800: kolam natrium di kiri, satu dari tiga loop sekunder di tengah */
W.naPanas = "#f472b6";
W.naDingin = "#818cf8";
SKEMA.fbr = () => {
  const modul = (x, h) => `<rect x="${x}" y="330" width="44" height="${h}" rx="16" fill="#162230" stroke="#94a3b8" stroke-width="4"/>`;
  return (
    cmp("ctmt", `<path d="M30,872 V120 H404 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="9"/>`) +
    `<path d="M428,872 V244 H722 V872 Z" fill="none" stroke="#33475a" stroke-width="3" stroke-dasharray="9 7"/>` +
    /* bejana ganda dan kolam */
    cmp("guard", `<path d="M54,372 V736 Q54,832 195,832 Q336,832 336,736 V372" fill="#0b1117" stroke="#78909c" stroke-width="6"/>`) +
    cmp("pool", `<path d="M70,372 V732 Q70,814 195,814 Q320,814 320,732 V372 Z" fill="#12283f" stroke="#cbd5e1" stroke-width="5"/><path d="M73,418 H317 V596 H254 V640 H136 V596 H73 Z" fill="#ef4444" opacity=".3"/><path d="M73,596 H136 V640 H254 V596 H317 V732 Q316,811 195,811 Q74,811 73,732 Z" fill="#38bdf8" opacity=".25"/><path d="M73,418 H317" stroke="#fca5a5" stroke-width="3"/><path d="M73,596 H136 V640 H254 V596 H317" fill="none" stroke="#94a3b8" stroke-width="3"/>`) +
    cmp("catcher", `<path d="M124,752 H266 L254,770 H136 Z" fill="#57534e" stroke="#d6d3d1" stroke-width="2"/>`) +
    cmp("core", `<rect x="136" y="676" width="118" height="14" fill="#475569"/><rect x="146" y="628" width="98" height="46" fill="url(#gCore)" filter="url(#glow)" opacity=".7"/><rect x="146" y="628" width="98" height="46" fill="url(#gCore)"/><rect x="146" y="628" width="98" height="46" fill="url(#batang)"/><rect id="decay" x="140" y="622" width="110" height="58" fill="#f97316"/>`) +
    /* primer */
    lp("pr",
      pipa("M284,672 V786 H104 V688", W.dingin, 6) + pipa("M118,668 H128 V683 H140", W.dingin, 6) +
      `<path class="flow" d="M162,690 V600 M181,690 V600 M209,690 V600 M228,690 V600"/>` +
      pipa("M236,604 V462 H262", W.panas, 7), "pm") +
    cmp("ihx", `<rect x="262" y="438" width="46" height="232" rx="12" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/><path d="M272,452 V656 M279,452 V656 M291,452 V656 M298,452 V656" stroke="#f472b6" stroke-width="2" opacity=".7"/>`) +
    cmp("pump", `<path d="M104,334 V652" stroke="#94a3b8" stroke-width="5"/><rect x="92" y="296" width="24" height="40" rx="5" fill="#475569" stroke="#cbd5e1"/>${pompa(104, 668, 16, "#7dd3fc", "rcpfan")}<g class="berhenti">${silang(104, 668, 13)}</g>`) +
    /* tutup, batang */
    cmp("plug", `<rect x="46" y="342" width="298" height="30" rx="4" fill="#374151" stroke="#94a3b8" stroke-width="2"/><rect x="140" y="328" width="110" height="20" rx="5" fill="#64748b" stroke="#e2e8f0" stroke-width="2"/><rect x="160" y="316" width="62" height="14" rx="4" fill="#94a3b8"/>`) +
    cmp("crd", `<rect x="168" y="372" width="54" height="150" rx="5" fill="#1f2937" stroke="#94a3b8" stroke-width="2"/><rect class="rod" x="175" y="500" width="8" height="98" rx="2" fill="#e2e8f0"/><rect class="rod" x="207" y="500" width="8" height="98" rx="2" fill="#e2e8f0"/><rect class="rodp" x="191" y="500" width="8" height="98" rx="2" fill="#a78bfa"/>`) +
    /* sekunder */
    lp("mo",
      pipa("M274,438 V262 H664 V330", W.naPanas, 8) + pipa("M664,336 V516", W.naPanas, 4) + pipa("M664,520 V542 H622 V298 H534 V330", W.naPanas, 7) +
      pipa("M534,336 V616", W.naDingin, 4) + pipa("M534,620 V700 H446 V300 H294 V438", W.naDingin, 8), "pm") +
    cmp("na2", pompa(446, 560, 18, W.naDingin, "rcpfan") + `<g class="berhenti">${silang(446, 560, 13)}</g><rect x="428" y="380" width="36" height="60" rx="14" fill="#1e1b3a" stroke="${W.naDingin}" stroke-width="3"/><path d="M430,412 H462 V426 a14,12 0 0 1 -32,0 Z" fill="${W.naDingin}" opacity=".6"/>`) +
    /* generator uap: penguap kiri, superheater kanan */
    cmp("sg", modul(520, 292) + modul(650, 192) + `<path d="M534,340 V610" stroke="${W.naPanas}" stroke-width="7" opacity=".5"/><path d="M664,340 V510" stroke="${W.naPanas}" stroke-width="7" opacity=".5"/>`) +
    lp("ws",
      pipa("M760,640 H551 V338", W.umpan, 6) + pipa("M551,326 V314 H590 V566 H681 V338", W.uapBasah, 6, "stroke:#334155") + pipa("M681,326 V200 H800", W.uap, 10)) +
    efek("tutupSG", silang(740, 640, 12) + silang(720, 200, 12)) +
    efek("bocorSG", semburan(664, 420, "#fde68a", [[-34, -30], [30, -30], [-36, 12], [30, 16], [0, -44]], 7) + peringatan(660, 590, "natrium + air → hidrogen", "middle")) +
    /* udara */
    siaga("dhr", pipa("M486,262 V190", W.naPanas, 6) + pipa("M420,190 V300", W.naDingin, 6)) +
    cmp("dhr", `<path d="M404,196 V110 L426,84 V36 H484 V84 L506,110 V196 Z" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/><path d="M416,178 H494 M416,164 H494 M416,150 H494" stroke="#a78bfa" stroke-width="4"/>`) +
    efek("dhr", semburan(455, 100, "#fdba74", [[-12, -66], [0, -74], [12, -66]], 7)) +
    /* tangki buang */
    siaga("buang", pipa("M534,700 V760", W.naDingin, 6)) +
    cmp("dump", `<rect x="466" y="760" width="150" height="62" rx="26" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="541" y="787" text-anchor="middle" style="font-size:14px" font-weight="600">Tangki buang</text><text x="541" y="806" text-anchor="middle" class="lbl" style="font-size:12px">natrium</text>`) +
    efek("api", semburan(446, 480, "#fb923c", [[-22, -30], [22, -30], [0, -44], [-30, -8], [30, -8]], 10) + semburan(446, 470, "#f8fafc", [[-30, -90], [0, -110], [30, -90]], 12) + peringatan(480, 738, "natrium terbakar", "middle")) +
    pulauTurbin({ daya: "880 MWe", uap: "±14 MPa", umpan: "210 °C", tengah: ["Pemanas", "ulang uap"], yUap: 172 }) +
    `<g class="nolink">
      ${teks(122, 306, "Pompa primer")}
      ${teks(122, 396, "argon", "start", "font-size:13px")}
      ${teks(44, 150, "Gedung reaktor")}
      ${teks(186, 238, "Tutup putar")}${garis("M230,314 V246")}
      ${teks(195, 706, "Teras", "middle", "fill:#fdba74;font-weight:600")}
      ${teks(195, 748, "Penangkap teras", "middle", "font-size:12px")}
      ${teks(150, 545, "batang", "middle", "font-size:13px")}
      ${teks(285, 432, "IHX", "middle", "font-size:13px")}
      ${teks(195, 856, "Kolam natrium, dua bejana", "middle")}
      ${teks(516, 60, "Penukar natrium–udara")}
      ${teks(470, 396, "tangki", "start", "font-size:12px")}${teks(470, 411, "muai", "start", "font-size:12px")}
      ${teks(470, 576, "Pompa", "start", "font-size:13px")}${teks(470, 592, "sek.", "start", "font-size:13px")}
      ${teks(546, 654, "Penguap", "start")}${teks(636, 284, "Superheater", "end", "font-size:13px")}
      ${teks(714, 862, "satu dari tiga loop sekunder", "end", "font-size:13px")}
      ${tag(110, 455, "547 °C", W.panas)}${tag(195, 786, "354 °C", W.dingin)}${tag(350, 262, "505 °C", W.naPanas)}${tag(370, 300, "309 °C", W.naDingin)}${tag(744, 228, "490 °C", W.uap)}
    </g>`
  );
};
