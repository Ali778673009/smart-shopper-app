import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LocationsPageRoutingModule } from './locations-routing.module';

import { LocationsPage } from './locations.page';
import { SharedModule } from '../../shared/shared.module';
import { AgmCoreModule } from '@agm/core';
import { RegisterPage } from '../auth/register/register.page';
import { LocRegModule } from '../../loc-reg/loc-reg.module';


@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LocationsPageRoutingModule,
    SharedModule,
    LocRegModule,
    AgmCoreModule.forRoot({
      apiKey: 'AIzaSyBu7JwWhON_j4bryVxLUjIPeuXn_6vRte8'
    })
  ],
  declarations: [LocationsPage],
  
  
})
export class LocationsPageModule {
  
}
