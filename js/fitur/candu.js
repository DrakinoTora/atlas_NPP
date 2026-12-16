/* CANDU: (A) potongan kanal, (B) simulasi isi ulang geser 8 bundel, (C) kekuatan piranti reaktivitas */
(() => {
  const potongan = () => {
    const s = 2.12, c = 150; // piksel per mm
    const elemen = [[1, 0], [6, 14.9], [12, 28.75], [18, 43.3]].map(([n, r]) =>
      Array.from({ length: n }, (_, i) => {
        const a = (2 * Math.PI * i) / n + (n === 12 ? Math.PI / 12 : 0);
        return `<circle cx="${(c + r * s * Math.cos(a)).toFixed(1)}" cy="${(c + r * s * Math.sin(a)).toFixed(1)}" r="${6.55 * s}" fill="#c2410c" stroke="#94a3b8" stroke-width="2"/>`;
      }).join("")).join("");
    const bulat = (d, f) => `<circle cx="${c}" cy="${c}" r="${(d / 2) * s}" fill="${f}"/>`;
    return `<svg viewBox="0 0 300 300">${tp("mod", '<rect width="300" height="300" rx="10" fill="#0f766e"/>')}${tp("ct", bulat(131.8, "#cbd5e1"))}${tp("co2", bulat(129, "#fde68a"))}${tp("pt", bulat(111.8, "#64748b"))}${tp("d2o", bulat(103.4, "#ef4444"))}${tp("el37", elemen)}</svg>`;
  };

  /* Model isi ulang. Laju burnup rata-rata = 2.156 MW / (4.560 bundel × 19,2 kgU), profil kosinus aksial. */
  const LAJU = 2156 / (4560 * 0.0192);
  const bentuk = Array.from({ length: 12 }, (_, i) => Math.cos((Math.PI * (i - 5.5)) / 13.4));
  const rata = bentuk.reduce((a, b) => a + b) / 12;
  const laju = bentuk.map((b) => (LAJU * b) / rata);
  const TARGET = 7500, HARI_PER_DETIK = 20;
  let st, timer = null;
  const keluar = () => st.b.slice(4).reduce((a, b) => a + b) / 8;
  const isi = () => {
    st.buang = keluar();
    st.n++;
    st.b = [...Array(8).fill(0), ...st.b.slice(0, 4)];
    st.hari = 0;
  };
  const maju = (h) => {
    st.b = st.b.map((b, i) => b + laju[i] * h);
    st.hari += h;
  };
  const awal = () => {
    st = { b: Array(12).fill(0), hari: 0, n: 0, buang: 0 };
    for (let k = 0; k < 12; k++) { while (keluar() < TARGET) maju(1); isi(); }
    maju(60);
    st.n = 0;
  };
  const ribu = (x) => Math.round(x).toString().replace(/\B(?=(\d{3})+$)/g, ".");
  const warna = (b) => {
    const t = Math.min(1, b / 10000);
    const [p, q, u] = t < 0.55 ? [[254, 243, 199], [245, 158, 11], t / 0.55] : [[245, 158, 11], [120, 53, 15], (t - 0.55) / 0.45];
    return `rgb(${p.map((v, i) => Math.round(v + (q[i] - v) * u)).join()})`;
  };
  function gambar() {
    $("rfK").innerHTML = st.b.map((b, i) => `<div style="background:${warna(b)};color:${b > 7800 ? "#fff" : "#0b1117"}" title="Posisi ${i + 1}: ${ribu(b)} MWd/tU">${ribu(b)}<small>pos. ${i + 1}</small></div>`).join("");
    $("rfH").textContent = Math.round(st.hari) + " hari";
    $("rfB").textContent = ribu(keluar());
    $("rfL").textContent = ribu(st.buang);
    $("rfN").textContent = st.n + " kali";
  }
  function berhenti() {
    clearInterval(timer);
    timer = null;
    if ($("rfPlay")) $("rfPlay").textContent = "▶ Jalankan waktu";
  }
  function pesan(awalBuang) {
    const b = awalBuang;
    $("rfS").textContent = b < 6000
      ? `Terlalu cepat: bundel keluar rata-rata baru ${ribu(b)} MWd/tU, jadi uraniumnya terbuang sebelum habis terpakai.`
      : b > 9000
        ? `Terlalu lama: burnup ${ribu(b)} MWd/tU. Di teras nyata, kanal ini sudah menyerap neutron lebih banyak daripada yang dihasilkannya dan menurunkan reaktivitas teras.`
        : `Pas: bundel keluar rata-rata ${ribu(b)} MWd/tU, dekat nilai rancangan ±7.500.`;
  }

  const WARNA_FUNGSI = { padam: "#8b5cf6", kendali: "#2a8bd6", kecelakaan: "#e0484d" };
  const batang = () => REAKTOR.candu.reaktivitas.map(([nama, v, f]) => {
    const lebar = (Math.abs(v) / 400) * 100; // skala −320 … +80 mk, nol di 80%
    const gaya = v < 0 ? `right:20%;width:${lebar}%;border-radius:4px 0 0 4px` : `left:80%;width:${lebar}%;border-radius:0 4px 4px 0`;
    const nilai = (v < 0 ? "−" : "+") + String(Math.abs(v)).replace(".", ",") + " mk";
    const teksnya = f === "kecelakaan" ? "+15 s.d. +20 mk" : nama.includes("gadolinium") ? "lebih dari −300 mk" : nilai;
    const pos = v < -200 ? `left:calc(${80 - lebar}% + 10px)` : v < 0 ? `right:calc(${20 + lebar}% + 8px)` : `left:calc(${80 + lebar}% + 8px)`;
    return `<div class="br" title="${nama}: ${teksnya}"><span>${nama}</span><div class="jalur"><i style="${gaya};background:${WARNA_FUNGSI[f]}"></i><b class="${v > 0 ? "plus" : ""}" style="${pos}">${teksnya}</b></div></div>`;
  }).join("");

  FITUR.candu = {
    html: () =>
      `<div class="box"><h2>Isi ulang tanpa mematikan reaktor</h2><p class="hint besar">Satu kanal dengan 12 bundel. Mesin kiri mendorong 8 bundel baru; 8 bundel di sisi kanan keluar dan 4 bundel kiri bergeser ke posisi 9–12. Angka di tiap bundel adalah burnup dalam MWd/tU.</p>
       <div class="kanal12" id="rfK"></div><div class="ujung"><span>masuk: 8 bundel baru →</span><span>→ keluar: 8 bundel bekas</span></div>
       <div class="skala"></div><div class="ujung"><span>0 (segar)</span><span>5.000</span><span>10.000 MWd/tU</span></div>
       <div class="baca datar">${baca("rfH", "Sejak isi ulang terakhir")}${baca("rfB", "Burnup 8 bundel berikutnya yang keluar")}${baca("rfL", "Burnup buangan terakhir")}${baca("rfN", "Isi ulang di simulasi ini")}</div>
       <div class="row" style="margin-top:14px;max-width:520px"><button id="rfPlay">▶ Jalankan waktu</button><button id="rfIsi">Isi ulang sekarang</button></div>
       <p id="rfS" style="min-height:3em;max-width:80ch;margin:12px 0 0">Jalankan waktu: kanal diisi ulang otomatis saat burnup buangan mencapai 7.500 MWd/tU. Atau tentukan sendiri kapan mengisi.</p>
       <p class="hint">Simulasi sederhana: satu kanal berdaya rata-rata, profil daya kosinus, satuan waktu hari daya penuh. Setiap bundel 19,2 kgU.</p></div>
       <div class="box"><h2>Batas tekanan ada di setiap kanal</h2><p class="hint besar">Potongan satu dari 380 kanal. Kontras suhunya besar: pendingin sekitar 300 °C di dalam, moderator di bawah 100 °C hanya beberapa sentimeter di luarnya.</p>
       <div class="tw satu" id="lapCandu"><figure>${potongan()}<figcaption>potongan melintang kanal, sesuai skala</figcaption></figure>${panelLapisan(REAKTOR.candu.lapisan)}</div></div>
       <div class="box"><h2>Pemadam jauh lebih kuat daripada void positif</h2><p class="hint besar">Reaktivitas tiap piranti dalam mk (1 mk = 0,001 Δk/k). Void penuh menambah 15–20 mk; masing-masing sistem padam sanggup mengimbanginya sendirian.</p>
       <div class="batang2">${batang()}</div>
       <div class="kunci"><span><i style="background:${WARNA_FUNGSI.padam}"></i>Sistem padam</span><span><i style="background:${WARNA_FUNGSI.kendali}"></i>Kendali harian</span><span><i style="background:${WARNA_FUNGSI.kecelakaan}"></i>Akibat kecelakaan</span></div></div>`,
    pasang() {
      pasangLapisan($("lapCandu"), REAKTOR.candu.lapisan);
      awal();
      gambar();
      $("rfIsi").addEventListener("click", () => { const b = keluar(); isi(); gambar(); pesan(b); });
      $("rfPlay").addEventListener("click", () => {
        if (timer) return berhenti();
        $("rfPlay").textContent = "⏸ Jeda";
        timer = setInterval(() => {
          maju(HARI_PER_DETIK / 5);
          if (keluar() >= TARGET) { const b = keluar(); isi(); pesan(b); }
          gambar();
        }, 200);
      });
    },
    lepas: berhenti,
  };
})();
