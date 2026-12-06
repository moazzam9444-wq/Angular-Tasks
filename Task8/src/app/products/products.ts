import { Component, ChangeDetectorRef } from '@angular/core';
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

  constructor(
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    this._serv.getProducts().subscribe((data) => {
      this.productts = data;

      console.log(data);

      this.cdr.detectChanges();
    });
  }
}
