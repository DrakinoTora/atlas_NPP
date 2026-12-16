/* FBR: (A) potongan perangkat dan pin, (B) neraca neutron untuk pembiakan, (C) daya hantar panas pendingin */
(() => {
  const HEKS = (c, r) => Array.from({ length: 6 }, (_, i) => `${(c + r * Math.cos((i * Math.PI) / 3)).toFixed(1)},${(c + r * Math.sin((i * Math.PI) / 3)).toFixed(1)}`).join(" ");
  const perangkat = () => {
    const p = 20.4, pin = []; // 127 pin = 6 cincin heksagonal
    for (let q = -6; q <= 6; q++) for (let r = Math.max(-6, -q - 6); r <= Math.min(6, -q + 6); r++)
      pin.push([150 + p * (r + q / 2), 150 + p * 0.866 * q]);
    return `<svg viewBox="0 0 300 300">${tp("duct", `<polygon points="${HEKS(150, 148)}" fill="#94a3b8"/>`)}${tp("na", `<polygon points="${HEKS(150, 141)}" fill="#f59e0b"/>`)}` +
      tp("clad", `<g fill="#c2410c" stroke="#475569" stroke-width="2">${pin.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8.2"/>`).join("")}</g>`) + "</svg>";
  };
  const pinBesar = () => `<svg viewBox="0 0 300 300">${tp("na", '<rect width="300" height="300" rx="10" fill="#f59e0b"/>')}${tp("kawat", '<circle cx="246" cy="60" r="19" fill="#e5e7eb" stroke="#0b1117"/>')}${tp("clad", '<circle cx="138" cy="162" r="124" fill="#64748b"/>')}${tp("sela", '<circle cx="138" cy="162" r="109" fill="#fde68a"/>')}${tp("mox", '<circle cx="138" cy="162" r="105" fill="#c2410c"/>')}${tp("lubang", '<circle cx="138" cy="162" r="27" fill="#0b1117"/>')}</svg>`;

  /* η = neutron baru per neutron yang diserap bahan fisil (nilai buku teks); bonus = fisi cepat U-238 */
  const JENIS = [
    ["Pu-239, neutron cepat", 2.45, 0.25, 0.66],
    ["Pu-239, neutron lambat", 2.11, 0.05, 0.6],
    ["U-235, neutron lambat", 2.07, 0.05, 0.52],
    ["U-233, neutron lambat", 2.29, 0, 0.23],
  ];
  let pilih = 0;
  function gambar() {
    const [nama, eta, bonus] = JENIS[pilih], hilang = +$("nbH").value / 100;
    const total = eta + bonus, sisa = Math.max(0, total - 1 - hilang), S = 540 / 2.8, X = 40;
    $("nbHO").textContent = koma(hilang, 2);
    const ruas = (x, w, y, warna, t) => `<rect x="${X + x * S}" y="${y}" width="${Math.max(0, w * S - 2)}" height="54" fill="${warna}"/>` +
      (w > 0.28 ? `<text x="${X + (x + w / 2) * S}" y="${y + 33}" text-anchor="middle" style="fill:#0b1117;font-weight:600">${t}</text>` : "");
    $("nbG").innerHTML =
      teks(X, 34, "Neutron baru dari 1 neutron yang diserap bahan fisil") + ruas(0, eta, 46, "#fbbf24", koma(eta, 2)) + ruas(eta, bonus, 46, "#fde68a", "") +
      (bonus > 0.1 ? teks(X + total * S, 118, "+ fisi U-238", "end", "font-size:13px") : "") +
      teks(X, 148, "Ke mana perginya") + ruas(0, 1, 160, "#7dd3fc", "1 untuk reaksi berantai") + ruas(1, Math.min(hilang, total - 1), 160, "#94a3b8", "hilang") + ruas(1 + hilang, sisa, 160, sisa >= 1 ? "#5eead4" : "#fca5a5", "membiakkan") +
      `<path d="M${X + (1 + hilang) * S},230 V242 H${Math.min(590, X + (2 + hilang) * S)} V230" fill="none" stroke="#e6edf3" stroke-width="2"/>` + teks(Math.min(588, X + (1.5 + hilang) * S), 262, "butuh 1 supaya impas", "middle");
    $("nbR").textContent = koma(sisa, 2);
    $("nbT").textContent = koma(total, 2);
    $("nbS").innerHTML = sisa >= 1
      ? `<strong>Membiak</strong>Setiap inti fisil yang habis diganti ${koma(sisa, 2)} inti baru. ${pilih === 0 && Math.abs(hilang - 0.66) < 0.005 ? "BN-800 berada di titik ini: rasio pembiakan 1,04." : ""}`
      : `<strong>Tidak membiak</strong>Hanya ${koma(sisa, 2)} inti fisil baru untuk setiap inti yang habis. ${pilih === 2 ? "PWR berada di sekitar 0,6: tetap membuat plutonium, tetapi tidak cukup untuk mengganti U-235." : "Bahan bakar fisil harus ditambah dari luar."}`;
    document.querySelectorAll("#nbJ button").forEach((b, i) => b.classList.toggle("on", i === pilih));
  }

  FITUR.fbr = {
    html: () =>
      `<div class="box"><h2>Pin setipis pensil, rapat satu sama lain</h2><p class="hint besar">Kiri: satu dari 565 perangkat dengan 127 pin. Kanan: satu pin diperbesar. Tidak ada moderator di antaranya, hanya natrium.</p>
       <div class="tw" id="lapFbr"><figure>${perangkat()}<figcaption>potongan perangkat heksagonal</figcaption></figure><figure>${pinBesar()}<figcaption>potongan satu pin (tebal celah diperbesar)</figcaption></figure>${panelLapisan(REAKTOR.fbr.lapisan)}</div></div>
       <div class="box"><h2>Mengapa harus neutron cepat</h2><p class="hint besar">Satu neutron dibutuhkan untuk fisi berikutnya dan satu lagi untuk membuat inti fisil pengganti. Sisanya boleh hilang. Pilih bahan fisil, lalu geser jumlah neutron yang hilang.</p>
       <div class="row" id="nbJ" style="flex-wrap:wrap;margin-top:14px">${JENIS.map((j) => `<button style="flex:1 1 200px">${j[0]}</button>`).join("")}</div>
       <div class="sim"><svg id="nbG" viewBox="0 0 620 280" role="img" aria-label="Neraca neutron"></svg><div class="baca">
       ${baca("nbT", "Neutron yang tersedia")}${baca("nbR", "Rasio pembiakan")}<div class="pesan" id="nbS" aria-live="polite"></div>${geser("nbH", "Neutron yang hilang (bocor, diserap baja)", 10, 120, 1, 66)}</div></div>
       <p class="hint">Neraca sederhana dengan nilai η buku teks. Neutron hilang untuk tiap pilihan adalah perkiraan yang dipaskan ke rasio konversi khas reaktornya.</p></div>
       <div class="box"><h2>Natrium menghantarkan panas 100 kali lebih baik daripada air</h2><p class="hint besar">Daya hantar panas pada suhu kerja, W/m·K. Ini yang membuat densitas daya 450 kW/L bisa didinginkan tanpa tekanan tinggi.</p>
       ${balok([["Natrium, 450 °C", 67, "67", 1], ["Garam FLiBe, 650 °C", 1.1, "1,1"], ["Air, 310 °C 15,5 MPa", 0.54, "0,54"], ["Helium, 500 °C", 0.3, "0,30"]], 67)}
       <p class="hint">Imbalannya: natrium terbakar di udara, bereaksi keras dengan air, tidak tembus pandang, dan membeku di 98 °C.</p></div>`,
    pasang() {
      pilih = 0;
      pasangLapisan($("lapFbr"), REAKTOR.fbr.lapisan);
      $("nbH").addEventListener("input", gambar);
      $("nbJ").addEventListener("click", (e) => {
        const i = [...$("nbJ").children].indexOf(e.target.closest("button"));
        if (i < 0) return;
        pilih = i;
        $("nbH").value = Math.round(JENIS[i][3] * 100);
        gambar();
      });
      gambar();
    },
  };
})();
