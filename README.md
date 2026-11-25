# NusaWing

Prototipe akademik pemesanan penerbangan domestik dengan antarmuka dark-gold, Node.js/Express, dan SQLite.

## Menjalankan

Gunakan Node.js 22.5+ (diverifikasi dengan Node.js 26.13.1).

```sh
npm install
npm start
```

Buka `http://localhost:3000`. `npm run dev` menjalankan server dengan pemantauan perubahan. `PORT` dapat mengganti port; `DATABASE_PATH` dapat mengganti lokasi basis data. SQLite membuat tabel otomatis pada startup. Basis data bawaan berada di `nusawing.db`; jangan hapus berkas tersebut untuk mempertahankan data.

## Alur yang tersedia

Cari/filter/urutkan penerbangan simulasi, daftar atau masuk, isi data penumpang, pilih kursi dan add-on, gunakan promo, lalu terbitkan e-ticket simulasi. Riwayat tersimpan di server dan dimuat ulang setelah login. Pengguna dapat melakukan simulasi reschedule, pembatalan, dan pengiriman pesan bantuan.

Sesi memakai cookie HttpOnly/SameSite dan tersimpan di SQLite. Akses pesanan berdasarkan akun yang masuk, bukan alamat email kontak. Hanya halaman dan JavaScript publik yang disajikan melalui HTTP; kode server dan database tidak disajikan. Kata sandi menggunakan scrypt.

## Verifikasi

```sh
npm run check
npm test
```

Pengujian API memakai database sementara. Mencakup sesi, login/logout, kepemilikan pesanan, validasi perubahan, pembatalan, bantuan, serta pemblokiran akses berkas privat. Catatan pemeriksaan browser ada di `docs/verification.md`.

## Batas prototipe

Jadwal, harga, ketersediaan kursi, pajak contoh, pembayaran, refund, dan e-ticket adalah simulasi. Tidak ada integrasi inventori maskapai, payment gateway, email, atau refund nyata. Harga total berasal dari kalkulasi frontend dan belum dapat dipercaya untuk transaksi nyata. Pulang-pergi memakai pengali tarif contoh dan belum memilih inventori perjalanan pulang terpisah. UI memakai Tailwind CDN, Lucide, Google Fonts, dan foto Unsplash sehingga tampilan lengkap memerlukan internet. Logo maskapai saat ini adalah ilustrasi prototipe.

Sebelum produksi diperlukan inventori/tarif otoritatif di backend, payment webhook terverifikasi, pengamanan operasional (termasuk pembatasan percobaan login), dan deployment HTTPS. Ini tetap proyek simulasi lokal.
