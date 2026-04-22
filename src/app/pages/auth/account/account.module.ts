import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, FormGroup, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AccountPageRoutingModule } from './account-routing.module';

import { AccountPage } from './account.page';
import { SharedModule } from '../../../shared/shared.module';
import { AvatarComponent } from '../../../components/avatar/avatar.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AccountPageRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule
    
  ],
  declarations: [AccountPage , AvatarComponent]
})
export class AccountPageModule {}
