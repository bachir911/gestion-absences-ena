// import { Component, HostListener, inject } from '@angular/core';
// import { Router } from '@angular/router';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [],
//   templateUrl: './navbar.component.html',
//   styleUrl: './navbar.component.css'
// })
// export class NavbarComponent {

//   showUserMenu: boolean = false;

//   private router: Router = inject(Router);

//   toggleUserMenu(): void {
//     this.showUserMenu = !this.showUserMenu;
//   }
//   @HostListener('document:click', ['$event'])
//   onClickOutside(event: MouseEvent): void {
//     const target = event.target as HTMLElement;
//     //const clickedInside = target.closest('.user-menu') !== null;
//     if (!target.closest('.user-menu')) {
//       this.showUserMenu = false;
//     }
//   }

//   goHome(): void {
//     this.router.navigate(['/']);
//   }

//   navigateTo(route: string): void {
//     this.router.navigate(['/route']);
//     this.showUserMenu = false;
//   }

//   userMenuItems = [
//     { label: 'Profil', icon: 'pi pi-user', route: '/profil' },
//     { label: 'Settings', icon: 'pi pi-setting', route: '/settings' },
//     { label: 'Logout', icon: 'pi pi-logout', route: '/logout' }
//   ];
// }

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // 👈 pour utiliser routerLink
import { ButtonModule } from 'primeng/button'; // 👈 si tu veux les boutons PrimeNG

@Component({
  selector: 'app-navbar',
  standalone: true, // 👈 ajoute cette ligne !
  imports: [CommonModule, RouterLink, ButtonModule], // 👈 ajoute les imports nécessaires
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  isUserMenuOpen = false;

  toggleUserMenu() {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  logout() {
    console.log('Déconnexion...');
  }
}
