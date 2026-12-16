import { Component, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { Theme } from './theme';
import { DexieService } from './dexie';
import { defineCustomElements } from '@ionic/pwa-elements/loader';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,

})

export class AppComponent {
  isOfflineTotal: boolean = false;
  
  constructor(
    public theme: Theme,
    private router: Router,
    private dexieService: DexieService,
    private cdr: ChangeDetectorRef
  ) 
  { 
    defineCustomElements(window);
    this.cekKondisiOfflineTotal();

    window.addEventListener('online', () => {
      this.isOfflineTotal = false;
      this.cdr.markForCheck();
    });

    window.addEventListener('offline', () => {
      this.cekKondisiOfflineTotal();
    });
  }

  async cekKondisiOfflineTotal() {
    if (!navigator.onLine) {
      const cacheProduk = await this.dexieService.ambilDaftarProduk();
      this.isOfflineTotal = cacheProduk.length === 0;
      this.cdr.markForCheck();
    } else {
      this.isOfflineTotal = false;
      this.cdr.markForCheck();
    }
  }

  get isLoginPage(): boolean {
    return this.router.url.includes('/login') ||
      this.router.url === '/' ||
      this.router.url.includes('/logout');
  }
}