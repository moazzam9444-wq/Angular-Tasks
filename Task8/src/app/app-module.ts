import {
  NgModule,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { NotFount } from './not-fount/not-fount';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { provideHttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ProductManagement } from './product-management/product-management';
import { UpdateProduct } from './update-product/update-product';

@NgModule({
  declarations: [
    App,
    Home,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    NotFount,
    Cart,
    Checkout,
    OrderConfirmation,
    ProductManagement,
    UpdateProduct,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideClientHydration(),
    provideHttpClient(),
    provideZoneChangeDetection(),
  ],
  bootstrap: [App],
})
export class AppModule {}
