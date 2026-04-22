import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { FavsPageRoutingModule } from './favs-routing.module';

import { FavsPage } from './favs.page';
import { SharedModule } from '../../shared/shared.module';
import { FavItemComponent } from '../../components/fav-item/fav-item.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    FavsPageRoutingModule,
    SharedModule
  ],
  declarations: [FavsPage , FavItemComponent]
})
export class FavsPageModule {}
