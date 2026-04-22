import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ListService } from '../../services/list.service';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-search-filter',
  templateUrl: './search-filter.component.html',
  styleUrls: ['./search-filter.component.scss'],
})
export class SearchFilterComponent implements OnInit {
  @Input() selected = null;
  @Input() mainCatId = null;
  @Input() subCatId = null;
  selectedCat = 'all';
  cats : any = [];  
  @Input() type = null;
  loading = true;
  error = false;
  constructor(
    private modalCtrl:ModalController, 
    private listService:ListService ,
  ) {
    console.log(this.selected)
     
   }

  ngOnInit() {
    if(this.type === 'main'){
      this.getMainCats();
    } else if(this.type === 'sub') {
      this.getSubCats();
    } else if(this.type === 'sort'){
      this.getSortBy();
    } else {
      this.getProductCats();
    }
     
  }
  getSortBy() {
    this.loading = false;
    this.error = false;
    this.cats = [
      {
        id : 'price',
        title : 'السعر من الاقل للاكثر'
      },
      {
        id : '-price',
        title : 'السعر من الاكثر للأقل'
      }
    ];

    try {
      this.selectedCat = this.cats.filter((d)=>{
           return d.id === this.selected;
      })[0];

      if(!this.selectedCat){
        this.selectedCat = 'all';
      }
    } catch (error) {
      this.selectedCat = 'all';
    }
  }
 async getProductCats() {
    this.loading = true;
    this.error = false;
    try {
      const cats = await this.listService.getEndCats(this.subCatId);
      this.cats = cats.data;
      try {
        this.selectedCat = this.cats.filter((d)=>{
             return d.id === this.selected;
        })[0];

        if(!this.selectedCat){
          this.selectedCat = 'all';
        }
      } catch (error) {
        this.selectedCat = 'all';
      }
      this.loading = false;
    } catch (error) {
      this.error = true;
      this.loading = false;
    }
  }
  async getSubCats() {
    this.loading = true;
    this.error = false;
    try {
      const cats = await this.listService.getSubCats(this.mainCatId);
      this.cats = cats.data;
      try {
        
        this.selectedCat = this.cats.filter((d)=>{
             return d.id === this.selected
        })[0];

        if(!this.selectedCat){
          this.selectedCat = 'all';
        } 
      } catch (error) {
        
        this.selectedCat = 'all';
      }
      this.loading = false;

      
    } catch (error) {
      this.error = true;
      this.loading = false;
    }
  }
  async getMainCats() {
    this.loading = true;
    this.error = false;
    try {
      const cats = await this.listService.getMainCats();
      this.cats = cats.data;
      try {
        
        this.selectedCat = this.cats.filter((d)=>{
             return d.id === this.selected
        })[0];

        if(!this.selectedCat){
          this.selectedCat = 'all';
        } 
      } catch (error) {
        
        this.selectedCat = 'all';
      }
      this.loading = false;

      
    } catch (error) {
      this.error = true;
      this.loading = false;
    }
  }

  close(){
    this.modalCtrl.dismiss();
  }

  selectedItem(){
    this.modalCtrl.dismiss(this.selectedCat);
  }

}
