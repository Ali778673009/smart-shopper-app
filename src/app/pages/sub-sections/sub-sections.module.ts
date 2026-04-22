import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SubSectionsPageRoutingModule } from './sub-sections-routing.module';

import { SubSectionsPage } from './sub-sections.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SubSectionsPageRoutingModule,
    SharedModule
  ],
  declarations: [SubSectionsPage]
})
export class SubSectionsPageModule {}
