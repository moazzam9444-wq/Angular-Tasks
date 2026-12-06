import { Component, ChangeDetectorRef } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../Services/product-service';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  products: Product[] = [];
  categories: string[] = [];
  filteredProducts: Product[] = [];

  constructor(
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    this.getProduct();
  }

  getProduct() {
    this._serv.getProducts().subscribe((p) => {
      this.products = p;

      this.categories = [...new Set(p.map((item) => item.category))];

      this.cdr.detectChanges();
    });
  }

  getProductsOfCategory(category: string) {
    this._serv.getProductsByCategory(category).subscribe((data) => {
      this.filteredProducts = data;

      this.cdr.detectChanges();
    });
  }
}
