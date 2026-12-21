# Qurbanku: Kalkulator Patungan & Tabungan Qurban

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Aplikasi web untuk merencanakan qurban Idul Adha: hitung biaya patungan per orang, atur tabungan menuju hari raya, dan baca panduan fiqih singkat. Untuk keluarga atau kelompok yang ingin qurban bareng tanpa ribet hitung manual.

**Coba langsung: https://qurban.alfindigital.com**

## Yang bisa dilakukan

- Kalkulator patungan: pilih sapi, kambing, domba, atau unta, lalu lihat biaya per orang. Ada juga hitung mundur cicilan sampai Idul Adha berikutnya.
- Tabungan qurban: catat setoran dan pantau targetnya.
- Edukasi fiqih dan FAQ, plus halaman metodologi dan sumber data.
- Pengingat: hitung mundur Idul Adha, daftar persiapan, dan notifikasi bila kamu izinkan.
- Aplikasi bisa dipasang di HP (PWA), ada mode gelap/terang.
- Cadangkan dan pulihkan data lewat file unduhan; data tersimpan di browser, tidak ada kode yang mengirim isian kamu ke server.
- Ada info rekanan penyedia hewan dan tombol pesan lewat WhatsApp (opsional, tidak wajib dipakai).

Situs di Lovable menambahkan skrip statistik pengunjung miliknya sendiri.

## Jalankan di komputer sendiri

```bash
git clone https://github.com/alfindigital/qurbanq.git
cd qurbanq
npm install
npm run dev
```

Perintah lain: `npm test` (unit test Vitest), `npm run lint`, `npm run build`.

## Teknologi

React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Framer Motion, PWA (vite-plugin-pwa), Vitest dan Playwright.

## Kontribusi dan keamanan

Lihat [CONTRIBUTING.md](CONTRIBUTING.md) dan [SECURITY.md](SECURITY.md).

## Lisensi

[MIT](LICENSE)
