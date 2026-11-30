import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  isAvailable: boolean;
  category: string;
  discount: number;
}

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  ArrayOfProducts: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'Core i5, 8GB RAM',
      price: 750,
      image: 'https://i.ebayimg.com/images/g/IzAAAeSwRohqFrbf/s-l1600.webp',
      isAvailable: true,
      category: 'Computers',
      discount: 20,
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Latest smartphone',
      price: 450,
      image: 'https://i.ebayimg.com/images/g/mdwAAeSwzKppXRZ0/s-l1600.webp',
      isAvailable: true,
      category: 'Mobiles',
      discount: 15,
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless Bluetooth headphones',
      price: 80,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlWqRF_Qq04ADv_LQCPl12j3kvoiUe-yZta7aGz1_FWxzo9_eoIK9-cjbv&s=10',
      isAvailable: true,
      category: 'Accessories',
      discount: 10,
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Smart watch with fitness tracking',
      price: 120,
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbVGq6izU2DTMCRdco4mCt8yrMnSCjG7NH3WENraZopLsBH-nL5uEqURBJ&s=10',
      isAvailable: true,
      category: 'Wearables',
      discount: 0,
    },
    {
      id: 5,
      name: 'Keyboard',
      description: 'Mechanical gaming keyboard',
      price: 45,
      image:
        'https://urx.co.in/cdn/shop/files/black-1_02a5590f-56df-435a-b4f0-f793f5785e88.png?v=1790938152',
      isAvailable: false,
      category: 'Accessories',
      discount: 0,
    },
  ];

  RecivedId = 0;
  SelectedProduct: Product | undefined;

  constructor(private route: ActivatedRoute) {}
  ngOnInit() {
    this.RecivedId = Number(this.route.snapshot.paramMap.get('id'));
    this.SelectedProduct = this.ArrayOfProducts.find((product) => product.id === this.RecivedId);
  }
}
