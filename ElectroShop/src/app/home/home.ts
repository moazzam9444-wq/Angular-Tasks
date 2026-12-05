import { Component } from '@angular/core';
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
  constructor(private _serv: ProductService) {
    this.SliceArray = this._serv.getProducts();
    this.Count = this._serv.getProducts().length;
    this.NumOfAvailable = this._serv.getProducts().filter((p) => p.isAvailable === true).length;
    this.NumOfDiscount = this._serv.getProducts().filter((p) => p.discount > 0).length;
  }
}
