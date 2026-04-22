import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { HelpPageRoutingModule } from './help-routing.module';

import { HelpPage } from './help.page';
import { SharedModule } from '../../shared/shared.module';
import { ExpandableComponent } from '../../components/expandable/expandable.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    HelpPageRoutingModule,
    SharedModule  
  ],
  declarations: [HelpPage,ExpandableComponent]
})
export class HelpPageModule {}
