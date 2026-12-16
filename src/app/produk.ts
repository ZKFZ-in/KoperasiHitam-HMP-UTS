import { Injectable } from '@angular/core';
import { Observable, from, of } from 'rxjs';
import { environment } from '../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { catchError, tap } from 'rxjs/operators';
import { DexieService } from './dexie';

export interface Produk {
    id: number;
    nama: string;
    stok: number;
    hargaBeli: number;
    hargaJual: number;
    terjual?: number;
    gambar?: string;
    kategori?: string;
    deskripsi?: string;
}

export interface HasilSimpan {
    result: string;
    id?: number;
}

@Injectable({
    providedIn: 'root'
})
export class ProdukService {
    private readonly api = environment.apiUrl;

    constructor(
        private http: HttpClient,
        private dexieService: DexieService
    ) { }

    getProduk(): Observable<Produk[]> {
        return this.http.get<Produk[]>(`${this.api}/produk.php`).pipe(
            tap((data) => {
                if (data && Array.isArray(data)) {
                    this.dexieService.simpanDaftarProduk(data);
                }
            }),
            catchError((err) => {
                console.warn('Gagal koneksi API/Offline. Membaca data dari IndexedDB...', err);
                return from(this.dexieService.ambilDaftarProduk());
            })
        );
    }

    getProdukById(id: number): Observable<Produk> {
        return this.http.get<Produk>(`${this.api}/produk_detail.php?id=${id}`).pipe(
            catchError((err) => {
                console.warn('Offline: Mengambil detail produk dari IndexedDB...');
                return from(
                    this.dexieService.ambilProdukById(id).then(item => {
                        if (!item) {
                            throw err;
                        }
                        return item;
                    })
                );
            })
        );
    }

    addProduk(data: Produk): Observable<HasilSimpan> {
        return this.http.post<HasilSimpan>(`${this.api}/produk_tambah.php`, data);
    }

    updateProduk(id: number, data: Produk): Observable<HasilSimpan> {
        return this.http.post<HasilSimpan>(`${this.api}/produk_ubah.php`, { ...data, id });
    }

    hapusProduk(id: number): Observable<HasilSimpan> {
        return this.http.post<HasilSimpan>(`${this.api}/produk_hapus.php`, { id }).pipe(
            // Hapus juga dari cache IndexedDB supaya tidak muncul lagi saat offline
            tap(() => this.dexieService.hapusProduk(id))
        );
    }

    uploadImage(p_name: string, p_base64: string): Observable<any> {
        const headers = new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' });
        const body = new URLSearchParams();
        body.set('name', p_name.toString());
        body.set('base64', p_base64.toString());
        return this.http.post(`${this.api}/upload_image.php`, body.toString(), { headers });
    }
}

export function getProdukTerlaris(daftar: Produk[]): string {
    if (daftar.length === 0) {
        return 'Belum ada produk';
    }
    let terlaris = daftar[0];
    for (let i = 1; i < daftar.length; i++) {
        if ((daftar[i].terjual || 0) > (terlaris.terjual || 0)) {
            terlaris = daftar[i];
        }
    }
    return terlaris.nama;
}