import { Component } from '@angular/core';
import { ProductService } from '../services/product';
import { Product } from '../models/product.model';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  product: Product | undefined;
  constructor(
    private _serv: ProductService,
    private _route: ActivatedRoute,
  ) {
    const id = Number(this._route.snapshot.paramMap.get('id'));
    this.product = this._serv.getProductById(id);
  }
}
