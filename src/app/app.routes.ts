import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    loadComponent: () =>
      import('./Components/login/login')
      .then(m => m.LoginComponent),
    canActivate: [guestGuard]
  },

  {
    path: 'register',
    loadComponent: () =>
      import('./Components/register/register')
      .then(m => m.Register),
    canActivate: [guestGuard]
  },

  {
    path: 'products',
    loadComponent: () =>
      import('./Components/product-list/product-list')
      .then(m => m.ProductList),
    canActivate: [authGuard]
  },

  {
    path: 'search-products',
    loadComponent: () =>
      import('./Components/search-products/search-products')
      .then(m => m.SearchProducts),
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: 'login'
  },{
  path: 'hello',
  loadComponent: () =>
    import('./Components/login/login')
    .then(m => m.LoginComponent)
}
];