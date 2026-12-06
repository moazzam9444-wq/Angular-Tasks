import { Component } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { ProductService } from '../Services/product-service';

@Component({
  selector: 'app-cart',
  standalone: false,
  styleUrl: './cart.css',
  templateUrl: './cart.html',
})
export class Cart {
  cartItems: CartItem[] = [];

  constructor(private _serv: ProductService) {
    this.cartItems = this._serv.getCartItems();
  }

  getPrice(item: CartItem) {
    return item.product.price - (item.product.price * item.product.discountPercentage) / 100;
  }

  getSubtotal(item: CartItem) {
    return this.getPrice(item) * item.quantity;
  }

  getGrandTotal() {
    let total = 0;

    for (let item of this.cartItems) {
      total += this.getSubtotal(item);
    }

    return total;
  }
}
