import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule, LoadingController, AlertController } from '@ionic/angular';

import { OrdersPageRoutingModule } from './orders-routing.module';

import { OrdersPage } from './orders.page';
import { SharedModule } from '../../shared/shared.module';
import { OrderItemComponent } from '../../components/order-item/order-item.component';
import { OrderDetailsComponent } from '../../components/order-details/order-details.component';
import { ReorderComponent } from '../../components/reorder/reorder.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OrdersPageRoutingModule,
    SharedModule
  ],
  declarations: [OrdersPage , OrderItemComponent , OrderDetailsComponent , ReorderComponent],
  entryComponents : [OrderDetailsComponent ,ReorderComponent ]

})
export class OrdersPageModule {
  
}
