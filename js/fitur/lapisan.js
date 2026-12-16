/* Komponen bersama: gambar potongan yang bagiannya bisa diklik, dengan daftar dan penjelasan.
   Tiap bagian gambar diberi class="tp" data-l="<id lapisan>". */
const FITUR = {};

const tp = (id, isi) => `<g class="tp" data-l="${id}" tabindex="-1">${isi}</g>`;

function panelLapisan(lap) {
  return (
    `<div><ul class="layers">${lap.daftar.map((l) => `<li data-l="${l[0]}" tabindex="0"><i style="background:${l[1]}"></i>${l[2]}<span>${l[3]}</span></li>`).join("")}</ul>` +
    `<div class="tinfo" aria-live="polite"><p class="hint besar">Klik bagian gambar atau nama di daftar untuk penjelasannya.</p></div></div>`
  );
}
function pasangLapisan(tw, lap) {
  const pilih = (e) => {
    const el = e.target.closest("[data-l]");
    if (!el) return;
    const id = el.dataset.l;
    const lepas = tw.dataset.sel === id;
    if (lepas) delete tw.dataset.sel;
    else tw.dataset.sel = id;
    tw.querySelectorAll(".tp").forEach((g) => g.classList.toggle("sel", !lepas && g.dataset.l === id));
    tw.querySelectorAll(".layers li").forEach((g) => g.classList.toggle("on", !lepas && g.dataset.l === id));
    tw.querySelector(".tinfo").innerHTML = lepas
      ? '<p class="hint besar">Klik bagian gambar atau nama di daftar untuk penjelasannya.</p>'
      : `<h3>${lap.isi[id][0]}</h3><p>${lap.isi[id][1]}</p>`;
  };
  tw.addEventListener("click", pilih);
  tw.addEventListener("keydown", (e) => e.key === "Enter" && pilih(e));
}
const baca = (id, label) => `<div><span>${label}</span><b id="${id}">–</b></div>`;
const koma = (x, n = 1) => x.toFixed(n).replace(".", ",");
const ribuan = (x) => Math.round(x).toString().replace(/\B(?=(\d{3})+$)/g, ".");
const geser = (id, label, min, max, step, value) =>
  `<label class="geser">${label} <output id="${id}O"></output><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`;
/* Diagram batang datar: [[label, nilai, teks nilai, disorot?]], maks = panjang penuh */
const balok = (baris, maks) =>
  `<div class="balok">${baris.map(([l, n, t, s]) => `<div class="br"><span>${l}</span><div><i style="width:${Math.max(0.4, (n / maks) * 78).toFixed(1)}%"${s ? ' class="on"' : ""}></i><b>${t}</b></div></div>`).join("")}</div>`;
/* Panas peluruhan (Way–Wigner) untuk daya P, t detik setelah padam, sesudah 1.000 hari operasi */
const peluruhan = (P, t) => P * 0.0622 * (t ** -0.2 - (t + 8.64e7) ** -0.2);
