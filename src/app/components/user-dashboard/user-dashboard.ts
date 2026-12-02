
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { UserService } from '../../services/user';

import { Product } from '../../models/product';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard implements OnInit {

  productList: Product[] = [];

  searchText: string = '';

  userName: string = 'Customer';

  message: string = '';

  cartCount: number = 0;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private userService: UserService
  ) {}

  ngOnInit(): void {

    this.productList = this.productService.getProducts();

    const user = this.userService.getCurrentUser();

    if (user) {
      this.userName = user.name;
    }

    this.updateCartCount();
  }

  get filteredProducts(): Product[] {

    return this.productList.filter(product =>
      product.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      product.category.toLowerCase().includes(this.searchText.toLowerCase())
    );

  }

  addToCart(product: Product): void {

    if (product.stock <= 0) {
      this.message = 'Product is out of stock!';
      return;
    }

    this.cartService.addToCart(product);

    this.updateCartCount();

    this.message = product.name + ' added to cart!';

  }

  updateCartCount(): void {

    this.cartCount = this.cartService.getCartItems()
      .reduce((total, item) => total + item.quantity, 0);

  }

}
