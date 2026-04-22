import { Component, OnInit, Input } from '@angular/core';
import { ListService } from '../../services/list.service';
import { ModalController } from '@ionic/angular';
import { ProductDetailsPage } from 'src/app/pages/product-details/product-details.page';

@Component({
  selector: 'app-search-result',
  templateUrl: './search-result.component.html',
  styleUrls: ['./search-result.component.scss'],
})
export class SearchResultComponent implements OnInit {
  @Input() mainCat = null;
  @Input() subCat = null;
  @Input() sortBy = null;
  @Input() productCat = null;
  @Input() keyword = null;
  results = [];
  filters = "";
  sort = "";
  page = 1;
  loading = true;
  error = false;
  nextPage = null;
  constructor(
    private listService:ListService,
    private modalCtrl:ModalController
  ) { }

  ngOnInit() {
    this.makeUrlSegmentsForSearch();
    this.getAllProducts();
  }

  close(){
      this.modalCtrl.dismiss();
  }
  async getAllProducts() {
    // this.loading = true;
    // this.error = false;
    try {
      const result : any = await this.listService.search(this.filters+''+this.sort , this.page);
      this.results = this.results.concat(result.data.items);
      this.nextPage = result.data._links.next;
      this.loading = false;
      this.error = false;
      console.log(result);
    } catch (error) {
      this.error = true;
      this.loading = false;
      console.error(error);
    }
  }
  makeUrlSegmentsForSearch() {
    // alert(this.keyword)
    if(this.keyword){
      this.filters += 'filter[title][like]=' + this.keyword + "&";
    }
    if(this.mainCat){
      this.filters += 'category_main_id=' + this.mainCat.id + "&";
    }

    if(this.subCat){

      this.filters += 'category_sub_id=' + this.subCat.id + "&";
    }

    if(this.productCat){
      this.filters += 'category_product_id=' + this.productCat.id + "&";
    }

    
    if(this.sortBy){
      this.sort += 'sort='+this.sortBy.id+'&';
    }

    
    
  }

  
  async openProductDetails(ev){
    const modal = await this.modalCtrl.create({
      component : ProductDetailsPage,
      componentProps : {
        product : ev
      }
    })
    modal.present();
}

  async loadData(ev){
    if(!this.nextPage){
      ev.target.disabled = true;
      return false;
    }
    try {
      this.page= this.page+1;
      await this.getAllProducts();
      ev.target.complete();
      
    } catch (error) {
      ev.target.complete();
    }

  }
}
