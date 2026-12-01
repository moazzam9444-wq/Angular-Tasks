import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  products: Product[] = [];

  private productService = inject(ProductService);

  constructor() {
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }

  deleteProduct(id: number) {
    this.products = this.productService.deleteProduct(id);
  }
}
