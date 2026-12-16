/* HTR: (A) potongan bola dan butir TRISO, (B) panas peluruhan melawan RCCS, (C) suhu keluar enam reaktor */
(() => {
  const bola = () => {
    const butir = [];
    for (let i = 0; i < 260; i++) { // sebaran spiral supaya merata tanpa acak
      const r = 112 * Math.sqrt((i + 0.5) / 260), a = i * 2.39996;
      butir.push(`<circle cx="${(150 + r * Math.cos(a)).toFixed(1)}" cy="${(150 + r * Math.sin(a)).toFixed(1)}" r="2.6"/>`);
    }
    return `<svg viewBox="0 0 300 300">${tp("kulit", '<circle cx="150" cy="150" r="144" fill="#475569"/>')}${tp("matriks", `<circle cx="150" cy="150" r="120" fill="#57534e"/><g fill="#fb923c">${butir.join("")}</g>`)}</svg>`;
  };
  const triso = () => {
    const s = 290; // piksel per mm, jari-jari kumulatif dalam mm
    const l = [["opyc", 0.46, "#44403c"], ["sic", 0.42, "#22d3ee"], ["ipyc", 0.385, "#57534e"], ["buffer", 0.345, "#a8a29e"], ["kern", 0.25, "#c2410c"]];
    return `<svg viewBox="0 0 300 300">${l.map(([id, r, w]) => tp(id, `<circle cx="150" cy="150" r="${(r * s).toFixed(1)}" fill="${w}" stroke="#0b1117"/>`)).join("")}</svg>`;
  };

  const RCCS = 1.2, X0 = 60, X1 = 600, Y0 = 250, Y1 = 20, MAKS = 8;
  const px = (jam) => X0 + ((Math.log10(jam) + 1) / 4) * (X1 - X0); // 0,1 sampai 1.000 jam
  const py = (mw) => Y0 - (Math.min(mw, MAKS) / MAKS) * (Y0 - Y1);
  const seimbang = (P) => { // waktu saat peluruhan = RCCS, dan panas yang menumpuk sampai saat itu
    let t = 1, e = 0;
    while (peluruhan(P, t) > RCCS) { const dt = Math.max(1, t * 0.01); e += (peluruhan(P, t + dt / 2) - RCCS) * dt; t += dt; }
    return { jam: t / 3600, gj: e / 1000 };
  };
  const acuan = seimbang(250).gj;
  function gambar() {
    const P = +$("hpP").value, s = seimbang(P);
    const titik = Array.from({ length: 81 }, (_, i) => 10 ** (-1 + i / 20));
    const kurva = titik.map((j) => `${px(j).toFixed(1)},${py(peluruhan(P, j * 3600)).toFixed(1)}`);
    const lebih = titik.filter((j) => j < s.jam).map((j) => `${px(j).toFixed(1)},${py(peluruhan(P, j * 3600)).toFixed(1)}`);
    $("hpPO").textContent = P + " MWt";
    $("hpG").innerHTML =
      [0, 2, 4, 6, 8].map((v) => `<path class="kisi" d="M${X0},${py(v)} H${X1}"/><text class="ax" x="${X0 - 8}" y="${py(v) + 4}" text-anchor="end">${v}</text>`).join("") +
      [[0.1, "0,1"], [1, "1"], [10, "10"], [100, "100"], [1000, "1.000"]].map(([v, t]) => `<text class="ax" x="${px(v)}" y="270" text-anchor="middle">${t}</text>`).join("") +
      `<text class="ax" x="${X1}" y="290" text-anchor="end">jam setelah padam (skala log)</text><text class="ax" x="${X0}" y="12">MW</text>` +
      (lebih.length ? `<path d="M${px(0.1)},${py(RCCS)} L${lebih.join(" L")} L${px(s.jam)},${py(RCCS)} Z" fill="#f97316" opacity=".28"/>` : "") +
      `<path d="M${X0},${py(RCCS)} H${X1}" stroke="#a78bfa" stroke-width="3" stroke-dasharray="7 5"/><polyline points="${kurva.join(" ")}" fill="none" stroke="#fb923c" stroke-width="3"/>` +
      `<circle cx="${px(s.jam)}" cy="${py(RCCS)}" r="6" fill="#fff" stroke="#0b1117" stroke-width="2"/>` +
      teks(X1, py(RCCS) - 8, "dibuang RCCS 1,2 MW", "end") + teks(px(0.35), py(Math.min(7.2, peluruhan(P, 1260))) - 12, "panas peluruhan");
    $("hpT").textContent = s.jam < 72 ? koma(s.jam, 0) + " jam" : koma(s.jam / 24) + " hari";
    $("hpE").textContent = ribuan(s.gj) + " GJ";
    $("hpK").textContent = koma(s.gj / acuan) + " kali";
    $("hpS").innerHTML = P < 250
      ? "<strong>Lebih dingin, tetapi lebih mahal per MW</strong>Panas yang menumpuk sedikit. Bejananya tetap sebesar ini, jadi biaya tiap megawatt naik."
      : P === 250
        ? "<strong>Rancangan HTR-PM</strong>Titik seimbang hitungan ini jatuh di sekitar 24 jam, cocok dengan puncak suhu 20–30 jam pada analisis rinci (±1.493 °C)."
        : "<strong>Panas menumpuk terlalu banyak</strong>Dengan bejana yang sama, suhu bahan bakar akan melampaui puncak 1.493 °C milik HTR-PM dan mendekati atau melewati batas 1.620 °C. Karena itu daya ditambah dengan menambah modul.";
  }

  FITUR.htr = {
    html: () =>
      `<div class="box"><h2>Bejana tekan sekecil biji pasir</h2><p class="hint besar">Kiri: satu bola Ø 60 mm. Kanan: satu dari ±12.000 butir TRISO di dalamnya, diameter sekitar 0,9 mm. Produk fisi ditahan di sini, bukan di gedung.</p>
       <div class="tw" id="lapHtr"><figure>${bola()}<figcaption>potongan satu bola bahan bakar</figcaption></figure><figure>${triso()}<figcaption>potongan satu butir TRISO, sesuai skala</figcaption></figure>${panelLapisan(REAKTOR.htr.lapisan)}</div></div>
       <div class="box"><h2>Mengapa satu modul hanya 250 MWt</h2><p class="hint besar">Setelah helium hilang, panas hanya keluar lewat dinding. Daerah oranye adalah panas yang belum sempat keluar dan harus disimpan grafit. Geser daya modul, dengan bejana dan RCCS yang sama.</p>
       <div class="sim"><svg id="hpG" viewBox="0 0 620 300" role="img" aria-label="Panas peluruhan dibanding kemampuan RCCS"></svg><div class="baca">
       ${baca("hpT", "Panas masuk = keluar setelah")}${baca("hpE", "Panas menumpuk")}${baca("hpK", "Dibanding HTR-PM")}<div class="pesan" id="hpS" aria-live="polite"></div>${geser("hpP", "Daya satu modul", 150, 600, 10, 250)}</div></div>
       <p class="hint">Hitungan sederhana: rumus Way–Wigner setelah 1.000 hari operasi, RCCS dianggap tetap 1,2 MW. Suhu tidak dihitung.</p></div>
       <div class="box"><h2>Suhu keluar menentukan kegunaan panasnya</h2><p class="hint besar">Suhu pendingin saat keluar teras. Di atas ±500 °C reaktor bisa menghasilkan uap setara PLTU modern. HTR yang lebih panas lagi ditargetkan untuk hidrogen dan industri kimia.</p>
       ${balok([["HTR (HTR-PM)", 750, "750 °C", 1], ["MSR (rancangan MSBR)", 704, "704 °C"], ["FBR (BN-800)", 547, "547 °C"], ["PWR", 327, "327 °C"], ["CANDU", 310, "310 °C"], ["BWR", 286, "286 °C"]], 750)}</div>`,
    pasang() {
      pasangLapisan($("lapHtr"), REAKTOR.htr.lapisan);
      $("hpP").addEventListener("input", gambar);
      gambar();
    },
  };
})();
