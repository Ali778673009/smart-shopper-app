import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { EndSectionsPageRoutingModule } from './end-sections-routing.module';

import { EndSectionsPage } from './end-sections.page';
import { SharedModule } from '../../shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    EndSectionsPageRoutingModule,
    SharedModule
  ],
  declarations: [EndSectionsPage]
})
export class EndSectionsPageModule {}
