import { Component, OnInit, Input } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SettingsService } from 'src/app/services/settings.service';
import { LoadingController, ModalController, ToastController } from '@ionic/angular';
import { AuthService } from 'src/app/services/auth.service';
import { CartService } from 'src/app/services/cart.service';
import { take ,map } from 'rxjs/operators';
import { CheckoutComponent } from 'src/app/shared/checkout/checkout.component';

@Component({
  selector: 'app-reorder',
  templateUrl: './reorder.component.html',
  styleUrls: ['./reorder.component.scss'],
})
export class ReorderComponent implements OnInit {
  cart_items$: Observable<Array<any>> = of([]);
  total_price$: Observable<number>  = of(0);
  items = [];
  @Input() order :any = null;
  settings  = null;
  constructor(
    private settingsService: SettingsService,
    private loadingCtrl: LoadingController,
    private modalCtrl: ModalController,
    private authService: AuthService,
    private cartService: CartService,
    private toastCtrl:ToastController
  ) {
    
  }

  ngOnInit() {
    console.log(this.order.productOrders);
    this.cart_items$ = of(this.order.productOrders.map((p)=>{
       p.data = {
         title : p.product_name,
         price : p.price,
         id : p.product_id
       };  
       p.qt = p.quantity;
      return p;
    }));
    this.cart_items$.subscribe(res => this.items = (res));
    this.calcuate();
  }

  async calcuate() {
    try {
      this.total_price$ = this.cart_items$
      .pipe(
        map((items) => {
          // alert("Hisham2")
          return items.map(res => {
            return res.qt * res.data.price;
          }).reduce((total , current) => total + current);
  
        })
      );
      
    } catch (error) {
      
    }
    const loading = await this.loadingCtrl.create();
    loading.present();
    try {
      const settings = await this.settingsService.setSettings();
      this.settings = settings.data;
      console.log(this.settings);
      loading.dismiss();
    } catch (error) {
      console.log(error);
      loading.dismiss();
      this.modalCtrl.dismiss();
    }
  }

  async checkout() {

    // await this.modalCtrl.dismiss();
                
    const cartItems = [];
    const loading = await this.loadingCtrl.create();
    loading.present();
    this.cart_items$
    .pipe(take(1))
    .subscribe(async (res) => {
        const user: any = await this.authService.info;
        const token = user.access_token;
        console.log(token);
        
        res.forEach((item) => {
          cartItems.push({
            product_id : item.id,
            product_qty : item.qt
          });
        });
        console.log(cartItems);

        try {
          const checkoutResult: any = await this.cartService.checkout(cartItems , user);
          loading.dismiss();
          if (checkoutResult.status) {
              if (checkoutResult.data.error) {
                  if(checkoutResult.data.items){
                     const product_id =checkoutResult.data.items[0].item.product_id;
                     console.log(product_id,this.items);
                     const product : any = this.items.filter(item=>item.id == product_id)[0];
                     console.log(product);
                     const toast = await this.toastCtrl.create({
                       message : `الكمية المطلوبة للمنتج ${product.data.title} يجب ان تكون ${product.data.number_order_max}`,
                       position : 'bottom',
                       duration : 3000
                     });
                     toast.present();
                     return;
                  }
                  const toast = await this.toastCtrl.create({
                    message : checkoutResult.data.message,
                    position : 'bottom',
                    duration : 3000
                  });
                  toast.present();
                  // this.refreshTheCart();
              } else {
                await this.modalCtrl.dismiss();
                const checkOutModal = await this.modalCtrl.create({
                  component : CheckoutComponent,
                  componentProps : {
                    data : checkoutResult.data
                  }
                })
                checkOutModal.present();
                const toast = await this.toastCtrl.create({
                  message : checkoutResult.data.message,
                  position : 'bottom',
                  duration : 6000
                });
                toast.present();

                this.refreshTheCart();
              }
          }
          console.log(checkoutResult);
        } catch (error) {
          console.error(error);
        }

    });

  }
  refreshTheCart() {
    this.cartService.reset();
  }


  deleteFromOrder(ev){
    this.cart_items$ = this.cart_items$.pipe(
      map((items)=>{
        console.log();
          return items.filter((item)=>item.data.id != ev);
      })
    )
    this.calcuate();
    console.log(ev);
  }

}
