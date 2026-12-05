import { Component } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../Services/product-service';

@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  selectedCategory: string = '';
  categories: string[] = [];
  filteredProducts: Product[] = [];
  constructor(private _serv: ProductService) {
    this.categories = this._serv.getCategories();
  }
  getProductsOfCategory(category: string) {
    this.selectedCategory = category;
    this.filteredProducts = this._serv.getProductsByCategory(category);
  }
  getProductCount(category: string) {
    return this._serv.getProductsByCategory(category).length;
  }
}
