import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SubSectionsPage } from './sub-sections.page';

const routes: Routes = [
  {
    path: '',
    component: SubSectionsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SubSectionsPageRoutingModule {}
