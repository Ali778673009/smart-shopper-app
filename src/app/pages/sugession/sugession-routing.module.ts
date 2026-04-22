import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SugessionPage } from './sugession.page';

const routes: Routes = [
  {
    path: '',
    component: SugessionPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SugessionPageRoutingModule {}
