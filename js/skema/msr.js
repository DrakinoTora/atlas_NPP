/* Skema MSBR: garam bahan bakar di sel panas kiri, satu dari empat loop garam pendingin di tengah */
SKEMA.msr = () => {
  const OLAH = "#a3e635", NP = W.naPanas, ND = W.naDingin;
  const grafit = Array.from({ length: 8 }, (_, i) => `<rect x="${103 + i * 16}" y="300" width="10" height="186" fill="#57534e" stroke="#292524"/>`).join("");
  const saluran = Array.from({ length: 7 }, (_, i) => `M${116 + i * 16},492 V292`).join(" ");
  return (
    cmp("cell", `<path d="M30,872 V106 H424 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="9"/>`) +
    /* pendingin tangki kuras sampai ke atap */
    lp("ec", `<path d="M96,742 H54 V60" fill="none" stroke="#5b4b8a" stroke-width="5"/><path d="M96,790 H42" fill="none" stroke="#5b4b8a" stroke-width="5"/>`) +
    efek("dingin", pipa("M96,742 H58 V62", "#c4b5fd", 5) + pipa("M44,62 V790 H96", W.darurat, 5) + semburan(90, 26, "#fdba74", [[-18, -18], [0, -22], [18, -18]], 6)) +
    cmp("draincool", `<rect x="36" y="34" width="112" height="48" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><path d="M44,48 H140 M44,58 H140 M44,68 H140" stroke="#a78bfa" stroke-width="2"/>`) +
    /* bejana dan teras */
    cmp("vessel", `<path d="M86,310 Q86,262 166,262 Q246,262 246,310 V478 Q246,528 166,528 Q86,528 86,478 Z" fill="#1f2937" stroke="#cbd5e1" stroke-width="6"/>`) +
    cmp("salt", `<g class="sg-garam"><path d="M91,310 Q91,267 166,267 Q241,267 241,310 V478 Q241,523 166,523 Q91,523 91,478 Z" fill="url(#gGaram)"/></g>`) +
    `<defs><linearGradient id="gGaram" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0369a1"/><stop offset=".5" stop-color="#b45309"/><stop offset="1" stop-color="#ef4444"/></linearGradient></defs>` +
    cmp("core", grafit + `<rect id="decay" x="100" y="296" width="132" height="194" fill="#f97316"/>`) +
    lp("pr", `<path class="flow" style="stroke-width:2.5" d="${saluran}"/>`, "pm") +
    cmp("crd", `<rect x="146" y="196" width="40" height="44" rx="6" fill="#64748b" stroke="#cbd5e1"/><rect class="rod" x="153" y="208" width="8" height="120" rx="2" fill="#e2e8f0"/><rect class="rod" x="171" y="208" width="8" height="120" rx="2" fill="#e2e8f0"/>`) +
    /* primer */
    lp("pr", pipa("M216,272 V214 H262", W.panas, 9) + pipa("M298,214 H328 V262", W.panas, 9) + pipa("M328,266 V514", "#f59e0b", 5) + pipa("M328,518 V566 H196 V530", W.dingin, 9), "pm") +
    cmp("ihx", `<rect x="308" y="258" width="58" height="262" rx="20" fill="#1f2937" fill-opacity=".55" stroke="#e5e7eb" stroke-width="4"/>`) +
    cmp("pump", `<path d="M280,130 V200" stroke="#94a3b8" stroke-width="5"/><rect x="269" y="118" width="22" height="30" rx="5" fill="#475569" stroke="#cbd5e1"/><circle cx="280" cy="214" r="27" fill="#1f2937" stroke="#94a3b8" stroke-width="2"/>${pompa(280, 214, 18, "#fca5a5", "rcpfan")}<g class="berhenti">${silang(280, 214, 14)}</g>`) +
    /* gas buang */
    lp("rc", pipa("M300,196 V172 H340", OLAH, 4)) +
    cmp("gas", `<rect x="340" y="126" width="74" height="72" rx="10" fill="#1f2a10" stroke="${OLAH}" stroke-width="2"/><path d="M350,138 h54 M350,150 h54 M350,162 h54 M350,174 h54 M350,186 h54" stroke="#4d5b34" stroke-width="5" stroke-dasharray="5 4"/>`) +
    /* katup beku dan tangki kuras */
    lp("ec", `<path d="M150,528 V690" stroke="#475569" stroke-width="12"/>`) +
    efek("kuras", pipa("M150,528 V700", "#fb923c", 9)) +
    cmp("freeze", `<rect x="128" y="594" width="44" height="34" rx="6" fill="#1e3a5f" stroke="#7dd3fc" stroke-width="2"/><g class="sumbat"><rect x="143" y="598" width="14" height="26" fill="#e0f2fe"/></g><path d="M178,600 h16 M178,611 h16 M178,622 h16" stroke="#7dd3fc" stroke-width="3" class="kipasbeku"/>`) +
    efek("leleh", semburan(150, 612, "#fdba74", [[-14, 24], [0, 34], [14, 24]], 5) + peringatan(180, 656, "sumbat meleleh", "start")) +
    cmp("drain", `<rect x="92" y="690" width="176" height="122" rx="26" fill="#111a23" stroke="#a78bfa" stroke-width="4"/><path d="M116,704 V792 M140,704 V792 M164,704 V792 M188,704 V792 M212,704 V792 M236,704 V792" stroke="#7c6bb5" stroke-width="4"/>`) +
    efek("kuras", `<path d="M96,742 H264 V786 Q264,808 242,808 H118 Q96,808 96,786 Z" fill="#f97316" opacity=".6"/>`) +
    efek("tumpah", semburan(328, 560, "#fb923c", [[-20, 60], [0, 90], [20, 60], [30, 100]], 8) + `<path d="M290,864 q40,-16 110,-2 v6 H290 Z" fill="#f97316"/>` + peringatan(360, 700, "garam tumpah", "middle")) +
    /* olah garam */
    lp("rc", pipa("M300,566 V750 H470", OLAH, 4) + pipa("M470,776 H284 V570", "#65a30d", 4)) +
    cmp("proc", `<rect x="470" y="730" width="180" height="66" rx="10" fill="#1f2a10" stroke="${OLAH}" stroke-width="2"/><text x="560" y="757" text-anchor="middle" style="font-size:14px" font-weight="600">Pabrik olah garam</text><text x="560" y="778" text-anchor="middle" class="lbl" style="font-size:12px">Pa-233, U, tanah jarang</text>`) +
    /* garam pendingin */
    lp("mo",
      pipa("M346,262 V236 H556 V290", NP, 9) + pipa("M556,294 V556", NP, 4) + pipa("M556,560 V610 H346 V520", ND, 9) + pipa("M346,514 V266", ND, 4) +
      pipa("M480,236 V52 H950 V88", NP, 5) + pipa("M916,88 V70 H504 V610", ND, 5), "pm") +
    cmp("na2", pompa(440, 610, 18, ND, "rcpfan") + `<g class="berhenti">${silang(440, 610, 14)}</g>`) +
    cmp("sg", `<rect x="536" y="288" width="72" height="272" rx="28" fill="#162230" fill-opacity=".7" stroke="#94a3b8" stroke-width="5"/>`) +
    lp("ws", pipa("M760,640 H590 V552", W.umpan, 7) + pipa("M590,548 V296", "#c084fc", 5) + pipa("M590,290 V200 H800", W.uap, 10)) +
    pulauTurbin({ daya: "1.000 MWe", uap: "24,1 MPa", umpan: "371 °C", tengah: ["Pemanas ulang", "oleh garam"], pemanasUap: false, yUap: 172 }) +
    `<g class="nolink">
      ${teks(158, 64, "Pembuang panas tangki kuras")}
      ${teks(136, 222, "Batang", "end")}
      ${teks(296, 142, "Pompa", "start", "font-size:13px")}
      ${teks(377, 216, "unggun arang", "middle", "font-size:12px")}
      ${teks(374, 400, "Penukar", "start", "font-size:13px")}${teks(374, 416, "panas", "start", "font-size:13px")}
      ${teks(120, 616, "Katup beku", "end", "font-size:13px")}${garis("M122,611 H128")}
      ${teks(180, 834, "Tangki kuras", "middle")}
      ${teks(150, 858, "tanpa grafit, tidak bisa kritis", "middle", "font-size:12px")}
      ${teks(166, 396, "grafit", "middle", "font-weight:600")}
      ${teks(480, 648, "Pompa garam", "middle", "font-size:13px")}${teks(480, 664, "pendingin", "middle", "font-size:13px")}
      ${teks(620, 420, "Generator uap")}${teks(620, 438, "superkritis")}
      ${teks(418, 892, "Sel reaktor panas", "end", "font-size:13px")}
      ${tag(236, 236, "704 °C", W.panas)}${tag(262, 566, "566 °C", W.dingin)}${tag(436, 236, "621 °C", NP)}${tag(394, 560, "454 °C", ND)}${tag(700, 228, "538 °C", W.uap)}
    </g>`
  );
};
