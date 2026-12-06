import { Component } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Order } from '../models/order';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation {
  order: Order | undefined;

  constructor(private _serv: ProductService) {
    this.order = this._serv.getLastOrder();
  }
}
