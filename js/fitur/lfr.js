/* LFR: (A) potongan perangkat tanpa selubung, dibanding pin FBR natrium, (B) rentang cair tiap pendingin,
   (C) laju massa dan laju volume pendingin per MW */
(() => {
  const perangkat = () => {
    const p = 30, x0 = 30, pin = [];
    for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) pin.push([x0 + p * j, x0 + p * i]);
    return `<svg viewBox="0 0 300 300">${tp("pb", '<rect width="300" height="300" rx="10" fill="#94a3b8"/>')}<rect x="8" y="8" width="284" height="284" rx="6" fill="none" stroke="#0b1117" stroke-width="2" stroke-dasharray="6 6"/>` +
      tp("clad", `<g fill="#475569">${pin.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5"/>`).join("")}</g>`) +
      tp("nit", `<g fill="#c2410c">${pin.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5"/>`).join("")}</g>`) + "</svg>";
  };
  const pembanding = () => {
    const pin = [];
    for (let r = -4; r <= 4; r++) for (let q = -4; q <= 4; q++) {
      const s = -q - r;
      if (Math.abs(s) > 4) continue;
      pin.push([150 + 23.4 * (q + r / 2), 150 + 20.3 * r]);
    }
    const hex = [0, 1, 2, 3, 4, 5].map((k) => `${150 + 118 * Math.cos((Math.PI / 3) * k)},${150 + 118 * Math.sin((Math.PI / 3) * k)}`).join(" ");
    return `<svg viewBox="0 0 300 300">${tp("rapat", `<polygon points="${hex}" fill="#94a3b8"/><polygon points="${hex}" fill="#f59e0b" transform="translate(150 150) scale(.95) translate(-150 -150)"/><g fill="#475569">${pin.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10.5"/>`).join("")}</g><g fill="#c2410c">${pin.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8.5"/>`).join("")}</g>`)}</svg>`;
  };

  /* [nama, beku °C, didih °C, kerja dari, kerja sampai, warna, catatan didih] */
  const CAIR = [
    ["Air PWR, 15,5 MPa", 0, 345, 293, 327, "#60a5fa", "mendidih 345 °C"],
    ["Natrium, BN-800", 98, 883, 354, 547, "#f59e0b", "mendidih 883 °C"],
    ["Garam MSBR", 499, 1400, 566, 704, "#fb7185", "±1.400 °C"],
    ["Timbal-bismut", 125, 1670, null, null, "#a8a29e", "±1.670 °C"],
    ["Timbal, BREST", 327, 1749, 420, 540, "#cbd5e1", "±1.750 °C"],
  ];
  const X0 = 170, X1 = 548, px = (t) => X0 + (t / 1800) * (X1 - X0);
  const rentang = () =>
    `<svg viewBox="0 0 620 290" role="img" aria-label="Rentang suhu cair tiap pendingin dan rentang kerjanya">` +
    [0, 300, 600, 900, 1200, 1500, 1800].map((v) => `<path class="kisi" d="M${px(v)},20 V250"/><text class="ax" x="${px(v)}" y="268" text-anchor="middle">${ribuan(v)}</text>`).join("") +
    `<text class="ax" x="${X1 + 40}" y="286" text-anchor="end">suhu, °C</text>` +
    CAIR.map(([n, b, d, k1, k2, w, cat], i) => {
      const y = 44 + i * 46;
      return `<g><title>${n}: cair ${b}–${d} °C${k1 ? `, bekerja ${k1}–${k2} °C` : ""}</title>` +
        teks(X0 - 10, y + 5, n, "end", "font-size:13px") +
        `<rect x="${px(b)}" y="${y - 6}" width="${px(d) - px(b)}" height="12" rx="4" fill="${w}" opacity=".35"/>` +
        (k1 ? `<rect x="${px(k1)}" y="${y - 11}" width="${Math.max(4, px(k2) - px(k1))}" height="22" rx="4" fill="${w}"/>` : "") +
        teks(px(b) - 4, y + 22, `beku ${b}`, "end", "font-size:11px;fill:#94a3b8") + teks(px(d) + 4, y + 22, cat, "start", "font-size:11px;fill:#94a3b8") +
        "</g>";
    }).join("") + "</svg>";

  FITUR.lfr = {
    html: () =>
      `<div class="box"><h2>Pin yang berjauhan, tanpa selubung</h2><p class="hint besar">Kiri: sebagian perangkat LFR, pin nitrida dengan jarak lebar di dalam timbal. Kanan: pembanding, perangkat FBR natrium yang rapat di dalam selubung heksagonal. Klik bagian gambar.</p>
       <div class="tw" id="lapLfr"><figure>${perangkat()}<figcaption>LFR, perangkat tanpa selubung</figcaption></figure><figure>${pembanding()}<figcaption>FBR natrium, pembanding</figcaption></figure>${panelLapisan(REAKTOR.lfr.lapisan)}</div>
       <p class="hint">Susunan persegi tanpa selubung menurut uraian BREST yang diingat, belum dicocokkan. Jumlah pin dan ukuran tidak berskala.</p></div>
       <div class="box"><h2>Jauh dari titik didih, dekat dengan titik beku</h2><p class="hint besar">Garis tipis: rentang suhu pendingin tetap cair. Balok tebal: suhu kerja teras. Air PWR bekerja hanya ±18 °C di bawah titik didihnya, timbal lebih dari 1.200 °C. Sebaliknya, timbal masuk teras hanya ±93 °C di atas titik bekunya.</p>
       <div class="sim">${rentang()}</div>
       <p class="hint">Titik didih pada tekanan kerja masing-masing. Arahkan penunjuk ke baris untuk angkanya. Titik leleh dan didih garam MSBR dan timbal-bismut adalah perkiraan.</p></div>
       <div class="box"><h2>Pendingin yang dialirkan untuk tiap MW panas</h2><p class="hint besar">Timbal menyimpan panas sedikit per kilogram (±0,15 kJ/kg·K, sekitar sepertiga puluh air PWR), jadi massanya harus banyak. Tetapi timbal juga sangat rapat, sehingga volumenya tidak jauh berbeda dengan air PWR.</p>
       <h3 style="margin:16px 0 8px">Laju massa, kg/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 5.12, "5,1"], ["FBR (BN-800)", 4.07, "4,1"], ["LFR (BREST)", 57.3, "57", 1]], 57.3)}
       <h3 style="margin:16px 0 8px">Laju volume, liter/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 7.3, "7,3"], ["FBR (BN-800)", 4.8, "4,8"], ["LFR (BREST)", 5.5, "5,5", 1]], 7.3)}
       <p class="hint">Dihitung dari daya, suhu masuk dan keluar, serta kapasitas panas dan rapat rata-rata: timbal dan natrium dari korelasi OECD/NEA dan Fink–Leibowitz, air dengan CoolProp. Berat timbal yang besar inilah yang membatasi kecepatannya di teras sekitar 2 m/s.</p></div>`,
    pasang() {
      pasangLapisan($("lapLfr"), REAKTOR.lfr.lapisan);
    },
  };
})();
