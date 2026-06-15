import { Routes } from '@angular/router';
import { Home } from '../Components/home/home';
import { AboutUs } from '../Components/about-us/about-us';
import { ContactUs } from '../Components/contact-us/contact-us';
import { ShoppingCartComponent } from '../Components/shopping-cart/shopping-cart';
import { ProductDetailsComponent } from '../Components/product-details/product-details';
import { NotFound } from '../Components/not-found/not-found';
import { LoginComponent } from '../Components/login/login';
import { Register } from '../Components/register/register';


export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'about', component: AboutUs },
  { path: 'contact', component: ContactUs },
  { path: 'products', component: ShoppingCartComponent },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: '', redirectTo: '/home', pathMatch: 'full' },
 { path: 'login', component: LoginComponent },
  { path: 'register', component: Register },
  { path: '**', component: NotFound }
];