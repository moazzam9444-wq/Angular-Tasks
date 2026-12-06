import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { NotFount } from './not-fount/not-fount';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { Checkout } from './checkout/checkout';
import { Cart } from './cart/cart';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'product-details/:id', component: ProductDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: 'orderconfirmation', component: OrderConfirmation },
  { path: 'checkout', component: Checkout },
  { path: 'cart', component: Cart },
  { path: '**', component: NotFount },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
