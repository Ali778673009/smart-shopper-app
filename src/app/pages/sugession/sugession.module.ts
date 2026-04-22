import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SugessionPageRoutingModule } from './sugession-routing.module';

import { SugessionPage } from './sugession.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IonicModule,
    SugessionPageRoutingModule,
    SharedModule
  ],
  declarations: [SugessionPage]
})
export class SugessionPageModule {}
