/* MSR: (A) potongan teras grafit, (B) daya mengikuti beban lewat umpan balik suhu, (C) tekanan pendingin enam reaktor */
(() => {
  const teras = () => `<svg viewBox="0 0 300 300">${tp("dinding", '<circle cx="150" cy="150" r="147" fill="#94a3b8"/>')}${tp("refl", '<circle cx="150" cy="150" r="141" fill="#3f4650"/>')}${tp("tepi", `<circle cx="150" cy="150" r="108" fill="#ef4444"/><g fill="#78716c">${kisi(108, 88, 11, 7.4)}</g>`)}${tp("graf", `<circle cx="150" cy="150" r="88" fill="#ef4444"/><g fill="#57534e">${kisi(84, 0, 11, 10)}</g>`)}</svg>`;
  /* kotak grafit berjarak p, sisi s, di antara jari-jari r1 dan r0 */
  function kisi(r1, r0, p, s) {
    const isi = [];
    for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) {
      const r = Math.hypot(i * p, j * p);
      if (r < r1 - s / 2 && r >= r0) isi.push(`<rect x="${(150 + i * p - s / 2).toFixed(1)}" y="${(150 + j * p - s / 2).toFixed(1)}" width="${s}" height="${s}"/>`);
    }
    return isi.join("");
  }
  const elemen = () => `<svg viewBox="0 0 300 300">${tp("celah", '<rect width="300" height="300" rx="10" fill="#fb7185"/>')}${tp("graf", [[-62, -62], [150, -62], [-62, 150], [150, 150]].map(([x, y]) => `<rect x="${x + 5}" y="${y + 5}" width="202" height="202" rx="26" fill="#57534e" stroke="#292524" stroke-width="2"/>`).join(""))}${tp("salt", [[44, 44], [256, 44], [44, 256], [256, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="27" fill="#ef4444"/>`).join(""))}</svg>`;

  /* Kinetika titik satu kelompok neutron tunda (lompatan serentak). Angka umpan balik hanya ilustrasi. */
  const ALFA = -3e-5, BETA = 0.0013, LAMDA = 0.08; // per °C; β efektif karena sebagian meluruh di luar teras; per detik
  const KAPASITAS = 48.7 * 3.3 * 1.357; // MJ/°C garam primer
  const DETIK = 600;
  function hitung(tujuan) {
    let C = 1 / LAMDA, T = 0, puncak = 0;
    const dt = 0.1, jejak = [];
    for (let i = 0; i <= DETIK / dt; i++) {
      const t = i * dt, beban = t < 60 ? 1 : t > 120 ? tujuan : 1 + ((tujuan - 1) * (t - 60)) / 60;
      const n = (LAMDA * C) / Math.max(0.05, 1 - (ALFA * T) / BETA);
      C += dt * (n - LAMDA * C);
      T += (dt * 2250 * (n - beban)) / KAPASITAS;
      puncak = Math.max(puncak, T);
      if (i % 20 === 0) jejak.push([t, n, beban]);
    }
    return { jejak, puncak };
  }
  const X0 = 56, X1 = 600, Y0 = 250, Y1 = 20;
  const px = (t) => X0 + (t / DETIK) * (X1 - X0), py = (p) => Y0 - (p / 1.05) * (Y0 - Y1);
  function gambar() {
    const v = +$("ubB").value, { jejak, puncak } = hitung(v / 100);
    const garisData = (k) => jejak.map((a) => `${px(a[0]).toFixed(1)},${py(a[k]).toFixed(1)}`).join(" ");
    $("ubBO").textContent = v + "%";
    $("ubG").innerHTML =
      [0, 25, 50, 75, 100].map((p) => `<path class="kisi" d="M${X0},${py(p / 100)} H${X1}"/><text class="ax" x="${X0 - 8}" y="${py(p / 100) + 4}" text-anchor="end">${p}%</text>`).join("") +
      [0, 2, 4, 6, 8, 10].map((m) => `<text class="ax" x="${px(m * 60)}" y="270" text-anchor="middle">${m}</text>`).join("") +
      `<text class="ax" x="${X1}" y="290" text-anchor="end">menit</text>` +
      `<polyline points="${garisData(2)}" fill="none" stroke="#94a3b8" stroke-width="3" stroke-dasharray="7 6"/><polyline points="${garisData(1)}" fill="none" stroke="#fb923c" stroke-width="3"/>`;
    $("ubT").textContent = "+" + koma(puncak) + " °C";
    $("ubP").textContent = ribuan(22.5 * v) + " MWt";
    $("ubS").innerHTML = v >= 90
      ? "<strong>Hampir tidak terasa</strong>Perubahan kecil diikuti dengan pergeseran suhu di bawah beberapa derajat."
      : v >= 40
        ? "<strong>Daya mengikuti sendiri</strong>Garam memanas sebentar, daya turun, lalu suhu rata-rata kembali ke semula. Batang tidak bergerak."
        : "<strong>Daya sempat bergelombang</strong>Beban turun jauh, jadi daya turun melewati sasaran lalu kembali. Di reaktor nyata, perubahan sebesar ini dibantu batang dan pengaturan pompa.";
  }

  FITUR.msr = {
    html: () =>
      `<div class="box"><h2>Bahan bakar mengalir di sela grafit</h2><p class="hint besar">Kiri: teras dilihat dari atas. Kanan: empat batang grafit diperbesar, garam mengalir di lubang dan celahnya. Garam hanya kritis di sini.</p>
       <div class="tw" id="lapMsr"><figure>${teras()}<figcaption>teras dari atas (jumlah batang disederhanakan)</figcaption></figure><figure>${elemen()}<figcaption>batang grafit dan saluran garam</figcaption></figure>${panelLapisan(REAKTOR.msr.lapisan)}</div></div>
       <div class="box"><h2>Reaktor yang mengikuti beban sendiri</h2><p class="hint besar">Pada menit pertama beban 100%, lalu dalam satu menit berubah ke nilai yang dipilih. Satu-satunya pengendali di simulasi ini adalah suhu garam.</p>
       <div class="sim"><svg id="ubG" viewBox="0 0 620 300" role="img" aria-label="Daya reaktor mengikuti beban"></svg><div class="baca">
       ${baca("ubP", "Beban baru")}${baca("ubT", "Garam memanas paling banyak")}<div class="pesan" id="ubS" aria-live="polite"></div>${geser("ubB", "Beban baru", 10, 100, 5, 50)}</div></div>
       <div class="kunci"><span><i style="background:#fb923c"></i>Daya reaktor</span><span><i style="background:repeating-linear-gradient(90deg,#94a3b8 0 5px,transparent 5px 8px)"></i>Beban (panas yang diambil)</span></div>
       <p class="hint">Model sederhana: satu kelompok neutron tunda, β efektif 0,13%, koefisien suhu garam −3×10⁻⁵ per °C (nilai contoh), kapasitas panas 48,7 m³ garam. Waktu edar garam dan grafit diabaikan.</p></div>
       <div class="box"><h2>Panas tinggi tanpa tekanan tinggi</h2><p class="hint besar">Tekanan pendingin primer dalam MPa. Garam dan natrium tetap cair jauh di atas suhu kerjanya, jadi tidak ada cairan yang berubah menjadi uap bila pipa pecah.</p>
       ${balok([["PWR", 15.5, "15,5"], ["CANDU", 10, "10"], ["BWR", 7.1, "7,1"], ["HTR (helium)", 7, "7"], ["MSR (batas rancangan bejana)", 0.52, "0,52", 1], ["FBR (gas di atas natrium)", 0.054, "0,05"]], 15.5)}</div>`,
    pasang() {
      pasangLapisan($("lapMsr"), REAKTOR.msr.lapisan);
      $("ubB").addEventListener("input", gambar);
      gambar();
    },
  };
})();
