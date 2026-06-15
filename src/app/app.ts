import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav>
      <a routerLink="/home" routerLinkActive="active">Home</a> |
      <a routerLink="/products" routerLinkActive="active">Products</a> |
      <a routerLink="/search-products" routerLinkActive="active">Search Products</a> |
      
      @if (!isLoggedIn) {
        <a routerLink="/register" routerLinkActive="active">Register</a> |
        <a routerLink="/login" routerLinkActive="active">Login</a>
      } @else {
        <button (click)="logout()">Logout</button>
      }
    </nav>
    <hr>
    <router-outlet></router-outlet>
  `
})
export class App { 
  private router = inject(Router);

  get isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
// import { Component } from '@angular/core';
// import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

// @Component({
//   selector: 'app-root',
//   standalone: true,
//   imports: [RouterOutlet, RouterLink, RouterLinkActive],
//   template: `
//     <nav>
//       <a routerLink="/home" routerLinkActive="active">Home</a> |
//       <a routerLink="/about" routerLinkActive="active">About</a> |
//       <a routerLink="/contact" routerLinkActive="active">Contact</a> |
//       <a routerLink="/products" routerLinkActive="active">Products</a> |
//       <a routerLink="/register" routerLinkActive="active">Register</a> |
//       <a routerLink="/login" routerLinkActive="active">Login</a>
//     </nav>
//     <hr>
//     <router-outlet></router-outlet>
//   `
// })
// export class App { }