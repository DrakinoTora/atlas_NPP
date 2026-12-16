/* Skema KP-FHR: bejana Flibe tanpa tekanan, teras bola TRISO yang mengapung, loop garam nitrat perantara */
SKEMA.fhr = () => {
  const bola = [];
  for (let b = 0; b < 17; b++) for (let k = 0; k < 8; k++) {
    const x = 148 + k * 15 + (b % 2) * 7, y = 461 + b * 13.2;
    if (x < 255) bola.push(`<circle cx="${x}" cy="${y.toFixed(1)}" r="6.6"/>`);
  }
  const batang = [129, 271].map((x) => `<rect x="${x - 9}" y="276" width="18" height="26" rx="3" fill="#64748b"/><path d="M${x},322 V440" stroke="#475569" stroke-width="3"/><rect class="rod" x="${x - 4}" y="440" width="8" height="30" rx="2" fill="#e2e8f0"/>`).join("");
  return (
    cmp("ctmt", `<path d="M30,872 V150 H420 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="9"/>`) +
    `<path d="M436,872 V250 H722 V872 Z" fill="none" stroke="#33475a" stroke-width="3" stroke-dasharray="9 7"/>` +
    /* pendingin pasif di sisi luar bejana */
    siaga("dhr", pipa("M66,790 V340", W.darurat, 4)) +
    cmp("dhr", `<rect x="58" y="340" width="16" height="450" rx="4" fill="#a78bfa" opacity=".25"/><rect x="96" y="840" width="208" height="10" rx="4" fill="#a78bfa" opacity=".25"/>`) +
    efek("dhr", `<path d="M82,420 h-20 M82,520 h-20 M82,620 h-20 M82,720 h-20 M150,832 v14 M200,834 v14 M250,832 v14" stroke="#fb923c" stroke-width="4" class="pulsa"/>` + semburan(66, 326, "#fdba74", [[-10, -40], [0, -50], [10, -40]], 6)) +
    /* bejana, garam, reflektor */
    cmp("vessel", `<path d="M80,320 V760 Q80,826 200,826 Q320,826 320,760 V320 Z" fill="#12283f" stroke="#cbd5e1" stroke-width="5"/>`) +
    cmp("pool", `<rect x="84" y="350" width="232" height="440" fill="#38bdf8" opacity=".2"/><path d="M84,790 H316 V760 Q314,820 200,822 Q86,820 84,760 Z" fill="#38bdf8" opacity=".2"/><rect x="84" y="350" width="232" height="90" fill="#ef4444" opacity=".3"/><path d="M84,350 H316" stroke="#fca5a5" stroke-width="3"/>`) +
    cmp("refl", `<rect x="118" y="440" width="164" height="280" fill="#3f4650" stroke="#64748b" stroke-width="2"/><rect x="140" y="452" width="120" height="256" fill="#0b1117"/>`) +
    cmp("core", `<rect x="140" y="452" width="120" height="256" fill="url(#gCore)" filter="url(#glow)" opacity=".35"/><g fill="#57534e" stroke="#0b1117" stroke-width="1">${bola.join("")}</g><rect id="decay" x="140" y="452" width="120" height="256" fill="#f97316"/>`) +
    cmp("lid", `<rect x="70" y="302" width="260" height="20" rx="4" fill="#374151" stroke="#94a3b8" stroke-width="2"/>`) +
    cmp("crd", batang) +
    /* primer */
    lp("pr",
      `<path class="flow" d="M170,706 V460 M220,706 V460 M246,706 V460"/>` +
      pipa("M200,452 V250 H365 V420", W.panas, 8) +
      pipa("M365,622 V680 H334 V284 H300 V790 H200 V712", W.dingin, 7), "pm") +
    cmp("ihx", `<rect x="342" y="420" width="46" height="202" rx="10" fill="#1f2937" stroke="#e5e7eb" stroke-width="3"/><path d="M352,434 V608 M360,434 V608 M370,434 V608 M378,434 V608" stroke="#f472b6" stroke-width="2" opacity=".7"/>`) +
    cmp("pump", pompa(365, 656, 14, "#7dd3fc", "rcpfan") + `<g class="berhenti">${silang(365, 656, 11)}</g>`) +
    /* bola: diambil dari atas ke pemeriksaan */
    pipa("M160,452 V198 H140", W.moderator, 4) +
    cmp("fhs", `<rect x="40" y="170" width="100" height="56" rx="10" fill="#0f3b38" stroke="#2dd4bf" stroke-width="2"/><text x="90" y="193" text-anchor="middle" style="font-size:14px" font-weight="600">Periksa bola</text><text x="90" y="212" text-anchor="middle" class="lbl" style="font-size:12px">lalu ke bawah</text>`) +
    /* loop garam nitrat */
    lp("mo", pipa("M388,440 H570 V346", W.naPanas, 7) + pipa("M570,622 V700 H496 V600 H388", W.naDingin, 7), "pmod") +
    cmp("np", pompa(496, 652, 14, W.naDingin, "") ) +
    cmp("sg", `<rect x="548" y="340" width="44" height="284" rx="16" fill="#162230" stroke="#94a3b8" stroke-width="4"/><path d="M560,356 V608 M570,356 V608 M580,356 V608" stroke="${W.umpan}" stroke-width="2" opacity=".7"/>`) +
    lp("ws", pipa("M760,640 H612 V600 H592", W.umpan, 6) + pipa("M592,360 H612 V200 H800", W.uap, 10)) +
    /* efek */
    efek("bocorSG", semburan(570, 480, "#7dd3fc", [[-22, -24], [22, -20], [-24, 12], [24, 14]], 7) + peringatan(580, 760, "air masuk ke garam nitrat")) +
    efek("tutupSG", silang(740, 640, 12) + silang(720, 200, 12)) +
    efek("beku", peringatan(580, 300, "jaga garam tetap cair")) +
    efek("bocorP", semburan(365, 690, "#e2e8f0", [[0, 50], [6, 60], [-6, 44]], 5) + peringatan(240, 862, "Flibe menetes keluar")) +
    efek("padat", `<path d="M334,774 h64 v10 h-64 Z" fill="#e5e7eb"/>` + teks(366, 804, "garam membeku", "middle", "font-size:13px;fill:#7dd3fc;font-weight:600")) +
    pulauTurbin({ daya: "75 MWe", uap: "±19 MPa", umpan: "air umpan", tengah: ["Pemanas", "ulang"], yUap: 178 }) +
    `<g class="nolink">
      ${teks(40, 140, "Gedung reaktor")}
      ${teks(250, 426, "Teras", "middle", "fill:#fdba74;font-weight:600;font-size:14px")}
      ${teks(394, 534, "IHX", "start", "font-size:13px")}${teks(386, 690, "Pompa", "start", "font-size:13px")}
      ${teks(478, 428, "garam nitrat", "middle", "font-size:13px;fill:#f9a8d4")}${teks(512, 656, "Pompa", "start", "font-size:13px")}
      ${teks(602, 520, "Generator uap")}
      ${teks(714, 862, "loop perantara dan generator uap", "end", "font-size:13px")}
      ${tag(290, 250, "650 °C", W.panas)}${tag(300, 560, "550 °C", W.dingin)}
    </g>`
  );
};
