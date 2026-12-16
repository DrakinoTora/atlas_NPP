/* FHR: (A) potongan bola berongga dan butir TRISO, (B) panas per liter tiap pendingin, (C) laju massa dan volume per MW */
(() => {
  const bola = () => {
    const butir = [];
    for (let i = 0; i < 90; i++) {
      const a = i * 2.39996, r = 72 + ((i * 37) % 34);
      butir.push(`<circle cx="${(150 + r * Math.cos(a)).toFixed(1)}" cy="${(150 + r * Math.sin(a)).toFixed(1)}" r="3.2"/>`);
    }
    return `<svg viewBox="0 0 300 300">${tp("kulit", '<circle cx="150" cy="150" r="138" fill="#57534e"/>')}${tp("zona", `<circle cx="150" cy="150" r="114" fill="#292524"/><g fill="#c2410c">${butir.join("")}</g>`)}${tp("inti", '<circle cx="150" cy="150" r="64" fill="#a8a29e"/>')}</svg>`;
  };
  const triso = () =>
    `<svg viewBox="0 0 300 300">${tp("pyc", '<circle cx="150" cy="150" r="130" fill="#94a3b8"/>')}${tp("sic", '<circle cx="150" cy="150" r="114" fill="#e2e8f0"/>')}` +
    `<circle cx="150" cy="150" r="100" fill="#94a3b8"/>${tp("buffer", '<circle cx="150" cy="150" r="88" fill="#44403c"/>')}${tp("kernel", '<circle cx="150" cy="150" r="60" fill="#f97316"/>')}</svg>`;

  FITUR.fhr = {
    html: () =>
      `<div class="box"><h2>Bola yang mengapung, butir yang menahan hasil fisi</h2><p class="hint besar">Kiri: potongan satu bola bahan bakar berongga, seukuran bola golf. Kanan: satu butir TRISO, kurang dari 1 mm, yang tersebar ribuan di dalam bola. Klik bagian gambar.</p>
       <div class="tw" id="lapFhr"><figure>${bola()}<figcaption>bola bahan bakar, dipotong</figcaption></figure><figure>${triso()}<figcaption>butir TRISO, diperbesar</figcaption></figure>${panelLapisan(REAKTOR.fhr.lapisan)}</div>
       <p class="hint">Ukuran tidak berskala. Susunan lapisan TRISO sama dengan bahan bakar HTR.</p></div>
       <div class="box"><h2>Panas per liter seperti air, tanpa tekanan</h2><p class="hint besar">Panas yang dibawa satu meter kubik pendingin untuk tiap kenaikan 1 °C, dalam MJ/m³·K. Flibe sedikit di atas air PWR, padahal air butuh 15,5 MPa dan Flibe hampir tidak bertekanan sama sekali.</p>
       ${balok([["Air PWR, 15,5 MPa", 4.05, "4,0"], ["Flibe, ±0,1 MPa", 4.74, "4,7", 1], ["Timbal, ±0,1 MPa", 1.52, "1,5"], ["Natrium, ±0,1 MPa", 1.07, "1,1"], ["Helium, 7 MPa", 0.02, "0,02"]], 4.74)}
       <p class="hint">Rapat × kapasitas panas pada suhu kerja: Flibe 600 °C (Romatoski & Hu), air 310 °C (CoolProp), timbal 480 °C dan natrium 450 °C (korelasi OECD/NEA dan Fink–Leibowitz), helium 600 °C sebagai gas ideal.</p></div>
       <div class="box"><h2>Pendingin yang dialirkan untuk tiap MW panas</h2><p class="hint besar">FHR dan HTR sama-sama memakai bola TRISO dan grafit. Bedanya ada di pendingin: helium HTR harus dialirkan puluhan kali lebih banyak dalam volume.</p>
       <h3 style="margin:16px 0 8px">Laju massa, kg/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 5.12, "5,1"], ["HTR (HTR-PM)", 0.38, "0,38"], ["FHR (KP-FHR)", 4.19, "4,2", 1]], 5.12)}
       <h3 style="margin:16px 0 8px">Laju volume, liter/s per MWt</h3>
       ${balok([["PWR (Seabrook)", 7.3, "7,3"], ["HTR (HTR-PM)", 88, "88"], ["FHR (KP-FHR)", 2.1, "2,1", 1]], 88)}
       <p class="hint">Dihitung dari daya, suhu masuk dan keluar, serta rapat rata-rata. KP-FHR memakai ±170 MWt per reaktor dan 550 → 650 °C, keduanya belum dicocokkan. Volume yang kecil berarti pipa dan pompa kecil, dan teras yang lebih rapat dayanya daripada HTR.</p></div>`,
    pasang() {
      pasangLapisan($("lapFhr"), REAKTOR.fhr.lapisan);
    },
  };
})();
