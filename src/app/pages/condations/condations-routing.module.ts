import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CondationsPage } from './condations.page';

const routes: Routes = [
  {
    path: '',
    component: CondationsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CondationsPageRoutingModule {}
