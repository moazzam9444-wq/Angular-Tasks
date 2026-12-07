import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { Injectable } from '@angular/core';
import { CartItem } from '../models/cart-item';
import { Order } from '../models/order';
@Injectable({
  providedIn: 'root',
})
export class ProductService {
  cartItems: CartItem[] = [];
  lastOrder: Order | undefined;
  constructor(private http: HttpClient) {}

  private apiUrl = 'https://6b154dc0aa93651fbc3654e4.mockapi.io/api/v1/products';
  private orderUrl = 'https://6b154dc0aa93651fbc3654e4.mockapi.io/api/v1/orders';

  getProducts() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductById(id: string) {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  getProductsByCategory(category: string) {
    return this.http.get<Product[]>(`${this.apiUrl}?category=${category}`);
  }

  getCategories() {
    return this.http.get<Product[]>(this.apiUrl);
  }

  addToCart(product: Product) {
    let existingProduct = this.cartItems.find((item) => item.product.id === product.id);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      this.cartItems.push({
        product: product,
        quantity: 1,
      });
    }
  }

  getCartItems() {
    return this.cartItems;
  }

  placeOrder(order: Order) {
    return this.http.post<Order>(this.orderUrl, order);
  }

  setLastOrder(order: Order) {
    this.lastOrder = order;
  }

  getLastOrder() {
    return this.lastOrder;
  }

  updateProduct(id: string, product: Product) {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: string) {
    return this.http.delete<Product>(`${this.apiUrl}/${id}`);
  }
}
