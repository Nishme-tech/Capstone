
import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { ProductList } from './components/product-list/product-list';
import { ProductForm } from './components/product-form/product-form';
import { AdminDashboard } from './components/admin-dashboard/admin-dashboard';
import { UserDashboard } from './components/user-dashboard/user-dashboard';
import { Cart } from './components/cart/cart';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },

  {
    path: 'home',
    component: Home
  },

  {
    path: 'register',
    component: Register
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'products',
    component: ProductList
  },

  {
    path: 'admin',
    component: AdminDashboard
  },

  {
    path: 'user',
    component: UserDashboard
  },

  {
    path: 'product-form',
    component: ProductForm
  },

  {
    path: 'cart',
    component: Cart
  },

  {
    path: '**',
    redirectTo: 'home'
  }

];
