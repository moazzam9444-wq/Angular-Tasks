import { Component, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';

@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  SliceArray: Product[] = [];
  Count = 0;
  NumOfAvailable = 0;
  NumOfDiscount = 0;
  Welcome = 'Welcome to our shop';

  constructor(
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {
    this._serv.getProducts().subscribe((data) => {
      this.SliceArray = data;

      this.Count = data.length;

      this.NumOfAvailable = data.filter((p) => p.stock > 0).length;

      this.NumOfDiscount = data.filter((p) => p.discountPercentage > 0).length;

      this.cdr.detectChanges();
    });
  }
}
