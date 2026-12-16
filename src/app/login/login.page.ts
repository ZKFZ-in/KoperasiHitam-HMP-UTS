import { Component, OnInit } from '@angular/core';
import { Animasi } from '../animasi';
import { ProfileService } from '../profile';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  namaToko: string = 'Makmur Jaya';

  constructor(
    private profileService: ProfileService,
    private animasi: Animasi,
    private router: Router
  ) { }

  ngOnInit() {
    const profil = this.profileService.getProfile();
    if (profil && profil.length > 0) {
      this.namaToko = 'Toko ' + profil[0].namaToko;
    }
    const savedUser = localStorage.getItem('app_username') ?? '';
    if (savedUser !== '') {
      this.router.navigate(['/home']);
    }
  }

  prosesLogin() {
    localStorage.setItem('app_username', this.namaToko);
    this.router.navigate(['/home']);
  }

  ionViewDidEnter() {
    this.animasi.fadeInHalaman('#myLogin');
  }

}
