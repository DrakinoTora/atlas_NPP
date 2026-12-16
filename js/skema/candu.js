/* Skema CANDU 6: figur-8 satu loop (loop kedua identik) */
SKEMA.candu = () => {
  const baris = [604, 638, 672, 706, 740];
  const kanal = baris.map((y, i) => {
    const lr = i % 2 === 0;
    const bundel = Array.from({ length: 12 }, (_, k) => `<rect x="${288 + k * 15.4}" y="${y - 5}" width="13.4" height="10" rx="2" fill="#c2410c"/>`).join("");
    return `<rect x="206" y="${y - 10}" width="348" height="20" rx="5" fill="#1e293b" stroke="#cbd5e1" stroke-width="1.6"/><rect x="208" y="${y - 7}" width="344" height="14" rx="4" fill="url(#${lr ? "gKanalLR" : "gKanalRL"})" opacity=".75"/>${bundel}`;
  }).join("");
  const arus = baris.map((y, i) => `<path class="flow" style="stroke-width:2" d="${i % 2 === 0 ? `M232,${y} H540` : `M528,${y} H220`}"/>`).join("");
  const sg = (x, kiri) => {
    const a = x - 18, b = x + 18;
    return `<path d="M${x - 46},190 Q${x - 46},148 ${x},148 Q${x + 46},148 ${x + 46},190 V262 L${x + 38},288 V410 A38,32 0 0 1 ${x - 38},410 V288 L${x - 46},262 Z" fill="#162230" stroke="#94a3b8" stroke-width="5"/><path d="M${x - 43},226 H${x + 43} V261 L${x + 35},287 V408 H${x - 35} V287 L${x - 43},261 Z" fill="#2563eb" opacity=".45"/><path d="M${x - 38},409 H${x + 38} M${x},409 V440" stroke="#94a3b8" stroke-width="3"/>${[-26, -9, 9, 26].map((d) => `<rect x="${x + d - 5}" y="194" width="10" height="24" rx="3" fill="#64748b"/>`).join("")}`;
  };
  const tabung = (x, g, kiri) => {
    const [m, k] = kiri ? [x - 18, x + 18] : [x + 18, x - 18];
    return pipa(`M${m},408 V318 Q${m},294 ${x},294 Q${k},294 ${k},318 V408`, `url(#${g})`, 5);
  };
  const header = (x, t) => `<circle cx="${x}" cy="500" r="13" fill="#1e293b" stroke="#e2e8f0" stroke-width="3"/>`;
  const sor = [312, 338, 390].map((x) => `<rect class="rod" x="${x - 3}" y="462" width="7" height="92" fill="#e2e8f0"/>`).join("");
  return (
    cmp("ctmt", `<path d="M30,872 V230 A350,212 0 0 1 730,230 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="11"/><path d="M40,866 V232 A340,202 0 0 1 720,232 V866" fill="none" stroke="#94a3b8" stroke-width="1.5"/>`) +
    lp("ws", pipa("M735,335 H172", W.umpan, 6)) +
    /* pressurizer */
    lp("pr", `<path class="pipe" d="M380,268 V316 H185 V452 M380,316 H575 V452" stroke="#ef4444" stroke-width="4"/>`) +
    cmp("prz", `<rect x="356" y="170" width="48" height="104" rx="23" fill="#162230" stroke="#94a3b8" stroke-width="4"/><svg x="359" y="173" width="42" height="98" viewBox="0 0 42 98"><rect width="42" height="98" rx="20" fill="#fb923c" opacity=".45"/><path d="M0,42 H42 V78 A20,20 0 0 1 0,78 Z" fill="#3b82f6" opacity=".85"/></svg>`) +
    cmp("dous", `<path d="M284,82 Q380,40 476,82 L464,100 Q380,66 296,100 Z" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/>`) +
    efek("dous", Array.from({ length: 9 }, (_, i) => `<circle class="drop" cx="${210 + i * 42}" cy="${118 + (i % 2) * 12}" r="3" fill="#c4b5fd" style="animation-delay:${((i * 0.31) % 1.5).toFixed(2)}s"/>`).join("")) +
    /* calandria */
    cmp("vault", `<rect x="250" y="540" width="260" height="306" rx="6" fill="url(#beton)" stroke="#64748b" stroke-width="2"/><rect x="262" y="548" width="236" height="290" fill="#1d4ed8" opacity=".5"/>`) +
    efek("vaultTurun", `<rect x="262" y="548" width="236" height="120" fill="#0b1117" opacity=".75"/>`) +
    cmp("cal", `<rect x="270" y="566" width="220" height="214" rx="12" fill="#0d3b3a" stroke="#cbd5e1" stroke-width="4"/><rect x="286" y="570" width="188" height="206" fill="#2dd4bf" opacity=".42"/><rect x="270" y="570" width="16" height="206" fill="#94a3b8" opacity=".7"/><rect x="474" y="570" width="16" height="206" fill="#94a3b8" opacity=".7"/>`) +
    efek("modTurun", `<rect x="286" y="570" width="188" height="118" fill="#0b1117" opacity=".8"/>`) +
    efek("modHabis", `<rect x="286" y="570" width="188" height="206" fill="#0b1117" opacity=".85"/>`) +
    cmp("kanal", kanal) + `<rect id="decay" x="286" y="594" width="188" height="156" fill="#f97316" style="pointer-events:none"/>` +
    /* feeder */
    lp("pr",
      pipa("M262,512 V530 H232 V604 M232,604 V672 M232,672 V740", W.dingin, 5) +
      pipa("M220,706 V640 M220,640 V545 H185 V514", W.panas, 5) +
      pipa("M540,604 V545 H575 V514 M540,740 V672 M540,672 V604", W.panas, 5) +
      pipa("M498,512 V530 H528 V638 M528,638 V706", W.dingin, 5) +
      arus +
      pipa("M185,487 V466 H112 V440", W.panas, 9) + pipa("M148,440 V452 H215 V400", W.dingin, 9) + pipa("M233,380 H262 V487", W.dingin, 9) +
      pipa("M575,487 V466 H648 V440", W.panas, 9) + pipa("M612,440 V452 H545 V400", W.dingin, 9) + pipa("M527,380 H498 V487", W.dingin, 9), "pm") +
    cmp("hdr", header(185) + header(262) + header(498) + header(575)) +
    cmp("sg", sg(130) + sg(630)) +
    lp("pr", tabung(130, "gUtubeL", true) + tabung(630, "gUtubeR", false), "pm") +
    lp("ws", `<path class="flow" style="stroke:#fdba74" d="M120,190 V164 M140,190 V164 M620,190 V164 M640,190 V164"/>`) +
    cmp("htp", pompa(215, 380, 18, "#5eead4", "rcpfan") + pompa(545, 380, 18, "#5eead4", "rcpfan") + `<g class="berhenti">${silang(215, 380, 13)}${silang(545, 380, 13)}</g>`) +
    /* piranti reaktivitas */
    cmp("rrs", `<rect x="363" y="452" width="9" height="300" rx="4" fill="#0b1117" stroke="#93c5fd" stroke-width="1.6"/><rect class="lzc" x="365" y="600" width="5" height="150" fill="#60a5fa"/><rect class="adj" x="324" y="590" width="6" height="140" fill="#a8a29e" stroke="#0b1117"/>`) +
    cmp("sds1", `<rect x="300" y="436" width="104" height="26" rx="5" fill="#475569" stroke="#cbd5e1"/>${sor}`) +
    siaga("sds2", pipa("M447,466 V584", W.darurat, 5)) +
    cmp("sds2", `<rect x="414" y="426" width="66" height="40" rx="8" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="447" y="451" text-anchor="middle" style="font-size:13px" font-weight="600">SDS-2</text>`) +
    efek("sds2", semburan(447, 600, "#c4b5fd", [[-60, 30], [-90, 70], [16, 60], [-30, 100], [-70, 120]], 7) + `<rect x="286" y="570" width="188" height="206" fill="#a78bfa" opacity=".25"/>`) +
    /* moderator */
    lp("mo", pipa("M330,782 V822 H548", W.moderator, 6) + pipa("M548,800 H430 V782", W.dingin, 6) + `<path class="flow" style="stroke-opacity:.5" d="M430,776 V590 H410 M350,590 H330 V776"/>`, "pmod") +
    cmp("mod", `<rect x="548" y="784" width="154" height="54" rx="10" fill="#0f3b38" stroke="#2dd4bf" stroke-width="2"/><text x="625" y="806" text-anchor="middle" style="font-size:14px" font-weight="600">Pendingin moderator</text><text x="625" y="825" text-anchor="middle" class="lbl" style="font-size:12px">pompa + penukar panas</text>`) +
    /* mesin pengisian bahan bakar */
    cmp("fm", `<g class="fm fmL"><rect x="84" y="652" width="78" height="40" rx="8" fill="#292524" stroke="#e7e5e4" stroke-width="2"/><rect x="162" y="662" width="20" height="20" fill="#a8a29e"/><rect x="96" y="692" width="54" height="48" fill="#1c1917" stroke="#78716c"/><text x="123" y="677" text-anchor="middle" style="font-size:13px" font-weight="600">Mesin</text></g><g class="fm fmR"><rect x="598" y="652" width="78" height="40" rx="8" fill="#292524" stroke="#e7e5e4" stroke-width="2"/><rect x="578" y="662" width="20" height="20" fill="#a8a29e"/><rect x="610" y="692" width="54" height="48" fill="#1c1917" stroke="#78716c"/><text x="637" y="677" text-anchor="middle" style="font-size:13px" font-weight="600">Mesin</text></g>`) +
    efek("isi", `<g class="dorong">${Array.from({ length: 8 }, (_, k) => `<rect x="${164 + k * 15.4}" y="667" width="13.4" height="10" rx="2" fill="#86efac"/>`).join("")}</g>` + teks(123, 640, "dorong 8 bundel baru", "middle", "fill:#86efac") + teks(637, 640, "terima 8 bekas", "middle", "fill:#fdba74")) +
    efek("brk", semburan(262, 470, "#e2e8f0", [[34, -30], [46, 4], [30, 30], [42, -14]], 8) + peringatan(380, 400, "HEADER MASUK PUTUS")) +
    efek("ptrup", semburan(390, 604, "#fca5a5", [[-20, -24], [20, -24], [28, 6], [-28, 8]], 7) + peringatan(380, 562, "kanal bahan bakar pecah")) +
    efek("sag", `<path d="M288,612 Q380,668 472,612 M288,648 Q380,706 472,648" fill="none" stroke="#fb923c" stroke-width="9"/>`) +
    efek("radmod", `<g fill="none" stroke="#fdba74" stroke-width="3">${[304, 344, 404, 444].map((x) => `<path d="M${x},620 q4,6 0,12 M${x},688 q4,6 0,12" class="pulsa"/>`).join("")}</g>`) +
    /* ECCS */
    siaga("eccs", pipa("M760,726 H708 V500 H590", W.darurat, 6)) +
    cmp("eccs", `<rect x="760" y="702" width="150" height="50" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="835" y="724" text-anchor="middle" style="font-size:14px" font-weight="600">ECCS</text><text x="835" y="742" text-anchor="middle" class="lbl" style="font-size:12px">tangki gas + pompa</text>`) +
    /* uap & umpan */
    lp("ws", pipa("M130,146 V112 H280 M480,112 H630", W.uap, 8) + pipa("M630,146 V112 H745 V200 H800", W.uap, 11) + pipa("M760,640 H735 V335 H672", W.umpan, 8) + `<path class="pipe" d="M280,112 H480" stroke="#fb923c" stroke-width="8"/><path class="flow" d="M280,112 H480"/>`) +
    efek("mssv", semburan(690, 104, "#fed7aa", [[-14, -44], [6, -50], [20, -42]], 7) + teks(730, 46, "uap dibuang", "start", "fill:#fdba74")) +
    pulauTurbin({ daya: "668 MWe neto", uap: "4,7 MPa", umpan: "187 °C", yUap: 140 }) +
    efek("cdmg", `<rect x="322" y="690" width="116" height="26" rx="6" fill="#7f1d1d" stroke="#f87171"/><text x="380" y="708" text-anchor="middle" style="font-size:13px;font-weight:700">teras runtuh</text>`) +
    efek("ctfail", peringatan(380, 150, "SEGEL PENGUNGKUNG BOCOR")) +
    efek("xenon", `<g opacity=".9">${Array.from({ length: 16 }, (_, i) => `<circle class="pulsa" cx="${298 + ((i * 47) % 168)}" cy="${590 + ((i * 31) % 164)}" r="5" fill="#c084fc"/>`).join("")}</g>` + peringatan(380, 562, "racun Xe-135")) +
    `<g class="nolink">
      ${teks(130, 130, "", "middle")}${garis("M176,240 H200")}${teks(204, 245, "Generator uap")}
      ${garis("M354,220 H334 V262 H320")}${teks(316, 267, "Pressurizer", "end")}
      ${teks(380, 90, "Tangki dousing", "middle", "font-size:13px")}
      ${garis("M236,372 H290")}${teks(294, 377, "Pompa D₂O primer")}
      ${garis("M300,449 H288 V420")}${teks(404, 416, "Batang padam SDS-1", "end", "font-size:13px")}
      ${teks(185, 535, "", "end")}${garis("M172,500 H122")}${teks(118, 497, "Header", "end")}${teks(118, 514, "pipa", "end")}
      ${garis("M262,790 H206")}${teks(200, 787, "Ruang calandria", "end")}${teks(200, 804, "(air ringan)", "end")}
      ${garis("M290,760 H206 V752")}${teks(200, 760, "Calandria", "end", "fill:#5eead4;font-weight:600")}
      ${garis("M540,590 H590")}${teks(594, 588, "380 kanal", "start", "fill:#fdba74;font-weight:600")}${teks(594, 605, "bertekanan", "start", "fill:#fdba74;font-weight:600")}
      ${teks(380, 896, "Gedung pengungkung (beton prategang)", "middle", "font-size:13px")}
      ${tag(86, 470, "310 °C", W.panas)}${tag(262, 346, "266 °C", W.dingin)}${tag(380, 822, "< 100 °C", W.moderator)}
    </g>`
  );
};
