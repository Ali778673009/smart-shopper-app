import { IonicModule } from '@ionic/angular';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductComponent } from './product/product.component';
import { ToolbarComponent } from './toolbar/toolbar.component';
import { FooterComponent } from './footer/footer.component';
import { SingleProductComponent } from './single-product/single-product.component';
import { ItemLoadingComponent } from './item-loading/item-loading.component';
import { InternetConnectionComponent } from './internet-connection/internet-connection.component';
import { NoDataComponent } from './no-data/no-data.component';
import { FiltersComponent } from '../components/filters/filters.component';
import { RoundNumberPipe } from '../round-number.pipe';
import { CartPage } from '../pages/cart/cart.page';
import { CartItemComponent } from '../components/cart-item/cart-item.component';
import { FormsModule ,ReactiveFormsModule } from '@angular/forms';
import { CheckoutComponent } from './checkout/checkout.component';
import { IconComponent } from './icon/icon.component';
import { IconsModule } from '../icons/icons.module';
import { ProductDetailsPage } from '../pages/product-details/product-details.page';



@NgModule({
  declarations: [
    ProductComponent,
    ToolbarComponent,
    FooterComponent,
    SingleProductComponent,
    ItemLoadingComponent,
    InternetConnectionComponent,
    NoDataComponent,
    FiltersComponent,
    RoundNumberPipe,
    CartPage , 
    CartItemComponent,
    CheckoutComponent,
    ProductDetailsPage
    
    
  ],
  imports: [
    CommonModule,
    IonicModule,
    FormsModule,
    ReactiveFormsModule,
    IconsModule
    
    
  ],
  exports : [
    ProductComponent,
    ToolbarComponent,
    FooterComponent,
    SingleProductComponent,
    ItemLoadingComponent,
    InternetConnectionComponent,
    NoDataComponent,
    FiltersComponent,
    RoundNumberPipe,
    CartPage , 
    CartItemComponent,
    CheckoutComponent,
    IconsModule,
    ProductDetailsPage
    // FormsModule,
    // ReactiveFormsModule
  ],
  entryComponents : [CartPage ,CheckoutComponent,ProductDetailsPage]
})
export class SharedModule { }
