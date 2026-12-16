/* Skema aktif, panel info komponen, dan sorotan loop. R = reaktor yang sedang dibuka. */
const $ = (id) => document.getElementById(id);
const d = $("d");
let R = null;
let cur = "ov";

function show(id) {
  const c = R.komponen[id];
  if (!c) return;
  cur = id;
  d.querySelectorAll(".cmp").forEach((g) => g.classList.toggle("sel", g.dataset.id === id));
  $("info").innerHTML =
    `<h2>${c[0]}</h2><div class="sub">${c[1]}</div>` +
    `<dl>${c[2].map((r) => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl><p>${c[3]}</p>`;
}

function gambarSkema(id) {
  d.dataset.r = id;
  delete d.dataset.loop;
  d.innerHTML = SKEMA[id]();
  d.setAttribute("aria-label", `Skema ${R.nama}`);
  d.querySelectorAll(".cmp").forEach((g) => {
    g.setAttribute("tabindex", "0");
    g.setAttribute("role", "button");
    g.setAttribute("aria-label", R.komponen[g.dataset.id][0]);
  });
  $("chips").innerHTML = R.loop.map((l) => `<button data-l="${l[0]}"><i style="background:${l[2]}"></i>${l[1]}</button>`).join("");
}

function pilihKomponen(e) {
  const g = e.target.closest(".cmp");
  if (!g) return;
  stopTour();
  show(g.dataset.id);
}
d.addEventListener("click", pilihKomponen);
d.addEventListener("keydown", (e) => {
  if (e.key !== "Enter" && e.key !== " ") return;
  e.preventDefault();
  pilihKomponen(e);
});

$("chips").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const mati = d.dataset.loop === b.dataset.l;
  if (mati) delete d.dataset.loop;
  else d.dataset.loop = b.dataset.l;
  $("chips").querySelectorAll("button").forEach((x) => x.classList.toggle("on", !mati && x === b));
});
