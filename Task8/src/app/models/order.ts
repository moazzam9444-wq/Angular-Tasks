import { CartItem } from './cart-item';

export interface Order {
  id?: string;
  customerName: string;
  email: string;
  phoneNumber: string;
  deliveryAddress: string;
  products: CartItem[];
  totalPrice: number;
}
