import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Produk, ProdukService } from '../produk';
import { UiService } from '../uiloading';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-tambah-produk',
  templateUrl: './tambah-produk.page.html',
  styleUrls: ['./tambah-produk.page.scss'],
  standalone: false
})
export class TambahProdukPage {
  produkInput: Produk = {
    id: 0,
    nama: '',
    hargaBeli: 0,
    hargaJual: 0,
    stok: 0,
    gambar: '',
    kategori: '',
    deskripsi: ''
  };

  errorNama: string = '';
  errorHargaBeli: string = '';
  errorHargaJual: string = '';
  errorStok: string = '';
  base64: any = '';
  imageType: string = 'url';

  constructor(
    private produkService: ProdukService,
    private router: Router,
    private ui: UiService,
    private cdr: ChangeDetectorRef
  ) { }

  validasiNama() {
    if (!this.produkInput.nama || this.produkInput.nama.trim() === '') {
      this.errorNama = 'Nama produk wajib diisi';
    } else {
      this.errorNama = '';
    }
  }

  validasiHargaBeli() {
    if (this.produkInput.hargaBeli === null || isNaN(this.produkInput.hargaBeli)) {
      this.errorHargaBeli = 'Harga beli wajib diisi dengan angka';
    } else if (this.produkInput.hargaBeli <= 0) {
      this.errorHargaBeli = 'Harga beli harus lebih besar dari 0';
    } else {
      this.errorHargaBeli = '';
    }
  }

  validasiHargaJual() {
    if (this.produkInput.hargaJual === null || isNaN(this.produkInput.hargaJual)) {
      this.errorHargaJual = 'Harga jual wajib diisi dengan angka';
    } else if (this.produkInput.hargaJual <= 0) {
      this.errorHargaJual = 'Harga jual harus lebih besar dari 0';
    } else {
      this.errorHargaJual = '';
    }
  }

  validasiStok() {
    if (this.produkInput.stok === null || isNaN(this.produkInput.stok)) {
      this.errorStok = 'Stok wajib diisi dengan angka';
    } else if (this.produkInput.stok < 0) {
      this.errorStok = 'Stok tidak boleh negatif';
    } else {
      this.errorStok = '';
    }
  }

  validasiSemua(): boolean {
    this.validasiNama();
    this.validasiHargaBeli();
    this.validasiHargaJual();
    this.validasiStok();

    if (this.errorNama !== '' || this.errorHargaBeli !== '' ||
      this.errorHargaJual !== '' || this.errorStok !== '') {
      return false;
    } else {
      return true;
    }
  }

  simpanProduk() {
    if (!this.validasiSemua()) {
      return;
    }

    if (this.imageType === 'camera') {
      if (!this.base64) {
        this.ui.tampilPesan('Silakan ambil foto produk dari kamera terlebih dahulu.');
        return;
      }
      const namaFile = 'produk_' + Date.now();
      this.ui.tampilLoading('Mengunggah foto...');
      this.produkService.uploadImage(namaFile, this.base64).subscribe({
        next: (res: any) => {
          if (res.result === 'success') {
            this.produkInput.gambar = environment.apiUrl + '/images/' + namaFile + '.png';
            this.kirimProduk();
          } else {
            this.ui.sembunyiLoading();
            this.ui.tampilPesan('Foto gagal diunggah.');
          }
        },
        error: (err) => {
          this.ui.sembunyiLoading();
          this.ui.tampilError(err);
        }
      });
    } else {
      this.ui.tampilLoading('Menyimpan produk...');
      this.kirimProduk();
    }
  }
  async captureImage() {
    try {
      const image = await Camera.getPhoto({
        quality: 50,
        resultType: CameraResultType.Base64,
        source: CameraSource.Camera,
      });
      this.base64 = 'data:image/png;base64,' + image.base64String;
      this.cdr.markForCheck();
    } catch (e: any) {
      const pesan = String(e?.message || e || '').toLowerCase();
      if (pesan.includes('cancel')) {
        return;
      }
      if (pesan.includes('denied') || pesan.includes('permission') || e?.name === 'NotAllowedError') {
        this.ui.tampilPesan('Izin kamera ditolak. Aktifkan izin kamera di pengaturan browser atau perangkat, lalu coba lagi.');
      } else {
        this.ui.tampilPesan('Kamera tidak dapat dibuka.');
      }
    }
  }

  kirimProduk() {
    this.produkService.addProduk(this.produkInput).subscribe({
      next: () => {
        this.ui.sembunyiLoading();
        this.router.navigate(['/produk']);
      },
      error: (err) => {
        this.ui.sembunyiLoading();
        this.ui.tampilError(err);
      }
    });
  }
}