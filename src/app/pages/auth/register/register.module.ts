import { SharedModule } from './../../../shared/shared.module';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { RegisterPageRoutingModule } from './register-routing.module';

import { RegisterPage } from './register.page';
import { AreasComponent } from '../../../components/areas/areas.component';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RegisterPageRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
    
  ],
  declarations: [RegisterPage],
  entryComponents : []
})
export class RegisterPageModule {}
