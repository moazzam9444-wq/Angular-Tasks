import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  id: number = 0;
  product: Product | undefined;
  FinalPrice: number = 0;

  constructor(
    private route: ActivatedRoute,
    private _serv: ProductService,
  ) {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this._serv.getProductById(this.id);
    if (this.product) {
      this.FinalPrice = this.product.price - this.product.price * this.product.discount;
    }
  }
}
