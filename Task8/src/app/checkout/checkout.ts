import { Component } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { CartItem } from '../models/cart-item';
import { Order } from '../models/order';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  customerName: string = '';
  email: string = '';
  phoneNumber: string = '';
  deliveryAddress: string = '';

  cartItems: CartItem[] = [];
  totalPrice: number = 0;

  constructor(
    private _serv: ProductService,
    private router: Router,
  ) {
    this.cartItems = this._serv.getCartItems();
    this.calculateTotal();
  }
  calculateTotal() {
    this.totalPrice = 0;

    for (let item of this.cartItems) {
      let price = item.product.price - (item.product.price * item.product.discountPercentage) / 100;

      this.totalPrice += price * item.quantity;
    }
  }
  placeOrder() {
    let order: Order = {
      customerName: this.customerName,
      email: this.email,
      phoneNumber: this.phoneNumber,
      deliveryAddress: this.deliveryAddress,
      products: this.cartItems,
      totalPrice: this.totalPrice,
    };

    this._serv.placeOrder(order).subscribe((data) => {
      this._serv.setLastOrder(data);
      this.router.navigate(['/orderconfirmation']);
    });
  }
}
