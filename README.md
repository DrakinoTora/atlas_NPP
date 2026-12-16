# Nuclear Power Plant Atlas

Satu halaman interaktif (HTML + CSS + JavaScript biasa, tanpa framework) yang mencakup sepuluh tipe reaktor: empat berpendingin air, dua berpendingin helium, serta berpendingin natrium, timbal, garam cair, dan garam fluorida.

Halaman awal berisi pohon klasifikasi 41 tipe dan varian reaktor fisi yang bisa diciutkan, bercabang menurut pendinginnya lebih dulu. Klik sebuah tipe untuk melihat ringkasannya; centang untuk menambahkannya sebagai kolom di perbandingan di bawah. Perbandingan berisi tabel sederhana (pendingin, moderator, bahan bakar, neutron, uap, kehilangan pendinginan) untuk semua tipe, dan tabel angka yang terlipat untuk sepuluh tipe yang punya dashboard. Tipe lain untuk sementara membuka halaman kosong.

## Membuka dashboard

Klik dua kali `index.html` (disarankan Chrome atau Edge). Tidak perlu instalasi, server, atau internet; tanpa internet, huruf IBM Plex diganti huruf bawaan sistem.

- Tautan langsung: `index.html#pwr`, `index.html#bwr`, `index.html#candu`, `index.html#htr`, `index.html#fbr`, `index.html#msr`, `index.html#scwr`, `index.html#lfr`, `index.html#fhr`, `index.html#gfr`
- Tautan langsung ke satu sistem: `index.html#pwr/prz`, `index.html#bwr/eccs`, `index.html#candu/lzc`, `index.html#msr/kuras` (alamat ikut berubah saat Anda memilih tab)
- `←` `→` berpindah antarkomponen, `Esc` kembali ke pohon
- *Tur otomatis* berpindah komponen tiap 7 detik; *Layar penuh* untuk layar penuh.

## Clone dari GitHub

```
git clone https://github.com/DrakinoTora/atlas_NPP.git
cd atlas_NPP
```

Lalu buka `index.html` dengan klik dua kali, atau dari terminal:

- Windows: `start index.html`
- macOS: `open index.html`
- Linux: `xdg-open index.html`

Untuk mengambil versi terbaru: jalankan `git pull` di dalam folder itu.

Tanpa Git: di halaman repositori pilih **Code**, lalu **Download ZIP**, ekstrak, dan buka `index.html`.

Tidak ada langkah instalasi atau build. Bila sebuah browser menolak membuka dari `file://`, jalankan server lokal di dalam folder, misalnya `python -m http.server 8000`, lalu buka `http://localhost:8000`.
