import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IProduct, IProductRes } from '../../models/product';
import { ListService } from '../../services/list.service';
import { ModalController } from '@ionic/angular';
import { ProductDetailsPage } from '../product-details/product-details.page';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  templateUrl: './products.page.html',
  styleUrls: ['./products.page.scss'],
})
export class ProductsPage implements OnInit {
  back = null;
  title = 'المنتجات';
  eid = null;
  loading = true;
  error = false;
  products : IProduct[] = [];
  offers = null;
  mainCat = null;
  page = 1;
  nextPage = null;
  constructor(
    private activatedRoute:ActivatedRoute,
    private listService:ListService,
    private modalCtrl:ModalController
    ) { 
    const data = this.activatedRoute.snapshot.queryParams;
    const sentData = this.activatedRoute.snapshot.data;
    // console.log(sentData);
    // console.log(data);

    if(data.back){
      this.back = data.back;
    }
    if(data.title){
      this.title = data.title;
    }
    if(data.id){
      this.eid = data.id;
    }
    if(sentData.offers){
      this.offers = 1;
      this.title = "تخفيضات"
    }
  }
  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    this.getProducts();
    CartService.items.subscribe(res=>console.log(res))
  }
  ngOnInit() {
    
  }
  async getProducts() {
    // this.loading = true;
    // this.error = false;
    // alert("Hisham")
    try {
      const productReq : IProductRes = await this.listService
      .getProducts(this.eid , this.offers , this.mainCat , this.page);
      this.products  = this.products.concat(productReq.data.items) ;
      this.nextPage = productReq.data._links.next;
      console.log(productReq);
      this.loading =false;
      this.error = false;
    } catch (error) {
      console.error(error);
      this.loading = false;
      this.error = true;
    }
    return true;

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


  filterChanged(ev){
      // alert(ev);
      this.loading = true;
      this.products = [];
      if(ev === 'all'){
        this.mainCat = null;
      } else {
        this.mainCat = ev;
        console.log(ev);
      }

      this.getProducts();
  }


  async loadData(ev){
    console.log(ev.target);
    if(!this.nextPage){
      ev.target.disabled = true;
      return false;
    }
    try {
      this.page= this.page+1;
      await this.getProducts();
      ev.target.complete();
      
    } catch (error) {
      ev.target.complete();
    }


  }

}
