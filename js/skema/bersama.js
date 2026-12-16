/* Potongan SVG yang dipakai semua skema: pipa, pompa, katup, dan pulau turbin.
   Urutan titik pada path = arah aliran. */
const SKEMA = {};

const W = {
  dingin: "#38bdf8", panas: "#ef4444", uap: "#fb923c", uapBasah: "#cbd5e1",
  kondensat: "#2563eb", umpan: "#60a5fa", laut: "#14b8a6", lautHangat: "#99f6e4",
  darurat: "#a78bfa", moderator: "#2dd4bf", listrik: "#facc15",
};

const pipa = (d, warna, tebal = 8, gaya = "") =>
  `<path class="pipe" stroke="${warna}" stroke-width="${tebal}" d="${d}"/><path class="flow" style="${gaya}" d="${d}"/>`;
const gelap = "stroke:#0b1117;stroke-opacity:.5";
const lp = (loop, isi, kelas = "") => `<g class="lp l-${loop} ${kelas}">${isi}</g>`;
const cmp = (id, isi, kelas = "") => `<g class="cmp ${kelas}" data-id="${id}">${isi}</g>`;
/* sb = sistem siaga: pipa redup, baru mengalir bila skenario menyalakan `nyala` */
const siaga = (nyala, isi) => `<g class="lp l-ec sb" data-x="${nyala}">${isi}</g>`;
/* sx = lapisan efek yang hanya tampak bila skenario menyebut namanya */
const efek = (nama, isi) => `<g class="sx" data-x="${nama}">${isi}</g>`;

const teks = (x, y, t, anchor = "start", gaya = "") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" class="lbl" style="${gaya}">${t}</text>`;
const garis = (d) => `<path d="${d}" stroke="#64748b" fill="none"/>`;
/* label nilai operasi normal; disembunyikan CSS saat reaktor trip karena angkanya tidak berlaku lagi */
const tag = (x, y, t, warna) => {
  const w = t.length * 7.2 + 18;
  return `<g class="suhu"><rect x="${x - w / 2}" y="${y - 11}" width="${w}" height="22" rx="11" fill="${warna}"/><text x="${x}" y="${y + 5}" text-anchor="middle" class="tag">${t}</text></g>`;
};
const kipas = '<path d="M0,-9 L3,0 L0,9 L-3,0 Z M-9,0 L0,3 L9,0 L0,-3 Z" fill="#dbeafe"/>';
const pompa = (x, y, r, warna, kelas = "mach") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#12283f" stroke="${warna}" stroke-width="3"/><g transform="translate(${x},${y}) scale(${r / 15})"><g class="spin ${kelas}">${kipas}</g></g>`;
const katup = (x, y, tutup = "") => {
  const b = `M${x - 11},${y - 8} L${x + 11},${y + 8} V${y - 8} L${x - 11},${y + 8} Z`;
  return `<path d="${b}" fill="#64748b" stroke="#0b1117"/>` + (tutup ? efek(tutup, `<path d="${b}" fill="#ef4444" stroke="#0b1117"/>`) : "");
};
/* semburan: titik asal + daftar vektor arah */
const semburan = (x, y, warna, arah, r = 8) =>
  arah.map(([dx, dy], i) => `<circle class="jet" cx="${x}" cy="${y}" r="${r}" fill="${warna}" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${(i * 0.28).toFixed(2)}s"/>`).join("");
const silang = (x, y, r = 16) =>
  `<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="#ef4444" stroke-width="5"/>`;
const peringatan = (x, y, t, anchor = "middle") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" class="warn">${t}</text>`;

/* Pulau turbin (x ≥ 760). Uap masuk di (800,200), air umpan keluar di (760,640).
   o.tengah = dua baris teks alat di antara turbin HP dan LP; null = uap langsung dari HP ke LP. */
function pulauTurbin(o) {
  const tengah = o.tengah === undefined ? ["Pemisah air", "+ reheater"] : o.tengah;
  const tabungDingin = [430, 441, 452].map((y) => pipa(`M1110,${y} H930`, W.laut, 4)).join("");
  const tabungHangat = [372, 383, 394].map((y) => pipa(`M930,${y} H1110`, W.lautHangat, 4, gelap)).join("");
  const tetes = [945, 970, 995, 1020, 1045, 1070, 1095]
    .map((x, i) => `<circle class="drop mach" cx="${x}" cy="350" r="2.6" fill="#bfdbfe" style="animation-delay:${((i * 0.37) % 1.4).toFixed(2)}s"/>`).join("");
  const rotor = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<rect x="1146" y="${182 + i * 10}" width="62" height="4" fill="#a8a29e"/>`).join("");
  return (
    lp("ws",
      (tengah
        ? pipa("M866,168 V122 H880", W.uapBasah, 8) + pipa("M985,122 H1020 V190", W.uap, 9) + (o.pemanasUap === false ? "" : pipa("M770,200 V104 H880", W.uap, 4))
        : pipa("M866,168 V122 H1020 V190", W.uap, 8)) +
      pipa("M950,258 V330", W.uapBasah, 10, "stroke:#334155") +
      pipa("M1090,258 V330", W.uapBasah, 10, "stroke:#334155") +
      `<g class="eks">${pipa("M838,246 V590 H800 V612", "#fdba74", 4)}${pipa("M942,252 H884 V590 H945 V612", "#fdba74", 4)}</g>` +
      pipa("M1020,478 V525 M1020,557 V640 H1000", W.kondensat, 7) +
      pipa("M890,640 H876 M844,640 H836", W.umpan, 7)
    ) +
    (tengah ? cmp("msr", `<rect x="880" y="88" width="105" height="48" rx="22" fill="#3b2412" stroke="#fdba74" stroke-width="2"/><text x="932" y="109" text-anchor="middle" style="font-size:13px" font-weight="600">${tengah[0]}</text><text x="932" y="126" text-anchor="middle" style="font-size:13px">${tengah[1]}</text>`) : "") +
    cmp("turb",
      `<path d="M800,184 L872,164 V256 L800,236 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/><path d="M800,184 L872,164 V256 L800,236 Z" fill="url(#gHP)"/>` +
      `<path d="M936,158 L1020,188 L1104,158 V262 L1020,232 L936,262 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/><path d="M936,158 L1020,188 L1104,158 V262 L1020,232 L936,262 Z" fill="url(#gLP)"/>` +
      [[814, 38], [829, 46], [844, 56], [858, 66], [952, 80], [972, 66], [992, 52], [1042, 52], [1062, 66], [1082, 80]]
        .map(([x, h], i) => `<rect x="${x}" y="${210 - h / 2}" width="6" height="${h}" rx="2" fill="${i % 2 ? "#e5e7eb" : "#94a3b8"}"/>`).join("") +
      `<path d="M790,210 H1134" stroke="#64748b" stroke-width="7"/>`, "off") +
    cmp("gen",
      `<rect x="1130" y="165" width="94" height="90" rx="12" fill="#3f3a1d" stroke="#facc15" stroke-width="2"/><rect x="1138" y="172" width="78" height="13" fill="url(#coilp)"/><rect x="1138" y="235" width="78" height="13" fill="url(#coilp)"/><rect x="1146" y="192" width="62" height="36" rx="4" fill="#57534e"/><svg x="1146" y="192" width="62" height="36" viewBox="1146 192 62 36"><g class="rot mach">${rotor}</g></svg>`, "off") +
    lp("el", pipa("M1224,210 H1256", W.listrik, 6, "stroke:#0b1117")) +
    cmp("grid", `<rect x="1256" y="170" width="134" height="80" rx="10" fill="#1f2937" stroke="#facc15" stroke-width="2"/><text x="1323" y="204" text-anchor="middle" font-weight="600">Jaringan listrik</text><text x="1323" y="228" text-anchor="middle" class="lbl">${o.daya}</text>`, "off") +
    cmp("cond", `<rect x="930" y="330" width="180" height="148" rx="10" fill="#1b2a3a" stroke="#60a5fa" stroke-width="2"/><rect x="902" y="360" width="28" height="104" rx="6" fill="#134e4a" stroke="#14b8a6" stroke-width="2"/><rect x="1110" y="360" width="28" height="104" rx="6" fill="#134e4a" stroke="#14b8a6" stroke-width="2"/><path d="M1110,412 H1138" stroke="#14b8a6" stroke-width="2"/><rect x="932" y="460" width="176" height="17" fill="#2563eb"/>`) +
    lp("cw", tabungHangat + tabungDingin + pipa("M1230,441 H1138", W.laut, 8) + pipa("M1138,383 H1230", W.lautHangat, 8, gelap) + pompa(1184, 441, 13, W.laut)) +
    lp("ws", tetes) +
    cmp("sea", `<rect x="1230" y="340" width="160" height="140" rx="12" fill="#0f3b38" stroke="#14b8a6" stroke-width="2"/><path d="M1240,425 q12,-8 24,0 t24,0 t24,0 t24,0 t24,0 t24,0 M1240,452 q12,-8 24,0 t24,0 t24,0 t24,0 t24,0 t24,0" stroke="#14b8a6" stroke-width="2" fill="none" opacity=".7"/><text x="1310" y="372" text-anchor="middle" font-weight="600">Laut / menara</text><text x="1310" y="392" text-anchor="middle" font-weight="600">pendingin</text>`) +
    cmp("fw",
      `<rect x="890" y="612" width="110" height="56" rx="12" fill="#3b2412" stroke="#fdba74" stroke-width="2"/><text x="945" y="636" text-anchor="middle" style="font-size:13px" font-weight="600">Pemanas</text><text x="945" y="653" text-anchor="middle" style="font-size:13px">tekanan rendah</text>` +
      `<rect x="760" y="612" width="76" height="56" rx="12" fill="#3b2412" stroke="#fdba74" stroke-width="2"/><text x="798" y="636" text-anchor="middle" style="font-size:13px" font-weight="600">Pemanas</text><text x="798" y="653" text-anchor="middle" style="font-size:13px">tek. tinggi</text>` +
      pompa(1020, 541, 16, W.kondensat) + pompa(860, 640, 16, W.umpan)) +
    efek("byp", pipa("M782,200 V346 H930", W.uap, 6) + teks(790, 338, "bypass turbin", "start", "font-size:13px;fill:#fdba74")) +
    `<g class="nolink">${teks(1020, 290, "Turbin HP → LP", "middle")}${teks(1177, 284, "Generator", "middle")}${teks(1020, 350, "Kondensor", "middle", "font-size:13px")}${teks(1046, 546, "Pompa kondensat")}${teks(860, 690, "Pompa air umpan", "middle")}${teks(1184, 474, "Pompa CW", "middle", "font-size:13px")}${garis("M1020,276 V264")}</g>` +
    `<g class="nolink">${tag(700, o.yUap || 66, o.uap, W.uap)}${tag(798, 596 - 190, o.umpan, W.umpan)}</g>`
  );
}
