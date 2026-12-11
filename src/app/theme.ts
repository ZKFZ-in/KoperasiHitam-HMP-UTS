import { Injectable } from '@angular/core';

const KUNCI_TEMA = 'pref_dark_mode';

@Injectable(
    {providedIn: 'root'}
)
export class Theme {
    private _isDarkMode: boolean = false;

    constructor() {
        // Baca preferensi yang tersimpan saat aplikasi dibuka lagi
        try {
            this._isDarkMode = localStorage.getItem(KUNCI_TEMA) === 'true';
        } catch {
            this._isDarkMode = false;
        }
    }

    // Tetap dipakai sebagai theme.isDarkMode di app.component.html dan settings.page.html,
    // tetapi setiap kali nilainya berubah langsung disimpan ke localStorage.
    get isDarkMode(): boolean {
        return this._isDarkMode;
    }

    set isDarkMode(nilai: boolean) {
        this._isDarkMode = nilai;
        try {
            localStorage.setItem(KUNCI_TEMA, String(nilai));
        } catch { }
    }
}