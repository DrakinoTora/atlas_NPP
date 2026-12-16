/* Tur otomatis, navigasi keyboard, layar penuh */
const TUR_MS = 7000;
let tt = null;

function stopTour() {
  if (!tt) return;
  clearInterval(tt);
  tt = null;
  $("tour").textContent = "▶ Tur otomatis";
  $("tour").classList.remove("on");
}
function geserTur(n) {
  const i = R.tur.indexOf(cur);
  show(R.tur[(i + n + R.tur.length) % R.tur.length]);
}
$("tour").addEventListener("click", () => {
  if (tt) return stopTour();
  main_ = false; // skenario dijeda supaya tidak berebut panel info
  jadwalkan();
  $("tour").textContent = "■ Hentikan tur";
  $("tour").classList.add("on");
  geserTur(1);
  tt = setInterval(() => geserTur(1), TUR_MS);
});
document.addEventListener("keydown", (e) => {
  if (!R || e.target.matches?.("input")) return;
  if (e.key === "ArrowRight") geserTur(1);
  else if (e.key === "ArrowLeft") geserTur(R.tur.includes(cur) ? -1 : 0);
  else if (e.key === "Escape" && !document.fullscreenElement) location.hash = "";
});
$("fs").addEventListener("click", () => {
  const p = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.();
  p?.catch?.(() => {});
});
