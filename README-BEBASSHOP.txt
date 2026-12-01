# BebasShop — versi satu halaman

## File utama
- `index.html`: toko, login, daftar, reset password, dan profil toko dalam satu HTML.
- `style.css`: seluruh tampilan.
- `script.js`: katalog, keranjang, pesanan, modal, dan profil toko.
- `auth-page.js` dan `auth.js`: Firebase Authentication serta dashboard akun.
- `firebase-config.js`: konfigurasi Firebase.

## Menjalankan
Gunakan VS Code Live Server atau jalankan `python -m http.server 8080`, lalu buka `http://localhost:8080`.

## Gambar
Salin gambar produk versi lama (`c1.jpg` sampai `c6.jpg`, `n7.jpg`, `n8.jpg`, `p1.jpg` sampai `p5.jpg`) ke folder yang sama dengan `index.html`.

## Perbaikan
- Tiga HTML (`index.html`, `login.html`, `daftar.html`) disatukan menjadi satu `index.html`.
- Login, daftar, dan reset password berpindah tampilan tanpa pindah halaman.
- Panel modal dan keranjang saling eksklusif.
- Nama toko pada kartu produk membuka profil toko.
- Profil toko menampilkan deskripsi, ringkasan, dan produk milik toko.

Catatan: Firebase API key pada web memang terlihat di browser. Batasi API key berdasarkan domain dan atur Firebase Security Rules dengan benar.

## Pembaruan tampilan
- Filter harga minimum dan maksimum dihapus; filter urutkan dan rating tetap tersedia.
- Tombol mode cerah/gelap ditambahkan dan pilihan tema disimpan di browser.
- Bagian kode voucher dipusatkan di footer; kode tetap dapat digunakan dari sana.
- Header, filter, kartu produk, dan footer diperbarui agar lebih konsisten dan responsif.
