import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../Services/product-service';
import { Product } from '../models/product';

@Component({
  selector: 'app-update-product',
  standalone: false,
  styleUrl: './update-product.css',
  templateUrl: './update-product.html',
})
export class UpdateProduct implements OnInit {
  id: string = '';
  product!: Product;

  constructor(
    private _serv: ProductService,
    private route: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.getProduct();
  }

  getProduct() {
    this._serv.getProductById(this.id).subscribe((data) => {
      this.product = data;
      this.cdr.detectChanges();
    });
  }

  updateProduct() {
    this._serv.updateProduct(this.id, this.product).subscribe((data) => {
      this.product = data;
      alert('Product Updated Successfully');
      this.router.navigate(['/product-management']);
    });
  }
}
