import { Component, OnInit, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { UiService } from '../uiloading';
import { Produk, ProdukService } from '../produk';
import {Animasi} from '../animasi';
import { CartService } from '../cart';

@Component({
  selector: 'app-produk',
  templateUrl: './produk.page.html',
  styleUrls: ['./produk.page.scss'],
  standalone: false
})
export class ProdukPage implements OnInit, OnDestroy {
  daftarProduk: Produk[] = [];
  kataKunci: string = '';
  isOffline: boolean = !navigator.onLine;

  //kontrol ion-alert konfirmasi hapus
  isHapusAlertOpen = false;
  produkDihapus?: Produk;

  constructor(
    private produkService: ProdukService,
    private animasi:Animasi,
    private ui: UiService,
    private cdr: ChangeDetectorRef,
    private cartService: CartService
  ) { }

  ngOnInit() {
    window.addEventListener('online', this.onOnline);
    window.addEventListener('offline', this.onOffline);
  }

  ngOnDestroy() {
    window.removeEventListener('online', this.onOnline);
    window.removeEventListener('offline', this.onOffline);
  }

  ionViewWillEnter() {
    this.isOffline = !navigator.onLine;
    this.loadProduk();
  }

  loadProduk() {
    this.ui.tampilLoading();
    this.produkService.getProduk()
      .subscribe({
        next: (data) => {
          this.daftarProduk = data;
          this.ui.sembunyiLoading();
          this.cdr.markForCheck();
        },
        error: (err) => {
          this.ui.sembunyiLoading();
          this.ui.tampilError(err);
        }
      });
  }

  get pesanHapus(): string {
    return `Yakin ingin menghapus "${this.produkDihapus?.nama}"? Tindakan ini tidak dapat dibatalkan.`;
  }

  bukaKonfirmasiHapus(item: Produk) {
    this.produkDihapus = item;
    this.isHapusAlertOpen = true;
  }

  get hapusButtons() {
    return [
      {
        text: 'Batal',
        role: 'cancel',
        handler: () => {
          this.isHapusAlertOpen = false;
        }
      }, {
        text: 'Hapus',
        handler: () => {
          this.hapusProduk();
        }
      }
    ];
  }

  hapusProduk() {
    const item = this.produkDihapus;
    if (!item) { return; }

    this.ui.tampilLoading('Menghapus produk...');
    this.produkService.hapusProduk(item.id).subscribe({
      next: () => {
        this.ui.sembunyiLoading();
        this.daftarProduk = this.daftarProduk.filter(p => p.id !== item.id);
        this.cartService.removeFromCart(item.id); // keranjang tersimpan di localStorage, jangan sisakan produk yang sudah dihapus
        this.ui.tampilPesan(`Produk "${item.nama}" berhasil dihapus.`);
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.ui.sembunyiLoading();
        this.ui.tampilError(err); // mis. 409: sudah ada di riwayat transaksi, atau offline
      }
    });
  }

  ionViewDidEnter() {
    this.animasi.fadeInHalaman('.ion-page');
  }

  get produkTerfilter(): Produk[] {
    const kunci = (this.kataKunci || '').trim().toLowerCase();

    if (kunci === '') {
      return this.daftarProduk;
    }

    return this.daftarProduk.filter(item =>
      item.nama.toLowerCase().includes(kunci)
    );
  }

  private onOnline = () => {
    this.isOffline = false;
    this.cdr.markForCheck();
    this.ui.tampilPesan('Koneksi internet kembali tersedia. Menyinkronkan data produk...');
    this.loadProduk();
  };

  private onOffline = () => {
    this.isOffline = true;
    this.cdr.markForCheck();
    this.ui.tampilPesan('Koneksi terputus. Menampilkan data produk dari cache IndexedDB.');
  };
}