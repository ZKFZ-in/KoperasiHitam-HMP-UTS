import { Injectable } from '@angular/core';

export interface Profile {
    id: number;
    namaToko: string;
    alamat: string;
    noTelepon: string;
    jamOperasional: string;
}

@Injectable({
    providedIn: 'root'
})
export class ProfileService {
    private profile: Profile[] = [{
        id: 1,
        namaToko: 'Makmur Jaya',
        alamat: 'Jl. Raya Kalirungkut No. 45, Surabaya',
        noTelepon: '08123456789',
        jamOperasional: '08.00 - 21.00'
    }];

    constructor() {
        const storedValue = localStorage.getItem('profile_toko');
        if (storedValue) {
            this.profile = JSON.parse(storedValue);
        }
    }

    updateProfile(id: number, data: Profile) {
        for (let i = 0; i < this.profile.length; i++) {
            if (this.profile[i].id === id) {
                this.profile[i].namaToko = data.namaToko;
                this.profile[i].alamat = data.alamat;
                this.profile[i].noTelepon = data.noTelepon;
                this.profile[i].jamOperasional = data.jamOperasional;
                break;
            }
        }
        localStorage.setItem('profile_toko', JSON.stringify(this.profile));
    }

    getProfile(): Profile[] {
        return this.profile;
    }
}