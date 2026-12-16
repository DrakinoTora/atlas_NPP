/* Skema HPLWR: bejana tekan dengan teras tiga lintasan, pengungkung supresi tekanan */
W.evap = "#e879f9";
W.sh1 = "#f87171";
SKEMA.scwr = () => {
  const batang = [242, 260, 278].map((x) => `<rect class="rod" x="${x - 3}" y="236" width="6" height="56" rx="2" fill="#e2e8f0"/><rect x="${x - 6}" y="122" width="12" height="44" rx="3" fill="#64748b"/>`).join("");
  return (
    cmp("ctmt", `<path d="M30,872 V110 H730 V872 Z" fill="#0e161e" stroke="#4b5b6b" stroke-width="10"/>`) +
    cmp("pool", `<rect x="50" y="700" width="480" height="152" rx="8" fill="#101c28" stroke="#4b5b6b" stroke-width="6"/><rect x="54" y="752" width="472" height="96" fill="#2563eb" opacity=".5"/><path d="M54,752 q20,-7 40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t40,0 t32,0" fill="none" stroke="#60a5fa" stroke-width="3"/>`) +
    /* bejana */
    cmp("rpv", `<path d="M170,236 A90,72 0 0 1 350,236 V600 A90,62 0 0 1 170,600 Z" fill="#12283f" stroke="#94a3b8" stroke-width="10"/>`) +
    cmp("dome", `<path d="M176,236 A84,66 0 0 1 344,236 V332 H176 Z" fill="#2563eb" opacity=".42"/>`) +
    cmp("mix", `<rect x="228" y="336" width="64" height="34" rx="4" fill="#3b1a3f" stroke="#e879f9" stroke-width="2"/><rect x="204" y="566" width="112" height="24" rx="4" fill="#3b1d1d" stroke="#f87171" stroke-width="2"/>`) +
    cmp("core",
      `<rect x="196" y="376" width="128" height="186" fill="url(#gCore)" filter="url(#glow)" opacity=".45"/>` +
      `<rect x="232" y="376" width="56" height="186" fill="#a21caf" opacity=".75"/>` +
      `<rect x="212" y="376" width="20" height="186" fill="#b91c1c" opacity=".8"/><rect x="288" y="376" width="20" height="186" fill="#b91c1c" opacity=".8"/>` +
      `<rect x="196" y="376" width="16" height="186" fill="#c2410c" opacity=".85"/><rect x="308" y="376" width="16" height="186" fill="#c2410c" opacity=".85"/>` +
      `<rect x="196" y="376" width="128" height="186" fill="url(#batang)"/><rect id="decay" x="196" y="376" width="128" height="186" fill="#f97316"/>`) +
    cmp("crd", batang) +
    /* aliran di dalam bejana: turun di celah dekat dinding, naik di evaporator, turun di SH1, naik di SH2 */
    lp("pr",
      `<path class="flow" d="M336,262 V594 M184,262 V594"/>` +
      `<path class="flow" style="stroke:#fae8ff" d="M250,594 V342 M270,594 V342"/>` +
      `<path class="flow" style="stroke:#fecaca" d="M240,352 H222 V578 M280,352 H298 V578"/>` +
      `<path class="flow" style="stroke:#fed7aa" d="M222,578 H204 V370 M298,578 H316 V370"/>`, "pm") +
    /* uap dan air umpan */
    lp("ws", pipa("M316,360 H420 V200 H800", W.uap, 11) + pipa("M760,640 H700 V256 H316", W.umpan, 8), "pm") +
    `<g class="nolink">${katup(500, 200, "msiv")}${katup(560, 200, "msiv")}</g>` + cmp("msiv", `<rect x="484" y="184" width="92" height="32" fill="transparent"/>`) +
    /* sistem keselamatan */
    siaga("ads", pipa("M420,268 V780", W.uapBasah, 6)) +
    cmp("srv", `<circle cx="420" cy="276" r="11" fill="#2e2552" stroke="#a78bfa" stroke-width="3"/>`) +
    efek("ads", semburan(420, 790, "#e2e8f0", [[-34, -16], [34, -16], [-18, -32], [18, -32]], 7)) +
    siaga("lpci", pipa("M520,812 H610 V640", W.darurat, 5) + pipa("M610,560 V470 H350", W.darurat, 6)) +
    cmp("lpci", `<rect x="560" y="560" width="132" height="80" rx="10" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/><text x="626" y="592" text-anchor="middle" font-weight="600">LPCI</text><text x="626" y="612" text-anchor="middle" class="lbl" style="font-size:12px">injeksi tekanan</text><text x="626" y="628" text-anchor="middle" class="lbl" style="font-size:12px">rendah</text>`) +
    efek("lpci", [222, 260, 298].map((x, i) => `<circle class="drop" cx="${x}" cy="380" r="2.6" fill="#c4b5fd" style="animation-delay:${i * 0.3}s"/>`).join("")) +
    efek("kubah", pipa("M260,250 V560", "#93c5fd", 5) + teks(170, 128, "air kubah terdorong", "start", "font-size:13px;fill:#93c5fd") + teks(170, 145, "melewati teras", "start", "font-size:13px;fill:#93c5fd")) +
    efek("brk", semburan(380, 360, "#fed7aa", [[-10, -40], [20, -46], [40, -20], [10, -54], [44, 4]], 9) + peringatan(480, 330, "PIPA UAP PUTUS")) +
    efek("vent", [120, 480].map((x) => semburan(x, 790, "#e2e8f0", [[-18, 24], [18, 24]], 6)).join("")) +
    efek("klongsong", peringatan(260, 662, "KELONGSONG MEMANAS")) +
    pulauTurbin({ daya: "1.000 MWe", uap: "25 MPa", umpan: "280 °C", tengah: ["Pemanas", "ulang"], yUap: 178 }) +
    `<g class="nolink">
      ${garis("M232,140 H110")}${teks(104, 136, "Penggerak", "end")}${teks(104, 153, "batang", "end")}
      ${garis("M190,290 H110")}${teks(104, 286, "Kubah", "end")}${teks(104, 303, "air umpan", "end")}
      ${garis("M228,352 H110")}${teks(104, 348, "Pencampur", "end")}${teks(104, 365, "atas", "end")}
      ${garis("M200,470 H110")}${teks(104, 446, "Teras", "end", "fill:#fdba74;font-weight:600")}${teks(104, 464, "3 lintasan", "end", "fill:#fdba74;font-weight:600")}
      ${garis("M204,580 H110")}${teks(104, 576, "Pencampur", "end")}${teks(104, 593, "bawah", "end")}
      ${teks(260, 650, "naik di tengah, turun, naik di tepi", "middle", "font-size:13px")}
      ${teks(530, 240, "MSIV", "middle", "font-size:13px")}${teks(438, 300, "ADS", "start", "font-size:13px")}
      ${teks(290, 828, "Kolam supresi", "middle")}${teks(40, 100, "Pengungkung")}
      ${tag(384, 386, "500 °C", W.uap)}${tag(520, 256, "280 °C", W.umpan)}${tag(260, 222, "25 MPa", "#e2e8f0")}
    </g>`
  );
};
