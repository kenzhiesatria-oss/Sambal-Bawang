# SAMBEL BAWANG — WEBSITE V5

Website edukasi proyek sekolah:
**Budidaya Tanaman Cabai melalui Media Galon Bekas**

## Isi folder
- `index.html` — struktur dan isi website
- `style.css` — desain, warna, layout, dan responsif
- `script.js` — interaksi, menu, animasi, dan jurnal pengamatan
- `assets/` — tempat menyimpan foto kegiatan kelompok

## Cara menjalankan
1. Ekstrak ZIP.
2. Buka folder `Sambel_Bawang_V5`.
3. Buka `index.html` menggunakan browser.
4. Pastikan koneksi internet tersedia untuk memuat font Google Fonts. Website tetap bisa dibuka tanpa font tersebut.

## Cara mengganti dokumentasi
Kotak dokumentasi saat ini adalah placeholder. Untuk menggantinya:
1. Simpan foto kegiatan di folder `assets`.
2. Edit bagian `gallery-placeholder` di `index.html`.
3. Ganti kotak placeholder dengan tag gambar, contoh:

   `<img src="assets/foto-penanaman.jpg" alt="Proses penanaman cabai">`

4. Tambahkan CSS agar gambar tampil rapi:

   `.gallery-card img { width:100%; height:160px; object-fit:cover; display:block; }`

## Identitas anggota
Nama anggota sudah dimasukkan di halaman identitas kelompok. Daftar dapat dibuka dan ditutup melalui tombol "Lihat 7 Anggota".

## Jurnal pengamatan
Jurnal menyimpan catatan di localStorage browser perangkat yang digunakan. Catatan tidak otomatis tersinkron ke perangkat anggota lain.

## Catatan keselamatan
- Gunakan galon yang bersih dan bukan bekas bahan kimia.
- Minta pendampingan orang dewasa saat memotong atau melubangi galon.
- Rapikan tepi plastik agar tidak tajam.
- Sediakan drainase agar air tidak menggenang.
- Isi jurnal berdasarkan hasil pengamatan nyata kelompok.

© Sambel Bawang — Chili Growing Project
