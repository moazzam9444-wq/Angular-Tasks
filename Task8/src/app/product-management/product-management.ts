import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  styleUrl: './product-management.css',
  templateUrl: './product-management.html',
})
export class ProductManagement implements OnInit {
  products: Product[] = [];

  constructor(
    private _serv: ProductService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.getProducts();
  }

  getProducts() {
    this._serv.getProducts().subscribe((data) => {
      this.products = data;
      this.cdr.detectChanges();
    });
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this._serv.deleteProduct(id).subscribe((data) => {
        alert('Product Deleted Successfully');
        this.getProducts();
      });
    }
  }
}
