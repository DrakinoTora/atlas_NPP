/* Bagian "Cara kerja sistem": satu gambar rinci per sistem dengan beberapa keadaan.
   Teks dan angka ada di RINCI (data/rinci/), gambar SVG di GAMBAR (js/rinci/<reaktor>.js).

   Keadaan = { n: tombol, j: judul, t: teks, x: "efek ...", g: {nama: transform}, tx: {nama: teks}, s: [[label, nilai]], b: [baris tabel yang disorot], v: nilai penggeser }
   - x  menyalakan [data-x]; "a b" = salah satu, "!a" = menyala bila a tidak disebut
   - g  menggeser atau menskalakan [data-g]
   - tx mengganti isi [data-t] */
const RINCI = {}, GAMBAR = {}, GESER = {};
const PUTAR_MS = 4500;
let rTimer = null;

/* g0 = transform bila keadaan tidak menyebut bagian ini */
const gerak = (nama, isi, kelas = "", g0 = "") => `<g class="gg ${kelas}" data-g="${nama}" data-g0="${g0}">${isi}</g>`;
const ubah = (nama, x, y, t, anchor = "middle", gaya = "") =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" data-t="${nama}" data-awal="${t}" class="lbl" style="${gaya}">${t}</text>`;
const kotak = (x, y, w, h, isi, tepi, rx = 10) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${isi}" stroke="${tepi}" stroke-width="2"/>`;
const gelembung = (titik, r = 4, warna = "#e0f2fe") =>
  titik.map(([x, y], i) => `<circle class="bub" cx="${x}" cy="${y}" r="${r}" fill="${warna}" style="animation-delay:${(i * 0.31) % 1.8}s"/>`).join("");
const panah = (x1, y1, x2, y2, warna = "#e6edf3", w = 3) => {
  const a = Math.atan2(y2 - y1, x2 - x1), p = (s) => `${(x2 - 11 * Math.cos(a + s)).toFixed(1)},${(y2 - 11 * Math.sin(a + s)).toFixed(1)}`;
  return `<path d="M${x1},${y1} L${x2},${y2} M${p(0.5)} L${x2},${y2} L${p(-0.5)}" stroke="${warna}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
};

function hentikanPutar() {
  clearInterval(rTimer);
  rTimer = null;
  const b = $("rPutar");
  if (b) { b.textContent = "▶ Putar urutan"; b.classList.remove("on"); }
}

function pasangRinci(id, awal) {
  const daftar = RINCI[id], akar = $("rinci");
  akar.innerHTML =
    `<div class="box"><h2>Cara kerja sistem, satu per satu</h2>
     <p class="hint besar">Pilih sistemnya, lalu pilih keadaannya. Pipa redup berarti tidak mengalir.</p>
     <div class="rtabs">${daftar.map((s) => `<button data-s="${s.id}">${s.nama}</button>`).join("")}</div>
     <div id="rIsi"></div></div>`;
  akar.querySelector(".rtabs").onclick = (e) => {
    const b = e.target.closest("[data-s]");
    if (!b) return;
    tampilSistem(id, b.dataset.s);
    history.replaceState(null, "", `#${id}/${b.dataset.s}`);
  };
  tampilSistem(id, daftar.some((s) => s.id === awal) ? awal : daftar[0].id);
}

function tampilSistem(reaktor, sid) {
  hentikanPutar();
  const s = RINCI[reaktor].find((a) => a.id === sid), g = GESER[`${reaktor}/${sid}`];
  $("rinci").querySelectorAll(".rtabs button").forEach((b) => b.classList.toggle("on", b.dataset.s === sid));
  $("rIsi").innerHTML =
    `<div><h3 class="rj">${s.judul}</h3><p class="rp">${s.ringkas}</p>
     <div class="rk"><div class="fig"><svg viewBox="0 0 820 540" role="img" aria-label="Gambar cara kerja: ${s.judul}">${GAMBAR[reaktor][sid]()}</svg></div>
      <div class="rsisi">
       <div class="seg" id="rMode">${s.keadaan.map((k, i) => `<button data-k="${i}">${s.urut ? `${i + 1}. ` : ""}${k.n}</button>`).join("")}</div>
       ${s.urut ? '<div class="row"><button id="rPutar">▶ Putar urutan</button></div>' : ""}
       ${g ? `<label class="geser">${g.label} <output id="rOut"></output><input type="range" id="rGeser" min="${g.min}" max="${g.max}" step="${g.step}"></label>` : ""}
       <div class="rket" aria-live="polite"><h4 id="rJudul"></h4><p id="rTeks"></p><div class="baca" id="rStatus"></div></div>
      </div></div>
     <div class="rbawah">
      <div><h4>Bagian-bagiannya</h4><ul class="layers">${s.bagian.map((b) => `<li data-l="${b[0]}" tabindex="0">${b[1]}</li>`).join("")}</ul><div class="tinfo" aria-live="polite"></div></div>
      <div><h4>${s.tabel[0]}</h4><div class="tabel-wrap"><table class="rtabel">${s.tabel[1].map((r, i) => `<tr data-r="${i}">${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div></div>
     </div>
     <div class="rpenting"><h4>Mengapa begitu?</h4>${s.mengapa.map((p) => `<p>${p}</p>`).join("")}</div>
     <p class="hint">${s.sumber}</p></div>`;

  const svg = $("rIsi").querySelector("svg"), geser = $("rGeser");
  const terapkanK = (k) => {
    const nyala = new Set((k.x || "").split(" ").filter(Boolean));
    svg.querySelectorAll("[data-x]").forEach((el) => el.classList.toggle("on", el.dataset.x.split(" ").some((n) => (n[0] === "!" ? !nyala.has(n.slice(1)) : nyala.has(n)))));
    svg.querySelectorAll("[data-g]").forEach((el) => (el.style.transform = k.g?.[el.dataset.g] || el.dataset.g0));
    svg.querySelectorAll("[data-t]").forEach((el) => (el.textContent = k.tx?.[el.dataset.t] ?? el.dataset.awal));
    $("rJudul").textContent = k.j;
    $("rTeks").innerHTML = k.t;
    $("rStatus").innerHTML = (k.s || []).map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join("");
    $("rIsi").querySelectorAll(".rtabel tr").forEach((tr) => tr.classList.toggle("on", !!k.b?.includes(+tr.dataset.r)));
    if (geser) {
      if (k.v != null) geser.value = k.v;
      $("rOut").textContent = k.v == null ? "" : g.tulis(+k.v);
    }
  };
  let ke = 0;
  const pilih = (i) => {
    ke = i;
    terapkanK(s.keadaan[i]);
    $("rMode").querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.k === i));
  };
  $("rMode").onclick = (e) => {
    const b = e.target.closest("[data-k]");
    if (b) { hentikanPutar(); pilih(+b.dataset.k); }
  };
  if (s.urut) $("rPutar").onclick = () => {
    if (rTimer) return hentikanPutar();
    $("rPutar").textContent = "■ Berhenti";
    $("rPutar").classList.add("on");
    const maju = () => pilih((ke + 1) % s.keadaan.length);
    maju();
    rTimer = setInterval(maju, PUTAR_MS);
  };
  if (geser) geser.oninput = () => {
    hentikanPutar();
    $("rMode").querySelectorAll("button").forEach((b) => b.classList.remove("on"));
    terapkanK({ ...g.hitung(+geser.value), v: geser.value });
  };
  /* .tinfo dan .layers memakai pemilih yang sama dengan gambar bahan bakar */
  const isi = Object.fromEntries(s.bagian.map((b) => [b[0], [b[1], b[2]]]));
  pasangLapisan($("rIsi").firstChild, { isi }); // div baru tiap sistem, jadi pendengar lama ikut terbuang
  $("rIsi").querySelector(".tinfo").innerHTML = '<p class="hint besar">Klik bagian gambar atau nama di daftar untuk penjelasannya.</p>';
  pilih(0);
}
