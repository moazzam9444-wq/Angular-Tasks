import { Component } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {
  productts: Product[] = [];
  constructor(private _serv: ProductService) {
    this.productts = this._serv.getProducts();
  }
}
