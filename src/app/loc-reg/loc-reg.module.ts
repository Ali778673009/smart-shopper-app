import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RegisterPage } from '../pages/auth/register/register.page';
import { IonicModule } from '@ionic/angular';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [],
  entryComponents : [],
  imports: [
    CommonModule,
    IonicModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,

  ],
  exports : []
})
export class LocRegModule { }
