import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CondationsPageRoutingModule } from './condations-routing.module';

import { CondationsPage } from './condations.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CondationsPageRoutingModule,
    SharedModule
  ],
  declarations: [CondationsPage]
})
export class CondationsPageModule {}
