import { Component } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  totalProducts: number = 0;
  availableProducts: number = 0;
  featuredProducts: Product[] = [];

  constructor(private productService: ProductService) {
    this.featuredProducts = this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount().subscribe((data) => {
      this.totalProducts = data;
    });

    this.productService.getAvailableProductCount().subscribe((data) => {
      this.availableProducts = data;
    });
  }
}
