import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import * as  L from 'leaflet';
import { interval, Subscription } from 'rxjs';

@Component({
  selector: 'app-lokasi',
  templateUrl: './lokasi.page.html',
  styleUrls: ['./lokasi.page.scss'],
  standalone: false,
})
export class LokasiPage implements OnInit {

  constructor(private cdr: ChangeDetectorRef) { }
  lat: number = 0;
  lon: number = 0

  timerSubscription: Subscription | undefined;
  isInit = false;

  ngOnInit() {
    this.getCoordinates();
  }
  map: any;
  cabang = [
    { nama: 'Pusat', alamat: 'Jl. Raya Kalirungkut', jam: '08.00-21.00', lat: -7.320, lon: 112.768 },
    { nama: 'Wonokromo', alamat: 'Jl. Raya Wonokromo', jam: '08.00-20.00', lat: -7.301, lon: 112.737 },
    { nama: 'Gubeng', alamat: 'Jl. Raya Gubeng', jam: '09.00-21.00', lat: -7.275, lon: 112.752 }
  ];

  getCoordinates() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        this.lat = position.coords.latitude;
        this.lon = position.coords.longitude;
        this.initializeMap();
        this.cdr.markForCheck();
      }, (error) => {
        console.error('Error getting location', error);
      });
    } else {
      console.error('Geolocation is not supported in this browser.');
    }
  }

  initializeMap() {
    this.map = L.map('map').setView([this.lat, this.lon], 12);
    L.tileLayer('http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',
      { maxZoom: 20, subdomains: ['mt0', 'mt1', 'mt2', 'mt3'] }).addTo(this.map);

    const icon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [0, -36]
    });

    for (const c of this.cabang) {
      L.marker([c.lat, c.lon], { icon }).addTo(this.map)
        .bindPopup(`<b>${c.nama}</b><br>${c.alamat}<br>Jam: ${c.jam}`);
    }

    this.map.fitBounds(this.cabang.map(c => [c.lat, c.lon] as [number, number]));
  }
}
