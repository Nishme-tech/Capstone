
import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { products } from '../data/products';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  productList: Product[] = [...products];

  // Get all products
  getProducts(): Product[] {
    return this.productList;
  }

  // Get product by ID
  getProductById(id: number): Product | undefined {
    return this.productList.find(p => p.id === id);
  }

  // Add new product
  addProduct(product: Product): void {
    this.productList.push(product);
  }

  // Update product
  updateProduct(updatedProduct: Product): void {

    const index = this.productList.findIndex(
      p => p.id === updatedProduct.id
    );

    if (index !== -1) {
      this.productList[index] = updatedProduct;
    }
  }

  // Delete product
  deleteProduct(id: number): void {

    this.productList = this.productList.filter(
      p => p.id !== id
    );
  }
}
