export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnail: string;
  stock: number;
  discountPercentage: number;
  rating: number;
  brand?: string;
}
