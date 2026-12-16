/* Pemutar skenario langkah demi langkah dan panel status */
const LANGKAH_MS = 7000;
let sken = null; // [id, nama, langkah[]]
let sj = 0;
let ptimer = null;
let main_ = true; // sedang diputar

const akhir = () => sj >= sken[2].length - 1;

function terapkan() {
  const [waktu, , , efekAktif, status, komponen, lambat] = sken[2][sj];
  d.setAttribute("class", efekAktif.join(" "));
  d.querySelectorAll("[data-x]").forEach((g) => g.classList.toggle("on", efekAktif.includes(g.dataset.x)));
  d.style.setProperty("--k", lambat || 1);
  $("stat").innerHTML =
    `<b class="t">${sken[1]}${waktu ? " · " + waktu : ""}</b>` +
    R.status.map((l, i) => {
      const v = status[i];
      const buruk = v[0] === "!";
      return `<div><span>${l}</span><em class="${buruk ? "bad" : ""}">${buruk ? v.slice(1) : v}</em></div>`;
    }).join("");
  $("pSteps").querySelectorAll("li").forEach((li, i) => li.classList.toggle("on", i === sj));
  $("pBar").style.width = ((sj + 1) / sken[2].length) * 100 + "%";
  $("pNx").disabled = akhir();
  show(komponen);
}

function jadwalkan() {
  clearTimeout(ptimer);
  $("pPlay").textContent = main_ && !akhir() ? "⏸ Jeda" : "▶ Putar";
  if (main_ && !akhir()) ptimer = setTimeout(() => lompat(sj + 1), LANGKAH_MS);
}
function lompat(i) {
  sj = i;
  terapkan();
  jadwalkan();
}
function pilihSkenario(id) {
  stopTour();
  sken = R.skenario.find((s) => s[0] === id);
  main_ = true;
  $("modes").querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.m === id));
  $("player").hidden = sken[2].length < 2;
  $("pTitle").textContent = "Langkah skenario: " + sken[1];
  $("pSteps").innerHTML = sken[2].map((s, i) => `<li data-i="${i}" tabindex="0"><small>${s[0]}</small><b>${s[1]}</b><p>${s[2]}</p></li>`).join("");
  lompat(0);
}
function gambarSkenario() {
  $("modes").innerHTML = R.skenario.map((s) => `<button data-m="${s[0]}">${s[1]}</button>`).join("");
  pilihSkenario("normal");
}

$("modes").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b) pilihSkenario(b.dataset.m);
});
function klikLangkah(e) {
  const li = e.target.closest("li");
  if (!li) return;
  stopTour();
  main_ = false;
  lompat(+li.dataset.i);
}
$("pSteps").addEventListener("click", klikLangkah);
$("pSteps").addEventListener("keydown", (e) => e.key === "Enter" && klikLangkah(e));
$("pRe").addEventListener("click", () => { main_ = true; lompat(0); });
$("pNx").addEventListener("click", () => !akhir() && lompat(sj + 1));
$("pPlay").addEventListener("click", () => {
  if (akhir()) { main_ = true; lompat(0); return; }
  main_ = !main_;
  jadwalkan();
});
