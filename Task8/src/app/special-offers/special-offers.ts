import { Component, ChangeDetectorRef } from '@angular/core';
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

  constructor(
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    this._serv.getProducts().subscribe((data) => {
      this.products = data.filter((p) => p.discountPercentage > 0);

      this.cdr.detectChanges();
    });
  }
}
