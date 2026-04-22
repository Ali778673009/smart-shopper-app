import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SearchPageRoutingModule } from './search-routing.module';

import { SearchPage } from './search.page';
import { SharedModule } from '../../shared/shared.module';
import { SearchFilterComponent } from '../../components/search-filter/search-filter.component';
import { SearchResultComponent } from '../../components/search-result/search-result.component';
import { ProductDetailsPage } from '../product-details/product-details.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SearchPageRoutingModule,
    SharedModule
  ],
  declarations: [SearchPage , SearchFilterComponent , SearchResultComponent ],
  entryComponents : [SearchFilterComponent , SearchResultComponent ]
  
})
export class SearchPageModule {}
