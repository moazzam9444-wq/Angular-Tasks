import { Component, ChangeDetectorRef } from '@angular/core';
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
  id: string;
  product: Product | undefined;
  FinalPrice: number = 0;

  constructor(
    private route: ActivatedRoute,
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    this.id = this.route.snapshot.paramMap.get('id') || '';

    this.getProductDetials(this.id);
  }

  getProductDetials(id: string) {
    this._serv.getProductById(id).subscribe((p) => {
      this.product = p;

      this.FinalPrice = p.price - (p.price * p.discountPercentage) / 100;

      this.cdr.detectChanges();
    });
  }

  addToCart() {
    if (this.product) {
      this._serv.addToCart(this.product);
    }
  }
}
