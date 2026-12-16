/* Halaman awal: pohon klasifikasi dengan panel ringkasan, lalu tabel perbandingan yang kolomnya bisa dipilih.
   Isinya ada di data/pohon.js (pohon, tabel kasar) dan data/umum.js (tabel angka). */
const miniTurbin = (masuk) =>
  pipa(masuk, W.uap, 6) +
  pipa("M292,92 V128", W.uapBasah, 5, gelap) +
  `<path d="M252,62 L304,44 V96 L252,78 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/><path d="M252,62 L304,44 V96 L252,78 Z" fill="url(#gHP)"/><path d="M304,70 H318" stroke="#64748b" stroke-width="5"/>` +
  `<circle cx="333" cy="70" r="16" fill="#3f3a1d" stroke="#facc15" stroke-width="2"/><g transform="translate(333,70)"><path class="spin" d="M-8,0 H8 M0,-8 V8" stroke="#facc15" stroke-width="3"/></g>` +
  `<rect x="262" y="130" width="62" height="30" rx="6" fill="#134e4a" stroke="#14b8a6" stroke-width="2"/>`;
const miniSG = (x) =>
  `<rect x="${x - 20}" y="40" width="40" height="106" rx="19" fill="#162230" stroke="#94a3b8" stroke-width="3"/><path d="M${x - 17},78 H${x + 17} V126 a17,17 0 0 1 -34,0 Z" fill="#2563eb" opacity=".5"/>`;
const pompaMini = pompa(228, 166, 9, W.umpan, "");
const ket = (x, y, t) => `<text x="${x}" y="${y}" text-anchor="middle" class="lbl" style="font-size:12px">${t}</text>`;

const MINI = {
  pwr: () =>
    `<path d="M34,70 a28,24 0 0 1 56,0 V132 a28,24 0 0 1 -56,0 Z" fill="#12283f" stroke="#94a3b8" stroke-width="4"/><rect x="44" y="92" width="36" height="40" fill="url(#gCore)"/><path d="M52,30 V100 M62,30 V100 M72,30 V100" stroke="#e2e8f0" stroke-width="3"/>` +
    miniSG(168) +
    pipa("M62,84 H158 V70 Q158,60 168,60 Q178,60 178,70 V150 H62 V136", W.panas, 5) +
    `<path class="pipe" d="M178,70 V150 H62 V136" stroke="${W.dingin}" stroke-width="5"/><path class="flow" d="M178,70 V150 H62 V136"/>` +
    miniTurbin("M168,40 V22 H226 V70 H252") + pipa("M262,146 H228 V112 H190", W.umpan, 5) +
    ket(62, 178, "teras, tanpa uap") + ket(168, 178, "generator uap") + ket(293, 178, "kondensor"),
  bwr: () =>
    `<path d="M66,56 a40,30 0 0 1 80,0 V140 a40,28 0 0 1 -80,0 Z" fill="#12283f" stroke="#94a3b8" stroke-width="4"/><path d="M69,56 a37,27 0 0 1 74,0 V72 H69 Z" fill="#fb923c" opacity=".35"/><path d="M69,72 H143 V140 a37,25 0 0 1 -74,0 Z" fill="#2563eb" opacity=".5"/><rect x="82" y="94" width="48" height="42" fill="url(#gCore)"/>` +
    Array.from({ length: 14 }, (_, i) => `<circle class="bub" cx="${86 + ((i * 19) % 42)}" cy="${88 + ((i * 11) % 34)}" r="${2 + (i % 3)}" fill="#fff" style="animation-delay:${((i * 0.29) % 1.8).toFixed(2)}s"/>`).join("") +
    `<path d="M94,134 V172 M106,134 V172 M118,134 V172" stroke="#e2e8f0" stroke-width="3"/>` +
    miniTurbin("M144,52 H210 V70 H252") + pipa("M262,146 H206 V88 H146", W.umpan, 5) +
    ket(38, 112, "mendidih") + ket(38, 126, "di teras") + ket(293, 178, "kondensor") + ket(212, 34, "uap reaktor ke turbin"),
  candu: () =>
    `<rect x="26" y="66" width="104" height="84" rx="14" fill="#0d3b3a" stroke="#cbd5e1" stroke-width="3"/><rect x="32" y="70" width="92" height="76" rx="8" fill="#2dd4bf" opacity=".45"/>` +
    [82, 98, 114, 130].map((y, i) => `<rect x="14" y="${y - 5}" width="128" height="10" rx="4" fill="url(#${i % 2 ? "gKanalRL" : "gKanalLR"})" stroke="#1e293b"/><path class="flow" style="stroke-width:2" d="${i % 2 ? `M140,${y} H16` : `M16,${y} H140`}"/>`).join("") +
    miniSG(176) +
    pipa("M142,82 H150 V92 H168 V72 Q168,62 176,62 Q184,62 184,72 V156 H8 V82 H14", W.panas, 4) +
    `<path class="pipe" d="M184,72 V156 H8 V82 H14" stroke="${W.dingin}" stroke-width="4"/><path class="flow" d="M184,72 V156 H8 V82 H14"/>` +
    miniTurbin("M176,40 V22 H228 V70 H252") + pipa("M262,146 H230 V112 H198", W.umpan, 5) +
    ket(74, 56, "kanal panas, tangki dingin") + ket(176, 178, "generator uap") + ket(293, 178, "kondensor"),
  htr: () =>
    `<rect x="36" y="30" width="62" height="130" rx="26" fill="#12283f" stroke="#94a3b8" stroke-width="4"/><rect x="43" y="46" width="48" height="98" fill="#4b5563"/><g fill="#c2410c" stroke="#1c1917">${Array.from({ length: 36 }, (_, i) => `<circle cx="${55 + (i % 4) * 8 + (Math.floor(i / 4) % 2) * 3}" cy="${56 + Math.floor(i / 4) * 9}" r="4"/>`).join("")}</g>` +
    miniSG(176) + pipa("M67,140 V150 H176 V126", W.panas, 6) + pipa("M176,52 V36 H120 V40 H67 V50", W.dingin, 5) + pompa(176, 34, 10, "#5eead4", "") +
    miniTurbin("M192,70 H252") + pipa("M262,146 H230 V112 H194", W.umpan, 5) +
    ket(67, 178, "teras bola") + ket(176, 178, "generator uap") + ket(293, 178, "kondensor") + ket(126, 24, "helium"),
  fbr: () =>
    `<path d="M18,44 V124 Q18,162 62,162 Q106,162 106,124 V44" fill="#7f1d1d" stroke="#cbd5e1" stroke-width="4"/><path d="M21,108 H103 V124 Q102,159 62,159 Q22,159 21,124 Z" fill="#0c4a6e"/><rect x="12" y="36" width="100" height="9" fill="#64748b"/><rect x="36" y="112" width="38" height="18" fill="url(#gCore)"/><path class="flow" d="M46,128 V70 M56,128 V70 M66,128 V70"/><rect x="82" y="62" width="14" height="66" rx="4" fill="#1f2937" stroke="#e5e7eb" stroke-width="2"/>` +
    miniSG(186) + pipa("M92,62 V22 H180 V50", W.naPanas, 5) + pipa("M180,130 V154 H126 V30 H86 V62", W.naDingin, 5) +
    miniTurbin("M194,44 V30 H230 V70 H252") + pipa("M262,146 H230 V112 H202", W.umpan, 5) +
    ket(62, 178, "kolam natrium") + ket(186, 178, "generator uap") + ket(293, 178, "kondensor") + ket(146, 14, "natrium kedua"),
  msr: () =>
    `<rect x="18" y="30" width="60" height="88" rx="20" fill="#b45309" stroke="#cbd5e1" stroke-width="4"/>${[28, 41, 54, 65].map((x) => `<rect x="${x - 2}" y="44" width="8" height="60" fill="#57534e"/>`).join("")}<path class="flow" style="stroke-width:2" d="M38,108 V40 M51,108 V40"/>` +
    pipa("M60,32 V20 H112 V46", W.panas, 5) + pipa("M112,104 V122 H66 V116", W.dingin, 5) + `<rect x="100" y="44" width="28" height="62" rx="9" fill="#1f2937" stroke="#e5e7eb" stroke-width="2"/>` +
    `<path d="M44,118 V138" stroke="#7dd3fc" stroke-width="6"/><rect x="20" y="138" width="60" height="26" rx="9" fill="#2e2552" stroke="#a78bfa" stroke-width="2"/>` +
    miniSG(188) + pipa("M121,46 V30 H182 V50", W.naPanas, 5) + pipa("M182,132 V152 H121 V104", W.naDingin, 5) +
    miniTurbin("M196,44 V30 H230 V70 H252") + pipa("M262,146 H230 V112 H204", W.umpan, 5) +
    ket(50, 178, "tangki kuras") + ket(188, 178, "generator uap") + ket(293, 178, "kondensor") + ket(156, 18, "garam kedua"),
  scwr: () =>
    `<path d="M50,52 a42,30 0 0 1 84,0 V140 a42,26 0 0 1 -84,0 Z" fill="#12283f" stroke="#94a3b8" stroke-width="4"/><path d="M53,52 a39,27 0 0 1 78,0 V78 H53 Z" fill="#2563eb" opacity=".45"/>` +
    `<rect x="70" y="88" width="44" height="54" fill="#c2410c"/><rect x="83" y="88" width="18" height="54" fill="#a21caf"/><rect x="70" y="88" width="44" height="54" fill="url(#batang)"/>` +
    `<path class="flow" style="stroke-width:2" d="M92,140 V92 M78,92 V140 M106,92 V140"/>` +
    miniTurbin("M134,96 H212 V70 H252") + pipa("M262,146 H206 V40 H112 V48", W.umpan, 5) +
    ket(92, 178, "tidak mendidih") + ket(293, 178, "kondensor") + ket(165, 116, "uap 500 °C"),
  lfr: () =>
    `<rect x="16" y="40" width="150" height="122" rx="8" fill="#44403c" stroke="#a8a29e" stroke-width="3"/><rect x="24" y="58" width="134" height="98" fill="#38bdf8" opacity=".3"/><rect x="56" y="70" width="44" height="86" fill="#ef4444" opacity=".35"/>` +
    `<rect x="62" y="124" width="32" height="24" fill="url(#gCore)"/><path class="flow" style="stroke-width:2" d="M70,146 V82 M86,146 V82"/>` +
    `<rect x="116" y="74" width="22" height="66" rx="7" fill="#1f2937" stroke="#e5e7eb" stroke-width="2"/>` +
    miniTurbin("M127,74 V24 H230 V70 H252") + pipa("M262,146 H210 V34 H134 V74", W.umpan, 4) +
    ket(78, 178, "kolam timbal") + ket(186, 178, "tanpa loop perantara") + ket(293, 178, "kondensor"),
  fhr: () =>
    `<path d="M20,40 V140 Q20,160 60,160 Q100,160 100,140 V40 Z" fill="#12283f" stroke="#cbd5e1" stroke-width="3"/><rect x="24" y="50" width="72" height="106" fill="#38bdf8" opacity=".25"/><rect x="24" y="50" width="72" height="26" fill="#ef4444" opacity=".3"/>` +
    `<g fill="#57534e" stroke="#0b1117">${Array.from({ length: 15 }, (_, i) => `<circle cx="${42 + (i % 5) * 9}" cy="${84 + Math.floor(i / 5) * 9}" r="4"/>`).join("")}</g>` +
    pipa("M60,84 V26 H112 V50", W.panas, 4) + pipa("M112,130 V150 H104", W.dingin, 4) + `<rect x="104" y="48" width="18" height="84" rx="6" fill="#1f2937" stroke="#e5e7eb" stroke-width="2"/>` +
    miniSG(186) + pipa("M122,60 H140 V30 H180 V50", W.naPanas, 4) + pipa("M180,132 V152 H122 V120", W.naDingin, 4) +
    miniTurbin("M194,44 V30 H230 V70 H252") + pipa("M262,146 H230 V112 H202", W.umpan, 5) +
    ket(60, 178, "bola mengapung") + ket(186, 178, "garam nitrat") + ket(293, 178, "kondensor"),
  gfr: () =>
    `<path d="M24,60 Q24,30 60,30 Q96,30 96,60 V136 Q96,162 60,162 Q24,162 24,136 Z" fill="#12283f" stroke="#94a3b8" stroke-width="4"/><rect x="42" y="92" width="36" height="36" fill="url(#gCore)"/><path class="flow" style="stroke-width:2" d="M52,126 V96 M68,126 V96"/>` +
    pipa("M60,92 V22 H120 V40", W.panas, 5) + pipa("M120,124 V150 H96", W.dingin, 5) + `<rect x="110" y="40" width="20" height="86" rx="6" fill="#1f2937" stroke="#e5e7eb" stroke-width="2"/>` +
    `<path d="M150,58 L184,48 V88 L150,78 Z" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>` + pipa("M130,64 H150", W.naPanas, 4) + pipa("M184,68 H200 V110 H130", W.naDingin, 4) +
    `<rect x="196" y="40" width="26" height="70" rx="5" fill="#162230" stroke="#94a3b8" stroke-width="2"/>` +
    miniTurbin("M209,40 V30 H240 V70 H252") + pipa("M262,146 H232 V100 H222", W.umpan, 4) +
    ket(60, 178, "helium, tanpa grafit") + ket(170, 178, "turbin gas") + ket(293, 178, "kondensor"),
};

const punyaDashboard = (id) => URUTAN.includes(id);
/* Jalur tiap tipe dari cabang pendingin: { pwr: { warna, jalur: ["Air", "LWR"] } } */
const LETAK = {};
let dilihat = "pwr"; // tipe yang tampil di panel
let dibanding = [...URUTAN]; // kolom tabel, menurut urutan pohon

function simpul(n, jalur, warna) {
  const id = typeof n === "string" ? n : null;
  const t = id ? TIPE[id] : n;
  const anak = t.anak ?? [];
  if (id) LETAK[id] = { warna, jalur };
  const isiAnak = anak.map((a) => simpul(a, [...jalur, t.nama], warna)).join("");
  const jumlah = id ? `${anak.length} varian` : `${(isiAnak.match(/data-tipe=/g) ?? []).length} tipe`;
  const tombol = anak.length
    ? `<button class="lipat" aria-expanded="true" aria-label="${t.nama}: ${jumlah}" data-jumlah="${jumlah}"></button>` : "";
  const kepala = id
    ? `<span class="tipe${t.inti ? " inti" : ""}"><button class="nama" data-tipe="${id}" aria-pressed="false">${t.nama}${punyaDashboard(id) ? '<i class="ada" title="Punya dashboard"></i>' : ""}</button>` +
      `<label title="Bandingkan ${t.nama}"><input type="checkbox" data-banding="${id}" aria-label="Bandingkan ${t.nama}"></label></span>`
    : `<span class="kelompok"><b>${t.nama}</b><small>${t.ket}</small></span>`;
  return `<li${id ? ' class="t"' : ""}${jalur.length ? "" : ` style="--pipa:${warna}"`}><div class="simpul">${kepala}${tombol}</div>${anak.length ? `<ul>${isiAnak}</ul>` : ""}</li>`;
}

/* ---------- ciutkan dan buka ---------- */
function lipat(li, buka) {
  const ul = li.querySelector(":scope > ul");
  if (!ul) return;
  const b = li.querySelector(":scope > .simpul > .lipat");
  ul.hidden = !buka;
  b.setAttribute("aria-expanded", buka);
  b.textContent = buka ? "" : b.dataset.jumlah;
}
function tampilkanTingkat(tingkat) {
  for (const li of $("pohon").querySelectorAll("li")) lipat(li, tingkat === "varian" || (tingkat === "tipe" && !li.matches(".t")));
  tandaiTingkat(tingkat);
  letakkanPanel();
}
const tandaiTingkat = (t) => $("tingkat").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.t === t));

/* ---------- panel ringkasan ---------- */
const sempit = matchMedia("(max-width: 800px)");
/* Di layar sempit panel disisipkan tepat di bawah tipe yang diklik; bila cabangnya diciutkan, panel pindah ke bawah pohon */
function letakkanPanel() {
  const b = $("pohon").querySelector(`[data-tipe="${dilihat}"]`);
  if (sempit.matches && b.offsetParent) b.closest(".simpul").after($("panel"));
  else $("pohon").after($("panel"));
}
function lihat(id) {
  dilihat = id;
  const t = TIPE[id];
  const gambar = MINI[id] ? id : t.mini;
  for (const li of $("pohon").querySelectorAll("li")) li.classList.toggle("jalur", !!li.querySelector(`[data-tipe="${id}"]`));
  for (const b of $("pohon").querySelectorAll("[data-tipe]")) b.setAttribute("aria-pressed", b.dataset.tipe === id);
  $("panel").style.setProperty("--pipa", LETAK[id].warna);
  $("panel").innerHTML =
    (gambar ? `<svg viewBox="0 0 360 190" role="img" aria-label="Siklus ${t.nama}">${MINI[gambar]()}</svg>` : "") +
    `<div class="isi"><p class="letak">${LETAK[id].jalur.join(" › ")}</p><h2>${t.nama}</h2><p class="pj">${t.panjang}</p><p>${t.isi}</p>` +
    `<dl><dt>Pendingin</dt><dd>${t.pendingin}</dd><dt>Moderator</dt><dd>${t.moderator}</dd><dt>Neutron</dt><dd>${t.neutron}</dd><dt>Generasi</dt><dd>${t.gen}</dd></dl>` +
    `<a class="buka" href="#${id}">Buka dashboard</a>${punyaDashboard(id) ? "" : '<p class="hint">Dashboard tipe ini masih kosong.</p>'}` +
    `<button id="panelBanding"></button></div>`;
  $("panelBanding").onclick = () => ubahBanding(id);
  labelPanel();
  letakkanPanel();
}
const labelPanel = () => ($("panelBanding").textContent = dibanding.includes(dilihat) ? "Hapus dari perbandingan" : "Tambah ke perbandingan");

/* ---------- perbandingan ---------- */
function aturBanding(daftar) {
  dibanding = Object.keys(LETAK).filter((id) => daftar.includes(id));
  gambarBanding();
}
const ubahBanding = (id) => aturBanding(dibanding.includes(id) ? dibanding.filter((x) => x !== id) : [...dibanding, id]);

const kepalaTabel = (daftar, hapus) =>
  `<thead><tr><td></td>${daftar.map((id) =>
    `<th scope="col" style="--pipa:${LETAK[id].warna}"><div><a href="#${id}" title="Buka dashboard ${TIPE[id].nama}">${TIPE[id].nama}</a>` +
    (hapus ? `<button class="hapus" data-hapus="${id}" aria-label="Hapus ${TIPE[id].nama} dari perbandingan">×</button>` : "") + `</div></th>`).join("")}</tr></thead>`;

function gambarBanding() {
  const rinci = dibanding.filter(punyaDashboard);
  const tanpa = dibanding.filter((id) => !punyaDashboard(id));
  for (const c of $("pohon").querySelectorAll("[data-banding]")) c.checked = dibanding.includes(c.dataset.banding);
  $("keBanding").textContent = `Bandingkan ${dibanding.length} tipe`;
  $("keBanding").disabled = !dibanding.length;
  for (const o of $("tambahTipe").querySelectorAll("option[value]")) o.disabled = o.value === "" || dibanding.includes(o.value);
  $("tambahTipe").value = "";
  for (const [i, b] of [...$("setBanding").querySelectorAll("button")].entries())
    b.classList.toggle("on", SET_BANDING[i][1].length === dibanding.length && SET_BANDING[i][1].every((id) => dibanding.includes(id)));
  labelPanel();

  $("bandingKosong").hidden = dibanding.length > 0;
  $("bandingIsi").hidden = !dibanding.length;
  $("tabelKasar").style.minWidth = `${150 + dibanding.length * 175}px`;
  $("tabelKasar").innerHTML = kepalaTabel(dibanding, true) +
    `<tbody>${BARIS_KASAR.map(([k, judul]) => `<tr><th scope="row">${judul}</th>${dibanding.map((id) => `<td>${TIPE[id][k]}</td>`).join("")}</tr>`).join("")}</tbody>`;

  $("tabelRinci").hidden = !rinci.length;
  $("tabelRinci").style.minWidth = `${150 + rinci.length * 175}px`;
  $("tabelRinci").innerHTML = kepalaTabel(rinci, false) +
    `<tbody>${BANDING.map((b) => b.length === 1
      ? `<tr class="grup"><th colspan="${rinci.length + 1}"><span>${b[0]}</span></th></tr>`
      : `<tr><th scope="row">${b[0]}</th>${rinci.map((id) => `<td>${b[URUTAN.indexOf(id) + 1]}</td>`).join("")}</tr>`).join("")}</tbody>`;
  $("rinciTanpa").hidden = !tanpa.length;
  $("rinciTanpa").textContent = `Belum ada angka untuk ${tanpa.map((id) => TIPE[id].nama).join("; ")}.`;
}

function gambarBeranda() {
  $("pohon").innerHTML = `<ul>${POHON.map((c) => simpul(c, [], c.warna)).join("")}</ul>`;
  $("tambahTipe").innerHTML = `<option value="">Tambah tipe ke tabel</option>` + POHON.map((c) =>
    `<optgroup label="${c.nama}">${Object.keys(LETAK).filter((id) => LETAK[id].jalur[0] === c.nama).map((id) =>
      `<option value="${id}">${TIPE[id].nama}</option>`).join("")}</optgroup>`).join("");
  $("setBanding").innerHTML = SET_BANDING.map((s) => `<button>${s[0]}</button>`).join("");
  $("kakiBeranda").textContent = KAKI_BERANDA;

  $("pohon").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b?.matches(".nama")) lihat(b.dataset.tipe);
    else if (b?.matches(".lipat")) {
      lipat(b.closest("li"), b.getAttribute("aria-expanded") !== "true");
      tandaiTingkat("");
      letakkanPanel();
    }
  });
  $("pohon").addEventListener("change", (e) => e.target.dataset.banding && ubahBanding(e.target.dataset.banding));
  $("tingkat").addEventListener("click", (e) => e.target.dataset.t && tampilkanTingkat(e.target.dataset.t));
  $("keBanding").addEventListener("click", () => $("banding").scrollIntoView());
  $("tambahTipe").addEventListener("change", (e) => ubahBanding(e.target.value));
  $("setBanding").addEventListener("click", (e) => {
    const i = [...$("setBanding").children].indexOf(e.target);
    if (i >= 0) aturBanding(SET_BANDING[i][1]);
  });
  $("tabelKasar").addEventListener("click", (e) => e.target.dataset.hapus && ubahBanding(e.target.dataset.hapus));
  sempit.addEventListener("change", letakkanPanel);

  lihat(dilihat);
  gambarBanding();
  tampilkanTingkat("tipe");
}

/* Halaman kosong untuk tipe yang dashboardnya belum dibuat */
function bukaKosong(id) {
  const t = TIPE[id];
  document.title = `${t.nama}: dashboard belum dibuat`;
  $("kosongLetak").textContent = LETAK[id].jalur.join(" › ");
  $("kosongJudul").textContent = t.nama;
  $("kosongPanjang").textContent = t.panjang;
  $("kosong").style.setProperty("--pipa", LETAK[id].warna);
}
