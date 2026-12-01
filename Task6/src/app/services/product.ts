import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Intel Core i7, 16GB RAM, 512GB SSD',
      price: 750,
      category: 'Computers',
      image: 'https://i.ebayimg.com/images/g/IzAAAeSwRohqFrbf/s-l1600.webp',
      isAvailable: true,
      discount: 10,
    },
    {
      id: 2,
      name: 'Smartphone',
      description: '128GB Storage, 8GB RAM, AMOLED Display',
      price: 450,
      category: 'Mobiles',
      image: 'https://i.ebayimg.com/images/g/mdwAAeSwzKppXRZ0/s-l1600.webp',
      isAvailable: true,
      discount: 5,
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless headphones with noise cancellation',
      price: 80,
      category: 'Accessories',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlWqRF_Qq04ADv_LQCPl12j3kvoiUe-yZta7aGz1_FWxzo9_eoIK9-cjbv&s=10',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 4,
      name: 'Keyboard',
      description: 'Mechanical RGB gaming keyboard',
      price: 35,
      category: 'Accessories',
      image:
        'https://urx.co.in/cdn/shop/files/black-1_02a5590f-56df-435a-b4f0-f793f5785e88.png?v=1790938152',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 5,
      name: 'Mouse',
      description: 'Wireless gaming mouse',
      price: 25,
      category: 'Accessories',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSX7sLQk_mk3nTzwTw-rL5YXwqsWaTnDVZaDwLXf_QqFw&s=10',
      isAvailable: true,
      discount: 15,
    },
    {
      id: 6,
      name: 'Monitor',
      description: '27-inch Full HD 144Hz monitor',
      price: 200,
      category: 'Computers',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJ4a77RwwtthOwCE4iIkj4md62re4kcFY_OpsjL8QyOtuhRPs-Cw9G1-o&s=10',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 7,
      name: 'Smartwatch',
      description: 'Fitness tracking and notifications',
      price: 120,
      category: 'Wearables',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbVGq6izU2DTMCRdco4mCt8yrMnSCjG7NH3WENraZopLsBH-nL5uEqURBJ&s=10',
      isAvailable: true,
      discount: 20,
    },
    {
      id: 8,
      name: 'Tablet',
      description: '10-inch display, 128GB Storage',
      price: 300,
      category: 'Tablets',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9hcCx4JnwSc0HNRqQLmZuoCZxG-bH0QANA-zBHq7FLAJKEVR4le4tgvsK&s=10',
      isAvailable: false,
      discount: 0,
    },
  ];

  getProducts() {
    return this.products;
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number) {
    return this.products.find((value) => value.id === id);
  }
  addProduct(product: Product) {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product) {
    this.products = this.products.map((value) => (value.id === id ? updatedProduct : value));
  }
  deleteProduct(id: number) {
    this.products = this.products.filter((value) => value.id !== id);
    return this.products;
  }
  getProductCount(): Observable<number> {
    return of(this.products.length);
  }

  getAvailableProductCount(): Observable<number> {
    return of(this.products.filter((item) => item.isAvailable).length);
  }
}
