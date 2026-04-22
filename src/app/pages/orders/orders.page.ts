import { AuthService } from '../../services/auth.service';
import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { LoadingController, AlertController, ModalController } from '@ionic/angular';
import { OrderDetailsComponent } from '../../components/order-details/order-details.component';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.page.html',
  styleUrls: ['./orders.page.scss'],
})
export class OrdersPage implements OnInit {
  loading = true;
  error = false; 
  orders :Array<any> = [];
  page = 1;
  has_other_page = true;
  token = null;
  loader : HTMLIonLoadingElement = null;
  constructor(
    private authService:AuthService,
    private loadingCtrl:LoadingController,
    private alertCtrl:AlertController,
    private modalCtrl:ModalController
  ) { }

  

    async startDelete(ev){
      // const alertAsk = await this.alertCtrl.create({
      //   header: 'تاكيد الحذف',
      //   message : 'تاكيد حذف هذا الطلب',
      //   mode : 'ios',
      //   buttons : [
      //     {
      //       text : 'تاكيد',
      //       handler : ()=>{
              
      //       }
      //     }
      //   ]
      // })
      this.loader = await this.loadingCtrl.create();
      this.loader.present();
      
    }

    async endDelete(ev){
      await this.loader.dismiss();
      console.log(ev);
      if(ev){
        this.alertDeleting(ev);
      }
    }

  
  async orderDetails(order){
    const modal = await this.modalCtrl.create({
      component : OrderDetailsComponent,
      componentProps : {order}
    });

    modal.present();
  }

  async alertDeleting(ev: any) {
    const alertAsk = await this.alertCtrl.create({
        header: 'حذف الطلب',
        message : 'تم حذف الطلب بنجاح',
        mode : 'ios',
        buttons : [
          {
            text : 'إغلاق',
            handler : ()=>{
              
            }
          }
        ]
      });
      alertAsk.present();
  }

  ngOnInit() {
    this.getData();
  }

  private getData() {
    AuthService.logedIn
    .pipe(take(1))
    .subscribe(res => {
      this.token = res.access_token;
      this.getOrdersOfUser(res.access_token);
    });
  }

  async getOrdersOfUser(token){
    this.loading = true;
    this.error = false;
    try {
      const orders = await this.authService.getOrdersOfUser(token , this.page);
      console.log(orders);
      try {
        this.has_other_page = orders.data._links.next ? true : false;
      } catch (error) {
        this.has_other_page = false;
      }
      this.orders = this.orders.concat(orders.data.items.map((d)=>{
        // console.log(d);
        d.created_at = new Date(d.created_at * 1000);
        return d;
      }));
      console.log(this.orders)
      this.loading = false;
      this.error = false;
    } catch (error) {
      this.error = true;
      this.loading = false;
      console.log(error);
    }
    
    return true;

  }
      async loadData(ev){
          console.log(ev);
          if(!this.has_other_page){
            ev.target.disabled = true;
            return ;
          }

          try {
            this.page = this.page + 1;
            await this.getOrdersOfUser(this.token);
            ev.target.complete();
          } catch (error) {
            ev.target.complete();
          }

      }



}
