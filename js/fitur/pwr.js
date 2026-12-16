/* PWR: (A) perangkat bahan bakar 17×17, (B) simulasi tekanan dan titik didih */
(() => {
  const PEMANDU = new Set(["2,5","2,8","2,11","3,3","3,13","5,2","5,5","5,8","5,11","5,14","8,2","8,5","8,11","8,14","11,2","11,5","11,8","11,11","11,14","13,3","13,13","14,5","14,8","14,11"]);
  const perangkat = () => {
    let rod = "", gt = "", it = "";
    for (let b = 0; b < 17; b++) for (let k = 0; k < 17; k++) {
      const x = 17 + k * 16, y = 17 + b * 16, kunci = `${b},${k}`;
      if (kunci === "8,8") it += `<circle cx="${x}" cy="${y}" r="7" fill="#0b1117" stroke="#facc15" stroke-width="2.5"/>`;
      else if (PEMANDU.has(kunci)) gt += `<circle cx="${x}" cy="${y}" r="7" fill="#0b1117" stroke="#60a5fa" stroke-width="2.5"/>`;
      else rod += `<circle cx="${x}" cy="${y}" r="6" fill="#c2410c" stroke="#94a3b8"/>`;
    }
    return `<svg viewBox="0 0 290 290">${tp("fa", '<rect x="2" y="2" width="286" height="286" rx="6" fill="#16314f" stroke="#94a3b8" stroke-width="2"/>')}${tp("rod", rod)}${tp("gt", gt)}${tp("it", it)}</svg>`;
  };
  const sel = () =>
    `<svg viewBox="0 0 290 290">${tp("mod", '<rect x="2" y="2" width="286" height="286" rx="6" fill="#1d4ed8"/>')}${tp("clad", '<circle cx="145" cy="145" r="108" fill="#94a3b8"/>')}${tp("gap", '<circle cx="145" cy="145" r="95" fill="#f8fafc"/>')}${tp("pel", '<circle cx="145" cy="145" r="89" fill="#c2410c"/><path d="M145,145 L95,88 M145,145 L212,120 M145,145 L120,220" stroke="#7c2d12" stroke-width="2"/>')}</svg>`;

  /* Tekanan (MPa) → suhu jenuh air (°C), tabel uap */
  const TS = [[7,285.83],[8,295.01],[9,303.35],[10,311.0],[11,318.08],[12,324.68],[13,330.85],[14,336.67],[15,342.16],[16,347.36],[17,352.29]];
  const T_PANAS = 326.8, T_DINGIN = 293.1;
  const tsat = (p) => {
    const i = Math.min(TS.length - 2, Math.max(0, Math.floor(p) - 7));
    return TS[i][1] + (p - TS[i][0]) * (TS[i + 1][1] - TS[i][1]);
  };
  const X = (p) => 60 + (p - 7) * 56, Y = (t) => 340 - (t - 280) * 4;
  const status = (p) => {
    const m = tsat(p) - T_PANAS;
    if (m < 0) return ["Kaki panas mendidih", "Tekanan terlalu rendah. Uap terbentuk di luar pressurizer, pompa bisa bergetar, dan level pressurizer tidak lagi menunjukkan isi reaktor. Ini yang terjadi di TMI-2."];
    if (p < 13) return ["Trip dan injeksi keselamatan", "Reaktor sudah trip karena tekanan rendah dan ECCS tekanan tinggi menyala. Margin sebelum mendidih tinggal sedikit."];
    if (p < 15.2) return ["Pemanas menyala", "Pemanas listrik di dasar pressurizer menguapkan air untuk menaikkan tekanan kembali."];
    if (p <= 15.7) return ["Operasi normal", "Air pressurizer dijaga jenuh. Air di kaki panas tetap cair dengan margin sekitar 18 °C."];
    if (p < 16.2) return ["Semprotan menyala", "Air dari kaki dingin disemprotkan ke ruang uap. Sebagian uap mengembun dan tekanan turun."];
    return ["Katup pelepas membuka", "PORV membuang uap untuk menurunkan tekanan. Bila masih naik, katup pengaman membuka pada sekitar 17,2 MPa."];
  };

  FITUR.pwr = {
    html: () =>
      `<div class="box"><h2>Di dalam perangkat bahan bakar</h2><p class="hint besar">Kiri: satu dari 193 perangkat dilihat dari atas. Tengah: potongan satu batang; celah helium dipertebal agar terlihat.</p>
       <div class="tw" id="lapPwr"><figure>${perangkat()}<figcaption>perangkat 17×17, lebar 21,4 cm</figcaption></figure><figure>${sel()}<figcaption>potongan satu batang, Ø 9,5 mm</figcaption></figure>${panelLapisan(REAKTOR.pwr.lapisan)}</div></div>
       <div class="box"><h2>Mengapa tekanannya harus 15,5 MPa?</h2><p class="hint besar">Geser tekanan primer. Selama garis kaki panas berada di bawah kurva didih, air tetap cair.</p>
       <div class="sim"><svg viewBox="0 0 660 400" id="pzPlot" role="img" aria-label="Kurva titik didih air terhadap tekanan, dibandingkan suhu kaki panas PWR">
         ${[280, 300, 320, 340, 360].map((t) => `<path class="kisi" d="M60,${Y(t)} H620"/><text class="ax" x="52" y="${Y(t) + 4}" text-anchor="end">${t}</text>`).join("")}
         ${[7, 9, 11, 13, 15, 17].map((p) => `<text class="ax" x="${X(p)}" y="362" text-anchor="middle">${p}</text>`).join("")}
         <path class="sumbu" d="M60,340 H620"/><text class="ax" x="340" y="388" text-anchor="middle">Tekanan primer (MPa)</text><text class="ax" x="60" y="12" text-anchor="middle">°C</text>
         <path d="M${TS.map((a) => `${X(a[0])},${Y(a[1])}`).join(" L")} V340 H60 Z" fill="#3b82f6" opacity=".13"/>
         <path d="M${TS.map((a) => `${X(a[0])},${Y(a[1])}`).join(" L")}" fill="none" stroke="#e6edf3" stroke-width="2"/>
         <text x="140" y="${Y(326)}" class="lbl" text-anchor="middle" dy="-40">uap</text><text x="470" y="${Y(306)}" class="lbl" text-anchor="middle">cair</text><text x="${X(16.2)}" y="${Y(354)}" class="lbl" text-anchor="end">kurva didih</text>
         <path d="M60,${Y(T_PANAS)} H620" stroke="#ef4444" stroke-width="2"/><text x="612" y="${Y(T_PANAS) + 18}" text-anchor="end" class="lbl">kaki panas 327 °C</text>
         <path d="M60,${Y(T_DINGIN)} H620" stroke="#38bdf8" stroke-width="2"/><text x="612" y="${Y(T_DINGIN) + 18}" text-anchor="end" class="lbl">kaki dingin 293 °C</text>
         <path id="pzGaris" stroke="#facc15" stroke-width="2" stroke-dasharray="4 4"/><circle id="pzTitik" r="7" fill="#facc15" stroke="#111a23" stroke-width="2"/></svg>
         <div><label class="geser">Tekanan primer <output id="pzP"></output><input type="range" id="pzR" min="7" max="17" step="0.1" value="15.5"></label>
         <div class="baca">${baca("pzT", "Air mendidih pada")}${baca("pzM", "Margin kaki panas")}<div class="pesan" id="pzS"></div></div></div></div>
         <p class="hint">Suhu jenuh dari tabel uap. Batas pemanas, semprotan, trip, dan katup adalah nilai khas PWR Westinghouse, dibulatkan. Suhu teras dianggap tetap saat tekanan diubah.</p></div>`,
    pasang(root) {
      pasangLapisan($("lapPwr"), REAKTOR.pwr.lapisan);
      const r = $("pzR");
      const perbarui = () => {
        const p = +r.value, t = tsat(p), m = t - T_PANAS, s = status(p);
        $("pzP").textContent = koma(p) + " MPa";
        $("pzT").textContent = koma(t) + " °C";
        $("pzM").textContent = (m < 0 ? "−" : "+") + koma(Math.abs(m)) + " °C";
        $("pzS").innerHTML = `<strong>${s[0]}</strong>${s[1]}`;
        $("pzGaris").setAttribute("d", `M${X(p)},340 V${Y(t)}`);
        $("pzTitik").setAttribute("cx", X(p));
        $("pzTitik").setAttribute("cy", Y(t));
      };
      r.addEventListener("input", perbarui);
      /* menunjuk grafik = menggeser tekanan */
      $("pzPlot").addEventListener("pointermove", (e) => {
        if (!e.buttons && e.pointerType !== "mouse") return;
        const k = $("pzPlot").getScreenCTM();
        const p = (e.clientX - k.e) / k.a;
        if (p < 60 || p > 620) return;
        r.value = 7 + (p - 60) / 56;
        perbarui();
      });
      perbarui();
    },
  };
})();
