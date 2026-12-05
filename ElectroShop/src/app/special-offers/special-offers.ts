import { Component } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {
  products: Product[] = [];
  constructor(private _serv: ProductService) {
    this.products = this._serv.getDiscountedProducts();
  }
}
