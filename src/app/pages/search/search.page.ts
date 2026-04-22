import { ActivatedRoute } from '@angular/router';
import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { SearchFilterComponent } from '../../components/search-filter/search-filter.component';
import { SearchResultComponent } from '../../components/search-result/search-result.component';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
})
export class SearchPage implements OnInit {
  back = null;
  mainCat = null;
  sortBy = null;
  subCat = null;
  productCat = null;
  keyword = null;
  constructor(
    private activatedRoute: ActivatedRoute,
    private modalCtrl: ModalController
  ) {
    this.back = this.activatedRoute.snapshot.queryParamMap.get('back');
   }

  ngOnInit() {
  }


  async selectMainCat() {
    // alert(this.mainCat)
      const modal = await this.modalCtrl.create({
        component : SearchFilterComponent,
        componentProps : {selected : this.mainCat ? this.mainCat.id : "all" , type: 'main'},
        cssClass : 'filter-popup'
      });

      modal.present();

      const res = await modal.onDidDismiss();
      // console.log(res);
      if(res.data) {
         if(res.data === 'all') {
           this.mainCat = null;
         } else {
           this.mainCat = res.data;
         }
       }
  }


  async selectSubCat(){


    const modal = await this.modalCtrl.create({
      component : SearchFilterComponent,
      componentProps : {selected : this.subCat ? this.subCat.id : "all" , type: 'sub' , mainCatId : this.mainCat.id},
      cssClass : 'filter-popup'
    });

    modal.present();

    const res = await modal.onDidDismiss();
    // console.log(res);
    if(res.data) {
       if(res.data === 'all') {
         this.subCat = null;
       } else {
         this.subCat = res.data;
       }
     }
  }

  async selectSortedBy(){
    const modal = await this.modalCtrl.create({
      component : SearchFilterComponent,
      componentProps : {selected : this.sortBy ? this.sortBy.id : "all" , type: 'sort'},
      cssClass : 'filter-popup'
    });

    modal.present();

    const res = await modal.onDidDismiss();
    // console.log(res);
    if(res.data) {
       if(res.data === 'all') {
         this.sortBy = null;
       } else {
         this.sortBy = res.data;
       }
     }
  }

  async selectProductCat(){
    const modal = await this.modalCtrl.create({
      component : SearchFilterComponent,
      componentProps : {selected : this.productCat ? this.productCat.id : "all" , type: 'product' , subCatId : this.subCat.id},
      cssClass : 'filter-popup'
    });

    modal.present();

    const res = await modal.onDidDismiss();
    // console.log(res);
    if(res.data) {
       if(res.data === 'all') {
         this.productCat = null;
       } else {
         this.productCat = res.data;
       }
     }
  }


  async searchResult(){
      const modal = await this.modalCtrl.create({
        component : SearchResultComponent,
        componentProps:{
          mainCat : this.mainCat,
          subCat : this.subCat,
          sortBy : this.sortBy,
          productCat : this.productCat,
          keyword : this.keyword
        }
      });

      modal.present();
  }

  searchNow(ev){
    console.log(ev);
    this.searchResult();
  }

}
