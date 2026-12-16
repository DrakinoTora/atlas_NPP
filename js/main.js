/* Perutean: #pwr, #bwr, #candu, #htr, #fbr, #msr membuka dashboard; #pwr/eccs langsung ke sistem itu; tipe lain di data/pohon.js
   (misalnya #agr) membuka halaman kosong; tanpa hash menampilkan pohon klasifikasi */
function buka(id, sistem) {
  R = REAKTOR[id];
  document.title = `${R.nama}: ${R.panjang}`;
  $("tabs").innerHTML = URUTAN.map((k) => `<a href="#${k}"${k === id ? ' aria-current="page"' : ""}>${REAKTOR[k].nama}</a>`).join("");
  $("judul").textContent = R.judul;
  $("lead").textContent = R.lead;
  $("stats").innerHTML = R.stats.map((s) => `<div class="st"><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
  $("leg").innerHTML = R.legenda.map((l) => `<div><i style="background:${l[0]}"></i>${l[1]}</div>`).join("");
  $("kaki").textContent = R.kaki;
  gambarSkema(id);
  gambarSkenario();
  $("fitur").innerHTML = FITUR[id].html();
  FITUR[id].pasang($("fitur"));
  pasangRinci(id, sistem);
}
function tutup() {
  stopTour();
  hentikanPutar();
  clearTimeout(ptimer);
  if (R) FITUR[d.dataset.r].lepas?.();
  R = null;
}
let posisiBeranda = 0; // supaya kembali dari dashboard tidak kehilangan tempat di pohon atau tabel
function rute() {
  const [id, sistem] = location.hash.slice(1).split("/");
  tutup();
  const ada = URUTAN.includes(id);
  const kosong = !ada && Object.hasOwn(TIPE, id);
  $("beranda").hidden = ada || kosong;
  $("dashboard").hidden = !ada;
  $("kosong").hidden = !kosong;
  if (ada) buka(id, sistem);
  else if (kosong) bukaKosong(id);
  else document.title = "Pohon Reaktor Fisi: klasifikasi dan perbandingan";
  if (ada && sistem) $("rinci").scrollIntoView();
  else window.scrollTo(0, ada || kosong ? 0 : posisiBeranda);
}
window.addEventListener("scroll", () => { if (!$("beranda").hidden && !/^#./.test(location.hash)) posisiBeranda = scrollY; }, { passive: true });
for (const b of document.querySelectorAll(".kembali")) b.addEventListener("click", () => (location.hash = ""));
window.addEventListener("hashchange", rute);
gambarBeranda();
rute();
