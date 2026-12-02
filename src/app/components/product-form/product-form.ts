
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';

import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { Navbar } from '../navbar/navbar';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    Navbar
  ],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit {

  product: Product = {
    id: 0,
    name: '',
    category: '',
    price: 0,
    image: '',
    stock: 0,
    description: ''
  };

  isEditMode = false;

  constructor(
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {

    const id = this.route.snapshot.queryParamMap.get('id');

    if (id) {

      const existingProduct =
        this.productService.getProductById(Number(id));

      if (existingProduct) {

        this.product = { ...existingProduct };

        this.isEditMode = true;

      } else {

        alert('Product not found!');

        this.router.navigate(['/admin']);

      }

    }

  }

  saveProduct(): void {

    if (
      !this.product.name.trim() ||
      !this.product.category ||
      this.product.price <= 0 ||
      !this.product.image.trim() ||
      this.product.stock < 0
    ) {

      alert('Please enter valid product details.');

      return;

    }

    if (this.isEditMode) {

      this.productService.updateProduct(this.product);

      alert('Product updated successfully!');

    } else {

      this.product.id = Date.now();

      this.productService.addProduct(this.product);

      alert('Product added successfully!');

    }

    this.router.navigate(['/admin']);

  }

}
