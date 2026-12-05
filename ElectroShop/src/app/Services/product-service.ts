import { Categories } from '../categories/categories';
import { Product } from '../models/product';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Dell Inspiron',
      description: 'Powerful laptop for work and study.',
      price: 650,
      category: 'Laptops',
      image: 'https://mcc-jo.com/wp-content/uploads/2021/02/Dell-Inspiron-3580-3-1.jpg',
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 2,
      name: 'HP Pavilion',
      description: 'Reliable laptop for everyday use.',
      price: 550,
      category: 'Laptops',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJ3BP5vTNPInTmizWhGc6dG0LWfIw8Yn3CiT9fUi_isJ3ZqNV-_UWg790j&s=10',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 3,
      name: 'MacBook Air',
      description: 'Lightweight laptop with excellent performance.',
      price: 950,
      category: 'Laptops',
      image: 'https://estorejo.com/cdn/shop/files/MacBook_Air_15_M2_p2.png?v=1754215638',
      isAvailable: false,
      discount: 0.1,
    },
    {
      id: 4,
      name: 'iPhone 16',
      description: 'Smartphone with an advanced camera.',
      price: 850,
      category: 'Smartphones',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv0UqrrYVFW2IQsJ_MIgk2vqVy6mjWzSbWbeFidGni_w&s=10',
      isAvailable: true,
      discount: 0.05,
    },
    {
      id: 5,
      name: 'Samsung Galaxy S24',
      description: 'Smartphone with a high-quality display.',
      price: 700,
      category: 'Smartphones',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTf_FTzAYn5At6lkqSIMepftMrd4nvhW101v0ol5kCCtw&s=10',
      isAvailable: true,
      discount: 0.2,
    },
    {
      id: 6,
      name: 'Wireless Mouse',
      description: 'Comfortable wireless mouse.',
      price: 25,
      category: 'Accessories',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRStgyoLq01wc-BBl1iePRYN54UPuaVh9s1EpwfQd02LlGX1Jp4IqE9Glam&s=10',
      isAvailable: true,
      discount: 0,
    },
    {
      id: 7,
      name: 'Mechanical Keyboard',
      description: 'Mechanical keyboard with RGB lighting.',
      price: 65,
      category: 'Accessories',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYowAanSo4Gp4kGV3YKIeo5mlfmDgH-GRm-45b05lQvDjLfg6uwcgBktE&s=10',
      isAvailable: true,
      discount: 0.25,
    },
    {
      id: 8,
      name: 'Wireless Headphones',
      description: 'Headphones with noise cancellation.',
      price: 90,
      category: 'Accessories',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQjEvous6-dn4lSDMmpLRrkUwpGFGBG329SYLWLcX6Kbw&s=10',
      isAvailable: false,
      discount: 0,
    },
    {
      id: 9,
      name: 'PlayStation 5',
      description: 'Gaming console with high performance.',
      price: 450,
      category: 'Gaming',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRS3mIKA-9fVoChNr_3YAhxVKzxYjarJHeiDV6HjN9DsBl02JVnFawPjDAf&s=10',
      isAvailable: true,
      discount: 0.1,
    },
    {
      id: 10,
      name: 'Gaming Monitor',
      description: '144Hz monitor for smooth gaming.',
      price: 220,
      category: 'Gaming',
      image:
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4UqIHhqhsDhpuou65TXeGqJOt5rSTB8OGjf54Z2BAC3xRpXy_aT-3Vs4&s=10',
      isAvailable: true,
      discount: 0.15,
    },
    {
      id: 11,
      name: 'Smart TV',
      description: '55-inch 4K smart television.',
      price: 400,
      category: 'Home Appliances',
      image:
        'https://leaders.jo/wp-content/uploads/2026/07/%D8%B3%D8%A7%D9%85%D8%B3%D9%88%D9%86%D8%AC-%D8%AA%D9%84%D9%81%D8%B2%D9%8A%D9%88%D9%86-%D8%B3%D9%85%D8%A7%D8%B1%D8%AA-65-%D8%A5%D9%86%D8%B4-4k-%D9%85%D9%8A%D9%86%D9%8A-%D9%84%D9%8A%D8%AF-20262.webp',
      isAvailable: true,
      discount: 0.3,
    },
    {
      id: 12,
      name: 'Air Fryer',
      description: 'Digital air fryer for everyday cooking.',
      price: 85,
      category: 'Home Appliances',
      image: 'https://www.dumyah.com/image/cache/data/2026/04/1776862214827914725-800x800.webp',
      isAvailable: false,
      discount: 0,
    },
  ];
  getProducts(): Product[] {
    return this.products;
  }
  getProductById(id: Number): Product | undefined {
    return this.products.find((product) => product.id === id);
  }
  getCategories() {
    return [...new Set(this.products.map((p) => p.category))];
  }

  //   getCategories(): string[] {

  //   let categories = this.products.map(p => p.category);

  //   let uniqueCategories = new Set(categories);

  //   let newArray = [...uniqueCategories];

  //   return newArray;
  // }

  getProductsByCategory(category: string) {
    return this.products.filter((p) => p.category === category);
  }

  getDiscountedProducts(): Product[] {
    return this.products.filter((p) => p.discount > 0);
  }
}
