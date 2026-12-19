# BelajarPas: Landing Page

Halaman Landing pages untuk BelajarPas, kuis singkat gaya belajar (visual, auditori, kinestetik) untuk pelajar dan mahasiswa. Tujuannya, pengunjung menekan tombol "Mulai Kuis" dan masuk ke aplikasi kuis.
Dibuat sebagai tugas praktik dalam proses seleksi web developer. BelajarPas adalah produk fiktif.

Demo: https://yugoalfrzi.github.io/landing-pages-BelajarPas/
Aplikasi kuis: https://yugoalfrzi.github.io/belajarPas---Kuis/

## Isi halaman

1. Header: nama, menu, tombol Mulai Kuis, dan bar progres scroll
2. Hero: judul, tiga angka ringkas, dan kartu ajakan
3. Masalah
4. Manfaat
5. Cara kerja (3 langkah)
6. Pratinjau tiga gaya belajar
7. Penutup dengan ajakan terakhir

Tombol "Mulai Kuis" muncul di beberapa tempat, dan di HP ada satu tombol yang menempel di bawah layar.

## Tracking

- **UTM.** Parameter `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, dan `utm_term` di alamat halaman diteruskan ke semua tombol kuis, supaya asal pengunjung tidak hilang. Contoh untuk mencoba: `?utm_source=instagram&utm_medium=iklan&utm_campaign=kuis_gaya_belajar`
- **ViewContent.** Dicatat satu kali saat bagian manfaat terlihat sedikitnya 40%.
- **PageView dan Lead.** PageView datang dari kode dasar Pixel, dan Lead dicatat saat formulir di aplikasi kuis dikirim. Keduanya belum dipasang di kode ini karena Pixel ID milik tim iklan.
- Selama Pixel belum dipasang, event hanya tercatat di console browser.

## Struktur

```
index.html   isi halaman
style.css    tampilan
script.js    utm, event, dan bar progres scroll
```

## Menjalankan

Tidak perlu instalasi. Buka `index.html` di browser, atau pakai Live Server di VS Code.

## Teknologi

HTML, CSS, dan JavaScript biasa, tanpa framework.
## Pembuat

[ISI NAMA]
