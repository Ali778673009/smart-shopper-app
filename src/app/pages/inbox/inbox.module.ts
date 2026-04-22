import { InboxDetailsComponent } from './../../components/inbox-details/inbox-details.component';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InboxPageRoutingModule } from './inbox-routing.module';

import { InboxPage } from './inbox.page';
import { SharedModule } from 'src/app/shared/shared.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InboxPageRoutingModule,
    SharedModule
  ],
  declarations: [InboxPage , InboxDetailsComponent],
  entryComponents : [InboxDetailsComponent]
})
export class InboxPageModule {}
