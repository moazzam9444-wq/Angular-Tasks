import { Component } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-product',
  standalone: false,
  styleUrl: './add-product.css',
  templateUrl: './add-product.html',
})
export class AddProduct {
  newProduct: Product = {
    id: 0,
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0,
  };
  constructor(
    private productService: ProductService,
    private router: Router,
  ) {}
  addProduct() {
    let ids = this.productService.getProducts().map((item) => item.id);

    let maxId = Math.max(0, ...ids);

    this.newProduct.id = maxId + 1;

    this.productService.addProduct(this.newProduct);

    this.router.navigate(['/products']);
  }
}
