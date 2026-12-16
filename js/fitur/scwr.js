/* SCWR: (A) potongan perangkat dengan kotak moderator, (B) rapat air 25 MPa melawan air mendidih 7 MPa, (C) air yang harus dipompa per MW */
(() => {
  const perangkat = () => {
    const p = 38, x0 = 36, rod = []; // 7×7 dengan 3×3 di tengah diganti kotak moderator = 40 batang
    for (let i = 0; i < 7; i++) for (let j = 0; j < 7; j++) if (!(i >= 2 && i <= 4 && j >= 2 && j <= 4)) rod.push([x0 + p * j, x0 + p * i]);
    return `<svg viewBox="0 0 300 300">${tp("celah", '<rect width="300" height="300" rx="10" fill="#1e3a8a"/>')}${tp("kotak", '<rect x="10" y="10" width="280" height="280" rx="8" fill="#94a3b8"/>')}${tp("sc", '<rect x="16" y="16" width="268" height="268" rx="6" fill="#fb923c"/>')}` +
      tp("clad", `<g fill="#64748b">${rod.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="14"/>`).join("")}</g>`) +
      tp("uo2", `<g fill="#c2410c">${rod.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="11"/>`).join("")}</g>`) +
      tp("mod", '<rect x="96" y="96" width="108" height="108" rx="4" fill="#94a3b8"/><rect x="102" y="102" width="96" height="96" rx="3" fill="#60a5fa"/>') + "</svg>";
  };
  const kluster = () => {
    const kotak = [];
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const x = 14 + j * 92, y = 14 + i * 92;
      kotak.push(`<rect x="${x}" y="${y}" width="88" height="88" rx="4" fill="#94a3b8"/><rect x="${x + 3}" y="${y + 3}" width="82" height="82" rx="3" fill="#fb923c"/><rect x="${x + 30}" y="${y + 30}" width="28" height="28" fill="#60a5fa" stroke="#94a3b8" stroke-width="2"/>`);
    }
    return `<svg viewBox="0 0 300 300">${tp("celah", '<rect width="300" height="300" rx="10" fill="#1e3a8a"/>')}${tp("sc", kotak.join(""))}</svg>`;
  };

  /* [°C, kg/m³, cp kJ/kg·K] pada 25 MPa dan rapat pada 7 MPa; CoolProp (IAPWS-IF97) */
  const SIFAT = [[260, 807, 4.7], [270, 792, 4.8], [280, 777, 4.9], [290, 761, 5], [300, 743, 5.2], [310, 724, 5.4], [320, 703, 5.6], [330, 681, 5.9], [340, 655, 6.3], [350, 625, 7], [360, 589, 8.1], [365, 567, 9], [370, 540, 10.6], [375, 505, 13.6], [378, 477, 17.6], [380, 451, 23.4], [382, 413, 35.6], [384, 353, 63.9], [385, 313, 76.2], [386, 278, 62.8], [388, 238, 39], [390, 215, 28.1], [393, 194, 20.2], [396, 180, 16.2], [400, 167, 13], [410, 145, 9.2], [420, 132, 7.4], [430, 122, 6.3], [440, 115, 5.6], [450, 109, 5.1], [460, 104, 4.7], [470, 100, 4.4], [480, 96, 4.1], [490, 93, 3.9], [500, 90, 3.8], [510, 87, 3.6], [520, 85, 3.5]];
  const BWR7 = [[260, 787], [270, 770], [280, 751], [285.8, 740], [285.8, 37], [290, 36], [300, 34], [320, 31], [350, 28], [400, 25], [450, 23], [500, 21], [520, 20]];
  const X0 = 60, X1 = 600, Y0 = 250, Y1 = 20;
  const px = (t) => X0 + ((t - 260) / 260) * (X1 - X0), py = (r) => Y0 - (r / 850) * (Y0 - Y1);
  const sela = (t, k) => {
    const i = Math.max(0, SIFAT.findIndex((s) => s[0] >= t) - 1), a = SIFAT[i], b = SIFAT[i + 1] || a;
    return b[0] === a[0] ? a[k] : a[k] + ((b[k] - a[k]) * (t - a[0])) / (b[0] - a[0]);
  };
  function gambar() {
    const T = +$("swT").value, rho = sela(T, 1), cp = sela(T, 2);
    $("swTO").textContent = T + " °C";
    $("swG").innerHTML =
      [0, 200, 400, 600, 800].map((v) => `<path class="kisi" d="M${X0},${py(v)} H${X1}"/><text class="ax" x="${X0 - 8}" y="${py(v) + 4}" text-anchor="end">${v}</text>`).join("") +
      [260, 300, 340, 380, 420, 460, 500].map((v) => `<text class="ax" x="${px(v)}" y="270" text-anchor="middle">${v}</text>`).join("") +
      `<text class="ax" x="${X1}" y="290" text-anchor="end">suhu, °C</text><text class="ax" x="${X0}" y="12">kg/m³</text>` +
      `<rect x="${px(280)}" y="${Y1}" width="${px(500) - px(280)}" height="${Y0 - Y1}" fill="#fb923c" opacity=".07"/>` +
      `<polyline points="${BWR7.map(([t, r]) => `${px(t).toFixed(1)},${py(r).toFixed(1)}`).join(" ")}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="6 5"/>` +
      `<polyline points="${SIFAT.map(([t, r]) => `${px(t).toFixed(1)},${py(r).toFixed(1)}`).join(" ")}" fill="none" stroke="#e879f9" stroke-width="3"/>` +
      teks(px(292), py(36) - 10, "BWR 7 MPa: melompat saat mendidih", "start", "font-size:13px;fill:#cbd5e1") +
      teks(px(400) + 8, py(330), "SCWR 25 MPa: turun tanpa lompatan", "start", "font-size:13px;fill:#f5d0fe") +
      teks(px(280) + 4, Y1 + 14, "rentang di teras SCWR", "start", "font-size:12px;fill:#fdba74") +
      `<path d="M${px(T)},${Y1} V${Y0}" stroke="#e6edf3" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="${px(T)}" cy="${py(rho)}" r="7" fill="#fff" stroke="#0b1117" stroke-width="2"/>`;
    $("swR").textContent = ribuan(rho) + " kg/m³";
    $("swC").textContent = koma(cp) + " kJ/kg·K";
    $("swP").textContent = koma(rho / 661) + " kali";
    $("swS").innerHTML = T < 370
      ? "<strong>Seperti cairan</strong>Rapat dan menahan panas biasa. Air seperti ini masuk teras dan menjadi moderator yang baik."
      : T <= 395
        ? "<strong>Sekitar titik pseudokritis (±385 °C)</strong>Kapasitas panas memuncak sampai 15 kali air biasa, dan rapatnya jatuh tajam dalam belasan derajat. Bagian teras ini paling peka: sedikit perubahan aliran atau daya mengubah moderasi banyak."
        : "<strong>Seperti gas</strong>Ringan dan hampir tidak memperlambat neutron. Inilah sebabnya air umpan yang rapat dialirkan lewat kotak moderator.";
  }

  FITUR.scwr = {
    html: () =>
      `<div class="box"><h2>Air dingin di tengah, air panas di sekelilingnya</h2><p class="hint besar">Kiri: satu perangkat dengan 40 batang dan kotak moderator di tengah. Kanan: satu kluster 3 × 3 perangkat. Air umpan turun di kotak moderator dan di celah, pendingin panas mengalir di antara batang.</p>
       <div class="tw" id="lapScwr"><figure>${perangkat()}<figcaption>potongan satu perangkat</figcaption></figure><figure>${kluster()}<figcaption>satu kluster, 9 perangkat</figcaption></figure>${panelLapisan(REAKTOR.scwr.lapisan)}</div>
       <p class="hint">Susunan 7 × 7 dengan tengah 3 × 3 diganti kotak moderator, menurut rancangan HPLWR. Ukuran tidak berskala.</p></div>
       <div class="box"><h2>Tidak mendidih, tetapi tetap berubah</h2><p class="hint besar">Rapat air terhadap suhu. Garis putus-putus adalah air BWR pada 7 MPa: rapatnya melompat turun saat mendidih. Pada 25 MPa tidak ada lompatan, tetapi di sekitar 385 °C rapatnya turun hampir sama tajam. Geser suhunya.</p>
       <div class="sim"><svg id="swG" viewBox="0 0 620 300" role="img" aria-label="Rapat air terhadap suhu pada 25 MPa dan 7 MPa"></svg><div class="baca">
       ${baca("swR", "Rapat air")}${baca("swC", "Kapasitas panas")}${baca("swP", "Dibanding air PWR 327 °C")}<div class="pesan" id="swS" aria-live="polite"></div>${geser("swT", "Suhu air pada 25 MPa", 260, 520, 1, 280)}</div></div>
       <p class="hint">Sifat air dihitung dengan CoolProp (IAPWS-IF97). Air PWR 15,5 MPa, 327 °C: 661 kg/m³.</p></div>
       <div class="box"><h2>Air yang harus dipompa untuk tiap MW panas</h2><p class="hint besar">Laju air melewati teras dibagi daya termal, kg/s per MWt. Setiap kilogram air SCWR menyerap ±1.940 kJ, sepuluh kali air PWR, karena suhunya naik 220 °C dan melewati titik pseudokritis.</p>
       ${balok([["PWR (Seabrook)", 5.12, "5,1"], ["BWR (Nine Mile Point 2)", 4.11, "4,1"], ["SCWR (HPLWR)", 0.51, "0,51", 1]], 5.12)}
       <p class="hint">Imbalannya: air yang sedikit tidak memberi banyak waktu bila aliran hilang. Bandingkan skenario "Pompa air umpan mati" di atas.</p></div>`,
    pasang() {
      pasangLapisan($("lapScwr"), REAKTOR.scwr.lapisan);
      $("swT").addEventListener("input", gambar);
      gambar();
    },
  };
})();
