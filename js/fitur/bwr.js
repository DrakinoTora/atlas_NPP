/* BWR: (A) daya dikendalikan lewat aliran, (B) sel kendali empat perangkat */
(() => {
  const PETA = REAKTOR.bwr.petaAliran;
  const daya = (w) => {
    const i = Math.max(0, PETA.findIndex((a) => w <= a[0]) - 1);
    const [a, b] = [PETA[i], PETA[i + 1]];
    return a[1] + ((w - a[0]) * (b[1] - a[1])) / (b[0] - a[0]);
  };
  /* Neraca kalor teras pada 7,14 MPa. Daya aksial dianggap merata, rasio slip S = 1,5. */
  const DH = 243.07, HFG = 1496.4, TURUN = 351, RASIO = 37.3 / 737.3, S = 1.5;
  const kualitasKeluar = (p, w) => ((p / w) * DH) / (HFG + TURUN);
  const voidDari = (x) => (x <= 0 ? 0 : 1 / (1 + ((1 - x) / x) * RASIO * S));
  const voidDi = (z, p, w) => voidDari((z * (p / w) * DH - kualitasKeluar(p, w) * TURUN) / HFG);

  const X = (w) => 60 + w * 4.6, Y = (p) => 350 - p * 2.6;
  const peta = () =>
    `<svg viewBox="0 0 600 410" id="pfPlot" role="img" aria-label="Peta daya terhadap aliran BWR">
      ${[0, 25, 50, 75, 100].map((v) => `<path class="kisi" d="M60,${Y(v)} H566"/><text class="ax" x="52" y="${Y(v) + 4}" text-anchor="end">${v}</text><text class="ax" x="${X(v)}" y="370" text-anchor="middle">${v}</text>`).join("")}
      <path class="sumbu" d="M60,350 H566 M60,350 V40"/><text class="ax" x="312" y="396" text-anchor="middle">Aliran teras (% nominal)</text><text class="ax" x="14" y="26">Daya (% nominal)</text>
      <path d="M60,${Y(113)} H566" stroke="#f87171" stroke-width="2" stroke-dasharray="6 5"/><text class="lbl" x="562" y="${Y(113) - 8}" text-anchor="end">scram 113%</text>
      <path d="M${X(27)},${Y(48)} L${X(45)},${Y(66)} L${X(41)},${Y(84)} L${X(27)},${Y(68)} Z" fill="#f87171" opacity=".22" stroke="#f87171"/><text class="lbl" x="${X(24)}" y="${Y(62)}" text-anchor="end">rawan osilasi</text>
      <path d="M${PETA.map((a) => `${X(a[0])},${Y(a[1])}`).join(" L")}" fill="none" stroke="#e6edf3" stroke-width="2"/><text class="lbl" x="${X(74)}" y="${Y(94)}" text-anchor="end">bilah kendali tetap</text>
      <path id="pfGaris" stroke="#facc15" stroke-width="2" stroke-dasharray="4 4" fill="none"/><circle id="pfTitik" r="7" fill="#facc15" stroke="#111a23" stroke-width="2"/></svg>`;
  const kanal = () =>
    `<svg viewBox="0 0 200 420" role="img" aria-label="Saluran bahan bakar yang mendidih"><rect x="50" y="20" width="100" height="370" fill="#1d4ed8"/><g id="pfUap"></g><g id="pfGel"></g><rect x="66" y="20" width="12" height="370" fill="#c2410c"/><rect x="122" y="20" width="12" height="370" fill="#c2410c"/><path d="M50,20 V390 M150,20 V390" stroke="#94a3b8" stroke-width="4"/><path class="flow" d="M100,390 V24"/>
      <path id="pfDidih" stroke="#facc15" stroke-width="2"/><text id="pfDidihT" class="lbl" x="156" style="font-size:12px">mulai</text><text id="pfDidihU" class="lbl" x="156" style="font-size:12px">didih</text><text class="ax" x="100" y="12" text-anchor="middle">uap + air</text><text class="ax" x="100" y="410" text-anchor="middle">air 278 °C</text></svg>`;

  const PENDEK = new Set(["1,1", "1,4", "1,7", "4,1", "4,7", "7,1", "7,4", "7,7"]);
  const AIR = new Set(["3,4", "3,5", "4,5", "4,3", "5,3", "5,4", "4,4"]);
  const selKendali = () => {
    let kn = "", penuh = "", pendek = "", air = "";
    for (const ox of [14, 226]) for (const oy of [14, 226]) {
      kn += `<rect x="${ox}" y="${oy}" width="180" height="180" rx="12" fill="#15324f" stroke="#94a3b8" stroke-width="4"/>`;
      for (let b = 0; b < 9; b++) for (let k = 0; k < 9; k++) {
        const kunci = `${b},${k}`;
        if (AIR.has(kunci)) continue;
        const c = `<circle cx="${ox + 14 + k * 19}" cy="${oy + 14 + b * 19}" r="7.4" `;
        if (PENDEK.has(kunci)) pendek += c + 'fill="#f59e0b"/>';
        else penuh += c + 'fill="#c2410c"/>';
      }
      for (const [k, b] of [[4.62, 3.38], [3.38, 4.62]]) air += `<circle cx="${ox + 14 + k * 19}" cy="${oy + 14 + b * 19}" r="16" fill="#60a5fa" stroke="#cbd5e1" stroke-width="2"/>`;
    }
    const bilah = '<path d="M210,40 V380 M40,210 H380" stroke="#e2e8f0" stroke-width="11" stroke-linecap="round"/><path d="M210,48 V372 M48,210 H372" stroke="#475569" stroke-width="5" stroke-dasharray="5 4"/>';
    return `<svg viewBox="0 0 420 420">${tp("bypass", '<rect width="420" height="420" rx="10" fill="#1e3a8a"/>')}${tp("kanal", kn)}${tp("penuh", penuh)}${tp("pendek", pendek)}${tp("air", air)}${tp("bilah", bilah)}</svg>`;
  };

  FITUR.bwr = {
    html: () =>
      `<div class="box"><h2>Atur daya tanpa menyentuh bilah kendali</h2><p class="hint besar">Geser aliran teras. Aliran yang lebih lambat menghasilkan lebih banyak uap di teras, dan daya turun mengikuti garis putih.</p>
       <div class="sim tiga">${kanal()}${peta()}<div><label class="geser">Aliran teras <output id="pfW"></output><input type="range" id="pfR" min="50" max="100" step="1" value="100"></label>
       <div class="baca">${baca("pfP", "Daya reaktor")}${baca("pfX", "Uap keluar teras (massa)")}${baca("pfV", "Void keluar teras (volume)")}${baca("pfU", "Uap ke turbin")}<div class="pesan" id="pfS"></div></div></div></div>
       <p class="hint">Garis daya–aliran dibaca dari simulator BWR IAEA (TCS-23). Kualitas dan void adalah hitungan sederhana: neraca kalor, daya aksial merata, rasio slip 1,5. Letak wilayah rawan osilasi hanya ilustrasi.</p></div>
       <div class="box"><h2>Satu bilah untuk empat perangkat</h2><p class="hint besar">Sel kendali dilihat dari atas: empat perangkat 9×9 dalam kanal masing-masing, dengan bilah salib di antaranya.</p>
       <div class="tw satu" id="lapBwr"><figure>${selKendali()}<figcaption>sel kendali, pitch perangkat 152 mm</figcaption></figure>${panelLapisan(REAKTOR.bwr.lapisan)}</div></div>`,
    pasang() {
      pasangLapisan($("lapBwr"), REAKTOR.bwr.lapisan);
      const r = $("pfR");
      $("pfUap").innerHTML = Array.from({ length: 37 }, (_, i) => `<rect x="50" y="${20 + i * 10}" width="100" height="10" shape-rendering="crispEdges" fill="#fed7aa"/>`).join("");
      $("pfGel").innerHTML = Array.from({ length: 60 }, (_, i) => `<circle class="bub" cx="${83 + ((i * 17) % 35)}" cy="${30 + ((i * 53) % 350)}" r="${1.5 + (i % 4)}" fill="#fff" style="animation-delay:${((i * 0.31) % 1.8).toFixed(2)}s"/>`).join("");
      const perbarui = () => {
        const w = +r.value, p = daya(w), x = kualitasKeluar(p, w);
        $("pfW").textContent = w + "%";
        $("pfP").textContent = koma(p, 0) + "%";
        $("pfX").textContent = koma(x * 100) + "%";
        $("pfV").textContent = koma(voidDari(x) * 100, 0) + "%";
        $("pfU").textContent = koma((x * 13671 * w) / 100, 0).replace(/(\d)(\d{3})$/, "$1.$2") + " kg/s";
        $("pfS").innerHTML = w >= 95
          ? "<strong>Daya penuh</strong>Hampir dua pertiga volume di ujung atas teras berisi uap."
          : w >= 70
            ? "<strong>Ikuti beban</strong>Void sedikit bertambah, moderasi berkurang, daya turun. Distribusi daya hampir tidak berubah karena bilah kendali diam."
            : "<strong>Dekat batas bawah</strong>Rasio daya terhadap aliran makin tinggi. Bila aliran terus turun, teras mendekati wilayah osilasi dan bilah kendali harus dimasukkan.";
        $("pfTitik").setAttribute("cx", X(w));
        $("pfTitik").setAttribute("cy", Y(p));
        $("pfGaris").setAttribute("d", `M${X(w)},350 V${Y(p)} H60`);
        [...$("pfUap").children].forEach((e, i) => e.setAttribute("opacity", voidDi(1 - i / 36, p, w).toFixed(2)));
        [...$("pfGel").children].forEach((e) => (e.style.display = voidDi(1 - (e.getAttribute("cy") - 20) / 370, p, w) > 0.05 ? "" : "none"));
        const z0 = (x * TURUN) / ((p / w) * DH), y0 = 390 - z0 * 370;
        $("pfDidih").setAttribute("d", `M44,${y0} H156`);
        $("pfDidihT").setAttribute("y", y0 - 2);
        $("pfDidihU").setAttribute("y", y0 + 12);
      };
      r.addEventListener("input", perbarui);
      $("pfPlot").addEventListener("pointermove", (e) => {
        const k = $("pfPlot").getScreenCTM();
        const w = ((e.clientX - k.e) / k.a - 60) / 4.6;
        if (w < 48 || w > 102) return;
        r.value = w;
        perbarui();
      });
      perbarui();
    },
  };
})();
