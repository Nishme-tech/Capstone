
import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { CartItem } from '../models/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  cartItems: CartItem[] = [];

  // Add product to cart
  addToCart(product: Product): void {

    const existingItem = this.cartItems.find(
      item => item.product.id === product.id
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({
        product: product,
        quantity: 1
      });
    }
  }

  // Get all cart items
  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  // Remove product from cart
  removeFromCart(id: number): void {

    this.cartItems = this.cartItems.filter(
      item => item.product.id !== id
    );
  }

  // Calculate total amount
  getTotalAmount(): number {

    return this.cartItems.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }

  // Clear cart
  clearCart(): void {
    this.cartItems = [];
  }
}
