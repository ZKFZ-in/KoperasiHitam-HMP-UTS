# SIMOBILE - Mobile Cashier Prototype for Toko Makmur Jaya

> **Proyek UAS Mata Kuliah Hybrid Mobile Programming**  
> **Teknik Informatika - Universitas Surabaya (UBAYA)**

---

## 📌 Identitas Proyek & Kelompok

- **Nama Aplikasi**: SIMOBILE (Sistem Kasir Mobile)
- **Klien / Studi Kasus**: Toko Makmur Jaya (Bu Marni)
- **Teknologi**: Ionic Framework, Angular (TypeScript, SCSS, HTML5), Dexie.js (IndexedDB), Leaflet Maps, Capacitor Camera, PWA
- **Repository Git**: [KoperasiHitam-HMP-UTS](https://github.com/ZKFZ-in/KoperasiHitam-HMP-UTS)
- **Tautan Live PWA**: [https://pwa160424014.ubaya.fun](https://pwa160424029.ubaya.fun)

---

## 📖 Deskripsi Proyek

**SIMOBILE** adalah prototipe aplikasi kasir mobile (*Point of Sale*) berbasis **Ionic Framework** dan **Angular** yang dirancang khusus untuk memenuhi kebutuhan operasional harian Toko Makmur Jaya. Aplikasi ini mampu beroperasi secara *online* terhubung ke REST API server maupun secara *offline* memanfaatkan **IndexedDB (Dexie.js)** dan **Service Worker PWA**. SIMOBILE mempermudah pencatatan transaksi penjualan, pemantauan stok real-time, pengelolaan katalog produk dengan foto kamera fisik, pengurutan riwayat transaksi, hingga pencarian lokasi cabang toko melalui peta interaktif **Leaflet Maps**.

---

## ✅ Pemenuhan Persyaratan Soal UAS & Fitur Utama

| No | Fitur / Persyaratan UAS | Deskripsi Implementasi
|---|---|---|
| 1 | **Integrasi Web Service (REST API)** | Pengambilan dan pengiriman data terhubung langsung ke server backend PHP & MySQL (`ubaya.fun`) menggunakan `HttpClient` Angular.
| 2 | **Penanganan Nested JSON** | Pengolahan struktur JSON bersarang (*nested JSON*) pada model `TransaksiDetail` yang memuat data objek pelanggan dan array item belanja (`ItemTransaksi[]`).
| 3 | **CRUD Produk via API** | Pengelolaan katalog produk lengkap meliputi **Read** (`getProduk`), **Create** (`addProduk`), dan **Update** (`updateProduk`) yang tersinkronkan dengan server.
| 4 | **Local Storage Persistence** | Menyimpan sesi data pengguna, preferensi mode gelap (`app_dark_mode`), isi keranjang yang belum checkout (`simobile_cart`), dan profil toko (`simobile_profile`) secara permanen di memori browser.
| 5 | **Camera Handling (Capacitor Camera)** | Mengambil foto produk baru secara langsung menggunakan kamera perangkat via `@capacitor/camera`, mengonversi ke format `base64`, dan mengunggahnya ke server via `upload_image.php`.
| 6 | **IndexedDB Offline Cache (Dexie.js)** | Implementasi penyimpanan data luring (*offline*) menggunakan **Dexie.js**. Data produk di-cache saat *online* via RxJS `tap()` dan otomatis dibaca saat *offline* via RxJS `catchError()`.
| 7 | **Konversi ke PWA & Deployment** | Dilengkapi konfigurasi `manifest.webmanifest`, `ServiceWorker` Angular PWA (`ngsw-worker.js`), serta ter-deploy secara publik di server SFTP Ubaya (`pwa160424029.ubaya.fun`).
| 8 | **Peta Cabang Toko (Leaflet Maps)** | Menampilkan peta interaktif lokasi cabang Toko Makmur Jaya beserta titik koordinat *marker* dan *popup* info cabang menggunakan library **Leaflet Maps**.
| 9 | **Struktur Navigasi Shell** | Kombinasi **4 Tab Utama** (*Dashboard*, *Produk*, *Transaksi*, *Profile*) dan **Side Drawer Menu** (*Dashboard*, *Lokasi Cabang*, *Settings*, *About*, *Logout*) menggunakan `ion-menu-toggle`.
| 10 | **Keranjang Belanja & Checkout** | Perhitungan subtotal & total belanja, batas maksimal pembelian sesuai stok (`Math.min`), pembaruan kuantitas (+/-), serta konfirmasi checkout yang otomatis mengurangi stok di server.
| 11 | **Riwayat Transaksi & Sorting** | Menyimpan riwayat transaksi penjualan terstruktur dengan fitur **Sorting** (Tanggal Terbaru, Tanggal Terlama, Total Termahal, Total Termurah) dan rincian nota (`/detail-transaksi/:id`).
| 12 | **Custom Theme & Dark Mode** | Palet warna tema custom di `variables.scss` & `global.scss` serta sakelar Mode Gelap/Terang (`ion-toggle`) yang terintegrasi dengan `[class.dark]` dan disimpan di `localStorage`.

---

## 📁 Struktur Proyek

```text
src/
├── app/
│   ├── home/                  # Halaman Dashboard & Ringkasan Penjualan
│   ├── produk/                # Halaman Katalog Produk & Searchbar Real-Time
│   ├── detail-produk/         # Halaman Detail Produk & Alert Prompt Beli (:id)
│   ├── keranjang/             # Halaman Keranjang Belanja & Checkout
│   ├── transaksi/             # Halaman Riwayat Transaksi & Dropdown Sorting
│   ├── detail-transaksi/      # Halaman Detail Rincian Nota Transaksi (:id)
│   ├── tambah-produk/         # Halaman Form Tambah Produk + Camera Handling
│   ├── edit-produk/           # Halaman Form Edit Produk (:id) + Update Foto
│   ├── profil/                # Halaman Profile Toko Makmur Jaya
│   ├── edit-profile/          # Halaman Edit Profile Toko (:id)
│   ├── settings/              # Halaman Settings & Dark Mode Toggle
│   ├── lokasi/                # Halaman Peta Interaktif Cabang Toko (Leaflet)
│   ├── about/                 # Halaman Informasi Aplikasi & Pengembang
│   ├── logout/                # Halaman Konfirmasi Logout
│   ├── login/                 # Halaman Login Pengguna
│   ├── dexie.service.ts       # Service Management IndexedDB (Dexie.js)
│   ├── theme.ts               # Service Management Dark Mode (LocalStorage)
│   ├── animasi.ts             # Service Management AnimationController
│   ├── profile.ts             # Service Management Profile Toko (LocalStorage)
│   ├── cart.ts                # Service Management Keranjang (LocalStorage)
│   ├── produk.ts              # Service Management API Produk + Offline Cache
│   └── transaction.ts         # Service Management API Transaksi Nested JSON
└── theme/
    └── variables.scss         # Variabel Warna SCSS & Dark Mode Styling
```

---

## 🛠️ Teknologi & Stack

- **Frontend Core**: Ionic Framework (Angular Integration)
- **Programming Languages**: TypeScript, HTML5, SCSS
- **State & Storage**: Angular Services (`@Injectable`), LocalStorage API, Dexie.js (IndexedDB)
- **Native & Hardware**: Capacitor Camera API (`@capacitor/camera`)
- **PWA & Offline**: Angular Service Worker (`ngsw-worker.js`), `manifest.webmanifest`
- **Maps Library**: Leaflet Maps (`leaflet`)
- **Backend Communication**: REST API (PHP, MySQL) via Angular `HttpClient`
- **Routing**: Angular Router with Route Parameters (`:id`) and Lazy Loading

---

## ⚙️ Cara Menjalankan Proyek

### Mode Development (Lokal):
1. **Clone Repository**:
   ```bash
   git clone https://github.com/ZKFZ-in/KoperasiHitam-HMP-UTS.git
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

### Mode Production PWA (Service Worker & Install App):
1. **Build Aplikasi Production**:
   ```bash
   npx ng build --configuration production
   ```
   *(Hasil kompilasi akhir berada di folder `www/` lengkap dengan `ngsw-worker.js`, `manifest.webmanifest`, dan assets PWA).*

2. **Menjalankan Folder `www/`**:
   - **Local Web Server**:
     ```bash
     npx http-server www -p 8080
     ```
     Buka browser di `http://localhost:8080`.
   - **Server Ubaya (Live PWA)**:
     [https://pwa160424014.ubaya.fun](https://pwa160424029.ubaya.fun)

---

## 🧪 Panduan Pengujian Mode Offline & Auto-Sync (Demo UAS)

Berikut adalah skenario pengujian **IndexedDB** dan **PWA Service Worker** saat sesi demonstrasi UAS di depan dosen penguji:

1. **Langkah 1: Inisialisasi Cache (Kondisi Online)**:
   - Buka aplikasi dan navigasi ke tab **Produk** saat koneksi terhubung (*online*).
   - Data produk dari REST API server secara otomatis tersimpan ke dalam database lokal **IndexedDB** (`SimobileDatabase`).

2. **Langkah 2: Aktifkan Mode Offline**:
   - Buka **DevTools** (`F12`) di browser.
   - Pilih tab **Network** ➔ ubah dropdown throttling dari **No throttling** menjadi **Offline**.

3. **Langkah 3: Verifikasi Pembacaan Offline (IndexedDB)**:
   - Muat ulang (*refresh*) halaman atau navigasi ke tab **Produk**.
   - **Hasil**: Aplikasi tetap dapat menampilkan daftar produk dari **IndexedDB** tanpa terjadi error, disertai banner pemberitahuan status **Mode Offline**.

4. **Langkah 4: Auto-Sync Saat Kembali Online**:
   - Kembalikan status koneksi pada tab Network ke **No throttling (Online)**.
   - **Hasil**: Aplikasi secara otomatis mendeteksi koneksi terhubung kembali, melakukan pembaruan data (*auto-sync*) ke server backend, dan menampilkan pesan sukses sinkronisasi.
