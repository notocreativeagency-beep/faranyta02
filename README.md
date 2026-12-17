# Website Faranyta Indonesia - Versi 2 (Sage, Biru Kabut, dan Emas)

Website statis: HTML, CSS, JavaScript. Tanpa server dan tanpa proses build.

## Struktur
```
index.html            kerangka halaman, SEO, header (menu)
css/style.css         struktur dan tampilan (komentar per bagian)
css/theme-sage.css   warna, huruf, bentuk daun
js/data.js            SEMUA ISI: nomor WA, alamat, produk, artikel, teks
js/script.js          logika: halaman, keranjang, checkout WhatsApp, footer
assets/               logo dan foto produk
```

## Yang paling sering diedit
| Mau ubah | File | Bagian |
|---|---|---|
| Nomor WA, alamat, email, jam buka | js/data.js | `KONFIG` |
| Produk, harga, ukuran, foto | js/data.js | `PRODUK` |
| Artikel SEO | js/data.js | `ARTIKEL` |
| Warna dan huruf | css/theme-sage.css | `:root` |
| Alamat untuk Google (SEO) | index.html | blok `ld+json` |

## Produk
- Dua produk pertama (Gamis Sulam Hitam dan One Set Tunik Hitam) memakai foto dan spesifikasi asli. Nama, harga, dan ukurannya masih contoh.
- Enam produk lain adalah dummy tanpa foto. Ganti atau hapus di `PRODUK`.

## Menambah produk dengan foto
1. Simpan foto di `assets/` (rasio mendekati 4:5, di bawah 200 KB).
2. Salin satu blok produk di `PRODUK`, ubah `id`, nama, harga, deskripsi, lalu tambahkan `foto: "assets/nama-file.jpg",`.
3. Tambahkan `spesifikasi` bila perlu (lihat contoh produk pertama).

## Peta tertanam
Di `js/script.js` fungsi `renderFooter`, ganti blok `<div class="map">...</div>` dengan iframe embed Google Maps.

## Online lewat GitHub Pages
Upload semua isi folder ke repo public, lalu Settings, Pages, Deploy from a branch, `main`, `/ (root)`.

## Catatan
- Pesanan dikirim lewat WhatsApp, belum ada pembayaran otomatis.
- Ganti semua data contoh (alamat, nomor, harga, kebijakan tukar ukuran) sebelum dipublikasikan.
