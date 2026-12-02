
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { ProductService } from '../../services/product';
import { UserService } from '../../services/user';
import { Product } from '../../models/product';
import { Navbar } from '../navbar/navbar';
import { Home } from '../home/home';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, Navbar, Home],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {

  products: Product[] = [];

  totalProducts: number = 0;
  totalUsers: number = 0;

  userRole: string = '';

  constructor(
    private productService: ProductService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    this.products = this.productService.getProducts();

    this.totalProducts = this.products.length;

    this.totalUsers = this.userService.getAllUsers().length;

    const user = this.userService.getCurrentUser();

    this.userRole = user ? user.role : '';

  }

  deleteProduct(id: number): void {

    if (confirm('Are you sure you want to delete this product?')) {

      this.productService.deleteProduct(id);

      this.loadDashboard();

    }

  }

}
