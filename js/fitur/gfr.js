/* GFR: (A) potongan perangkat heksagonal dan satu pin, (B) tekanan helium melawan gas yang harus dialirkan, (C) laju pendingin per MW */
(() => {
  const perangkat = () => {
    const pin = [];
    for (let r = -4; r <= 4; r++) for (let q = -4; q <= 4; q++) {
      if (Math.abs(-q - r) > 4) continue;
      pin.push([150 + 25 * (q + r / 2), 150 + 21.7 * r]);
    }
    const hex = (s) => [0, 1, 2, 3, 4, 5].map((k) => `${150 + s * Math.cos((Math.PI / 3) * k)},${150 + s * Math.sin((Math.PI / 3) * k)}`).join(" ");
    return `<svg viewBox="0 0 300 300">${tp("hex", `<polygon points="${hex(136)}" fill="#94a3b8"/>`)}${tp("he", `<polygon points="${hex(128)}" fill="#38bdf8" opacity=".55"/>`)}` +
      tp("clad", `<g fill="#e2e8f0">${pin.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9.5"/>`).join("")}</g>`) +
      tp("karbida", `<g fill="#c2410c">${pin.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>`).join("")}</g>`) + "</svg>";
  };
  const satuPin = () =>
    `<svg viewBox="0 0 300 300">${tp("he", '<rect width="300" height="300" rx="10" fill="#38bdf8" opacity=".55"/>')}${tp("clad", '<circle cx="150" cy="150" r="120" fill="#e2e8f0"/><circle cx="150" cy="150" r="104" fill="#cbd5e1"/>')}` +
    `<circle cx="150" cy="150" r="98" fill="#0b1117"/>${tp("karbida", '<circle cx="150" cy="150" r="92" fill="#c2410c"/>')}</svg>`;

  /* Gas yang harus dialirkan untuk membuang panas peluruhan 2% (48 MW), naik 450 °C, helium 600 °C sebagai gas ideal */
  const M = 48e6 / (5193 * 450), rho = (p) => (p * 1e6) / (2077.1 * 873.15), V = (p) => M / rho(p);
  const X0 = 60, X1 = 600, Y0 = 250, Y1 = 20;
  const px = (p) => X0 + (p / 7) * (X1 - X0), py = (v) => Y0 - ((Math.log10(v) - 0) / 3) * (Y0 - Y1);
  function gambar() {
    const p = +$("gfP").value;
    $("gfPO").textContent = koma(p, 1) + " MPa";
    const titik = [];
    for (let q = 0.1; q <= 7.001; q += 0.05) titik.push(`${px(q).toFixed(1)},${py(V(q)).toFixed(1)}`);
    $("gfG").innerHTML =
      [1, 10, 100, 1000].map((v) => `<path class="kisi" d="M${X0},${py(v)} H${X1}"/><text class="ax" x="${X0 - 8}" y="${py(v) + 4}" text-anchor="end">${ribuan(v)}</text>`).join("") +
      [0, 1, 2, 3, 4, 5, 6, 7].map((v) => `<text class="ax" x="${px(v)}" y="270" text-anchor="middle">${v}</text>`).join("") +
      `<text class="ax" x="${X1}" y="290" text-anchor="end">tekanan helium, MPa</text><text class="ax" x="${X0}" y="12">m³/s</text>` +
      `<polyline points="${titik.join(" ")}" fill="none" stroke="#38bdf8" stroke-width="3"/>` +
      `<path d="M${px(p)},${Y1} V${Y0}" stroke="#e6edf3" stroke-width="1.5" stroke-dasharray="3 4"/><circle cx="${px(p)}" cy="${py(V(p))}" r="7" fill="#fff" stroke="#0b1117" stroke-width="2"/>`;
    $("gfR").textContent = koma(rho(p), 2) + " kg/m³";
    $("gfV").textContent = koma(V(p), V(p) < 10 ? 1 : 0) + " m³/s";
    $("gfK").textContent = koma(V(p) / V(7), 0) + " kali";
    $("gfS").innerHTML = p >= 4
      ? "<strong>Tekanan normal</strong>Helium cukup rapat. Bila blower berhenti, sirkulasi alami ke penukar panas DHR di atas teras masih bisa membawa panas peluruhan."
      : p >= 1
        ? "<strong>Tekanan sisa di pengungkung</strong>Volume gas yang harus dialirkan sudah beberapa kali lipat. Sirkulasi alami tidak lagi cukup, blower DHR harus bekerja."
        : "<strong>Hampir atmosfer</strong>Gas terlalu tipis. Volume yang harus didorong ratusan meter kubik per detik. Inilah sebabnya pengungkung GFR dibuat rapat dan menahan tekanan.";
  }

  FITUR.gfr = {
    html: () =>
      `<div class="box"><h2>Pin keramik, tanpa grafit</h2><p class="hint besar">Kiri: potongan satu perangkat heksagonal. Kanan: satu pin diperbesar. Semua bahan struktur di teras adalah keramik, karena helium keluar 850 °C terlalu panas untuk baja. Klik bagian gambar.</p>
       <div class="tw" id="lapGfr"><figure>${perangkat()}<figcaption>perangkat heksagonal</figcaption></figure><figure>${satuPin()}<figcaption>satu pin, diperbesar</figcaption></figure>${panelLapisan(REAKTOR.gfr.lapisan)}</div>
       <p class="hint">Jumlah pin dan ukuran tidak berskala. Pin dalam tabung heksagonal keramik menurut GIF.</p></div>
       <div class="box"><h2>Tekanan adalah pendinginnya</h2><p class="hint besar">Volume helium yang harus dialirkan untuk membuang panas peluruhan 2% (48 MW) bila helium naik 450 °C. Helium yang tekanannya turun menjadi tipis, dan volumenya naik berlipat. Geser tekanannya.</p>
       <div class="sim"><svg id="gfG" viewBox="0 0 620 300" role="img" aria-label="Volume helium yang harus dialirkan terhadap tekanan"></svg><div class="baca">
       ${baca("gfR", "Rapat helium 600 °C")}${baca("gfV", "Volume yang harus dialirkan")}${baca("gfK", "Dibanding 7 MPa")}<div class="pesan" id="gfS" aria-live="polite"></div>${geser("gfP", "Tekanan helium", 0.1, 7, 0.1, 7)}</div></div>
       <p class="hint">Helium dihitung sebagai gas ideal pada 600 °C, kapasitas panas 5,19 kJ/kg·K. Sumbu tegak logaritmik. Batas sirkulasi alami di pesan adalah gambaran kasar, bukan hasil analisis.</p></div>
       <div class="box"><h2>Pendingin yang dialirkan untuk tiap MW panas</h2><p class="hint besar">Helium ringan, jadi massanya sedikit tetapi volumenya besar. Tanpa grafit yang menyimpan panas seperti HTR, GFR bergantung penuh pada aliran gas ini.</p>
       <h3 style="margin:16px 0 8px">Laju massa, kg/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 5.12, "5,1"], ["HTR (HTR-PM)", 0.38, "0,38"], ["GFR (2400 MWt)", 0.43, "0,43", 1]], 5.12)}
       <h3 style="margin:16px 0 8px">Laju volume, liter/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 7.3, "7,3"], ["HTR (HTR-PM)", 88, "88"], ["GFR (2400 MWt)", 114, "114", 1]], 114)}
       <p class="hint">Dihitung dari daya, suhu masuk dan keluar, dan rapat rata-rata. Suhu masuk GFR 400 °C belum dicocokkan. HTR-PM: 96 kg/s per modul 250 MWt, helium 7 MPa.</p></div>`,
    pasang() {
      pasangLapisan($("lapGfr"), REAKTOR.gfr.lapisan);
      $("gfP").addEventListener("input", gambar);
      gambar();
    },
  };
})();
