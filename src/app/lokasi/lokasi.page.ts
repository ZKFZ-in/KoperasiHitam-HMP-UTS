import { Component,  ChangeDetectorRef, ViewChild } from '@angular/core';
import { IonContent } from '@ionic/angular';
import * as  L from 'leaflet';
import { interval, Subscription } from 'rxjs';

export interface Cabang {
  nama: string;
  alamat: string;
  jam: string;
  lat: number;
  lon: number;
}

@Component({
  selector: 'app-lokasi',
  templateUrl: './lokasi.page.html',
  styleUrls: ['./lokasi.page.scss'],
  standalone: false,
})
export class LokasiPage{
  @ViewChild(IonContent) content!: IonContent;

  constructor(private cdr: ChangeDetectorRef) { }
  lat: number = 0;
  lon: number = 0

  timerSubscription: Subscription | undefined;
  isInit = false;

  private markers: L.Marker[] = [];

  ngOnInit() {
  }
  map: any;
  cabang = [
    { nama: 'Toko Makmur Jaya - Pusat Rungkut', alamat: 'Jl. Raya Kalirungkut No. 45, Surabaya (Dekat UBAYA)', jam: '08.00-21.00', lat: -7.320, lon: 112.768 },
    { nama: 'Toko Makmur Jaya - Cabang Pakuwon City', alamat: 'Pakuwon City, Jl. Raya Kejawan Putih Mutiara, Surabaya', jam: '08.00-20.00', lat: -7.2917, lon: 112.8027 },
    { nama: 'Toko Makmur Jaya - Cabang Arif Rahman Hakim', alamat: 'Jl. Arif Rahman Hakim No. 15, Sukolilo, Surabaya', jam: '09.00-21.00', lat: -7.2880, lon: 112.7860  }
  ];

  ionViewWillLeave() {
    this.map?.remove();
    this.map = undefined;
    this.markers = [];
  }

  ionViewDidEnter() {
    this.initializeMap();
  }


  initializeMap() {
    if (this.map) { return; }

    this.map = L.map('map');
    L.tileLayer('https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}', {
      maxZoom: 19,
      subdomains: ['mt0', 'mt1', 'mt2', 'mt3']
    }).addTo(this.map);

    const icon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [0, -36]
    });

    // Marker disimpan ke this.markers supaya fokusKe() bisa membuka popup-nya.
    this.markers = this.cabang.map(c =>
      L.marker([c.lat, c.lon], { icon })
        .addTo(this.map!)
        .bindPopup(`<b>${c.nama}</b><br>${c.alamat}<br>Buka: ${c.jam}`)
    );

    this.map.fitBounds(this.cabang.map(c => [c.lat, c.lon] as [number, number]), { padding: [30, 30] });
    setTimeout(() => this.map?.invalidateSize(), 200);
  }

  async fokusKe(index: number) {
    if (!this.map) { return; }
    const c = this.cabang[index];
    await this.content.scrollToTop(300);
    this.map.flyTo([c.lat, c.lon], 16);
    this.markers[index].openPopup();
  }
}
