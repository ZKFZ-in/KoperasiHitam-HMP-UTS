# SIMOBILE - Mobile Cashier Prototype for Toko Makmur Jaya

**SIMOBILE** (Sistem Kasir Mobile) adalah aplikasi kasir berbasis mobile (*Point of Sale*) yang dirancang untuk mempermudah operasional dan pencatatan transaksi penjualan harian di **Toko Makmur Jaya**. Aplikasi ini dibangun menggunakan **Ionic Framework** dan **Angular**, mengusung arsitektur hybrid modern dengan performa tinggi dan tampilan antarmuka yang responsif.

---

## Fitur Utama
- **Struktur Navigasi**:
  - Menampilkan 4 tab yang akan mengarahkan ke masing masing page yaitu Dashboard, Produk, Transaksi, dan Profile
  - Menampilkan 4 menu tambahan yang terdapat di Drawer/Slide yang akan mengarahkan ke page masing masing yaitu Dashboard, About App, Setting, dan Logout

- **Dashboard Ringkasan Penjualan**: 
  - Menampilkan total nominal penjualan hari ini, jumlah jenis produk, dan produk terlaris.
  - Melakukan refresh tampilan dashboard dengan menekan button refresh.

- **Katalog & Manajemen Produk**:
  - Menampilkan daftar produk lengkap dengan nama produk, stok sisa, harga beli, dan harga jual.
  - Pencarian produk real time saat mengetik jenis produk tanpa perlu submit.
  - Menampilkan gambar produk otomatis

- **Detail Produk & Prompt Pembelian**:
  - Menampilkan estimasi keuntungan per unit dan deskripsi produk.
  - Indikator warna stok otomatis (stok tersedia / habis).
  - *Alert Prompt* interaktif untuk memasukkan jumlah unit barang sebelum dimasukkan ke keranjang.

- **Tambah & Edit Produk**:
  - Menampilkan halaman untuk menambahkan produk, yang dimana perlu menuliskan nama produk, harga beli, harga jual, stok. Lalu untuk link gambar,kategori dan Deskripsi bisa dimasukkan tetapi tidak wajib atau optional.
  - Menampilkan halaman untuk melakukan edit produk, mulai dari nama produk,harga beli, harga jual, stok, link gambar, deskripsi dan kategori.
  - Terdapat validasi data yang diinput, seperti nama wajib diisi, harga berupa angka diatas 0, stok tidak negatif.

- **Keranjang Belanja & Checkout**:
  - Mengatur jumlah pesanan (+/-), menghapus item, dan kalkulasi subtotal/total secara otomatis.
  - Validasi stok *real-time* saat penambahan item.
  - Konfirmasi transaksi yang otomatis mengurangi stok produk di inventaris.

- **Riwayat Transaksi & Pengurutan (Sorting)**:
  - Menyimpan seluruh transaksi penjualan secara terstruktur.
  - Fitur pengurutan (*Sorting*) berdasarkan: **Tanggal Terbaru**, **Tanggal Terlama**, **Total Termahal**, dan **Total Termurah**.

- **Detail Transaksi (Route Parameter)**:
  - Halaman khusus rincian transaksi berbasis navigasi URL (`/detail-transaksi/:id`).
  - Menampilkan daftar barang yang dibeli, harga per unit, jumlah, dan total pembayaran.

- **Dark Mode & Light Mode**:
  - Fitur sakelar mode gelap/terang melalui `ion-toggle` di halaman setting yang    terintegrasi dengan `variables.scss` (`ion-app.dark`).

- **Profile**:
  - Menampilkan profile dari toko.

- **Edit Profile**:
  - Menampilkan halaman untuk melakukan perubahan dari profile toko.

- **Animasi**:
  - Icon refresh di button refresh pada halaman dashboard akan berputar saat ditekan.
  - Setiap memasuki halaman Dashboard, Produk, Transaksi, Profile, Setting, About, Login dan Logout akan terdapat animasi **Fade In**.

- **Login**:
  - Menampilkan halaman login ke aplikasi.

- **Logout**:
  - Menampilkan button logout yang akan berpindah ke halaman login saat ditekan.

---

## Teknologi & Stack

- **Framework**: [Ionic Framework 9](https://ionicframework.com/)
- **Frontend Core**: [Angular 22.0.1](https://angular.io/) (TypeScript, HTML5, SCSS)
- **State Management**: Angular Services (`@Injectable({ providedIn: 'root' })`)
- **Routing**: Angular Router with Route Parameters (`:id`)
- **Icon Set**: Ionicons

---

## Struktur Proyek

```text
src/
├── app/
│   ├── home/                  # Halaman Dashboard & Ringkasan
│   ├── produk/                # Halaman Katalog Produk
│   ├── detail-produk/         # Halaman Detail Produk & Alert Prompt
│   ├── keranjang/             # Halaman Keranjang & Konfirmasi Checkout
│   ├── transaksi/             # Halaman Riwayat Transaksi & Sorting
│   ├── detail-transaksi/      # Halaman Detail Rincian Transaksi (:id)
│   ├── tambah-produk/         # Halaman Tambah Produk
│   ├── edit-produk/           # Halaman Edit Produk
│   ├── profil/                # Halaman Profile Toko
│   ├── edit-profile/          # Halaman Edit Profile Toko
│   ├── settings/              # Halaman Setting
│   ├── about/                 # Halaman Penjelasan Aplikasi
│   ├── logout/                # Halaman Logout
│   ├── login/                 # Halaman Login
│   ├── theme.ts               # Theme Service (Tema Aplikasi)
│   ├── animasi.ts             # Animasi Service (Jenis Jenis Animasi)
│   ├── profile.ts             # Profile Service (Profile Toko)
│   ├── cart.ts                # Cart Service (Kelola Keranjang)
│   ├── produk.ts              # Produk Service (Kelola Data & Stok Produk)
│   └── transaction.ts         # Transaction Service (Kelola Riwayat Transaksi)
└── theme/
    └── variables.scss         # Variabel Tema SCSS & Dark Mode Styling
```

---

## Cara Menjalankan Proyek di Lokal

### Prasyarat:
- Node.js (v22 atau lebih baru)
- npm
- Ionic CLI (`npm install -g @ionic/cli`)

### Langkah-langkah:

1. **Clone Repository**:
   ```bash
   git clone https://github.com/ZKFZ-in/KoperasiHitam-HMP-UTS
   cd KoperasiHitam-HMP-UTS
   ```

2. **Install Dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan Aplikasi**:
   ```bash
   ionic serve
   ```

4. Buka browser dan akses alamat: `http://localhost:8100`

---

## Pengembangan Fitur UAS

1. **Integrasi REST API (PHP & MySQL)**: Seluruh data produk dan transaksi dikonsumsi dari web service PHP & MySQL dengan indikator loading (`LoadingController`) dan pesan error (`ToastController`).
2. **Penanganan Nested JSON**: Endpoint `transaksi_nested.php?id={id}` mengembalikan struktur JSON bersarang (detail transaksi, objek `pelanggan`, dan array `items` berisi objek `produk`) yang dipetakan ke interface TypeScript `TransaksiDetail`.
3. **CRUD Produk via API**: Tambah, ubah, dan hapus produk langsung tersimpan ke database MySQL di server.
4. **Local Storage**: Menyimpan preferensi tema gelap/terang (`pref_dark_mode`), keranjang yang belum checkout (`keranjang_belum_checkout`), sesi login kasir (`app_username`), dan profil toko (`profile_toko`).
5. **Camera Handling**: Mengambil foto produk baru langsung dari kamera menggunakan `@capacitor/camera` & `@ionic/pwa-elements`, mengunggah Base64 ke server (`upload_image.php`), serta menangani penolakan izin akses kamera.
6. **Mode Offline dengan IndexedDB (Dexie.js)**: Menyimpan cache daftar produk ke IndexedDB (`SimobileDatabase`) saat online, menampilkannya saat internet terputus, dan melakukan sinkronisasi otomatis ketika koneksi internet kembali menyala.
7. **Progressive Web App (PWA)**: Mendukung instalasi ke Home Screen (`manifest.webmanifest`, custom app icons, splash screen, `@angular/service-worker`) beserta halaman fallback saat dibuka dalam keadaan offline total.
8. **Peta Cabang dengan Leaflet**: Menampilkan 3 lokasi cabang Toko Makmur Jaya secara interaktif beserta popup informasi nama cabang, alamat, dan jam operasional.

---

## Konfigurasi Backend & Endpoint API

Backend menggunakan **PHP & MySQL** yang di-hosting pada server kelas UBAYA (`ubaya.fun`).

### Base URL Konfigurasi
Dikonfigurasi pada `src/environments/environment.ts` dan `src/environments/environment.prod.ts`:
```ts
export const environment = {
  production: true,
  apiUrl: 'https://ubaya.fun/hybrid/160424014'
};
```

### Kredensial & Setup Backend (Server Kelas)
- **Host SFTP**: `103.16.116.155` (Port `22`)
- **Direktori API**: `/var/www/html/hybrid/160424014/` (pastikan terdapat folder `images/` dengan permission `chmod 777` untuk penyimpanan foto kamera)
- **Database MySQL**: `hybrid_160424014` pada `localhost` (`http://ubaya.cloud/phpmyadmin`)

### Daftar Endpoint REST API
| Endpoint | Method | Fungsi |
| :--- | :---: | :--- |
| `/produk.php` | `GET` | Mengambil seluruh daftar produk |
| `/produk_detail.php?id={id}` | `GET` | Mengambil detail satu produk berdasarkan ID |
| `/produk_tambah.php` | `POST` | Menambahkan produk baru ke database |
| `/produk_ubah.php` | `POST` | Mengubah data produk di database |
| `/produk_hapus.php` | `POST` | Menghapus produk dari database (`x-www-form-urlencoded`) |
| `/upload_image.php` | `POST` | Mengunggah foto Base64 dari kamera ke folder `/images/` |
| `/transaksi.php` | `GET` | Mengambil daftar riwayat transaksi |
| `/transaksi_nested.php?id={id}` | `GET` | Mengambil detail transaksi (Nested JSON: pelanggan + array item produk) |
| `/transaksi_baru.php` | `POST` | Menyimpan transaksi checkout baru & mengurangi stok produk di server |

---

## Mode Production PWA (Wajib untuk uji Service Worker & Install App)
1. Build aplikasi production:
   ```bash
   npx ng build --configuration production
   ```
2. Hasil build berada di folder www/ (sudah dilengkapi ngsw-worker.js, manifest.webmanifest, offline.html, dan ikon aplikasi).
3. Jalankan folder www/ melalui web server lokal (misal npx http-server www -p 8080 atau upload ke pwa160424058.ubaya.fun).

Menguji Mode Offline & Auto-Sync saat Demo:
1. Buka aplikasi di tab Produk saat online (data otomatis tersimpan ke IndexedDB SimobileDB).
2. Buka DevTools (F12) -> tab Network -> ubah throttling menjadi Offline.
3. Muat ulang / buka tab Produk: aplikasi tetap menampilkan daftar produk terakhir dari IndexedDB beserta banner pemberitahuan Mode Offline.
4. Kembalikan Network ke No throttling (Online): aplikasi otomatis melakukan sinkronisasi ulang ke server dan menampilkan pesan sukses sinkronisasi.
