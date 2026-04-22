import { endpoints } from './../apis';
import { environment } from './../../environments/environment';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { LoadingController, AlertController } from '@ionic/angular';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  
  static alertCtrl;
  constructor(
    private  storage:Storage,
    private http:HttpClient,
    private loadingCtrl:LoadingController,
    private alertCtrl : AlertController
  ) { 
    CartService.stor = this.storage;
    CartService.alertCtrl = alertCtrl;
    
  }
  
  
  
  static items : BehaviorSubject<Array<any>> = new BehaviorSubject([]);
  static data = [];
  static stor ;

  static addToCart(id: any,data) {
    let userlogedIn = false;
    AuthService.logedIn.subscribe(res=>{
      userlogedIn = res;
    });
    if(!userlogedIn){
      CartService.showMessage();
      return false;
    }
    CartService.data.push({id , data ,qt : 1});
    CartService.items.next(CartService.data);
    CartService.stor.set("cart",CartService.data);

  }

  static removeFromCart(id){
    console.log(id);
    console.log(CartService.data);
    CartService.data = CartService.data.filter(d=>d.id != id);
    CartService.items.next(CartService.data);
    CartService.stor.set("cart" , CartService.data);
  }

  static updateCart(id , qt) {
     CartService.data = CartService.data.map(d=>{
      if(d.id == id) {
        d.qt = qt;
      }
      return d;
     });
     CartService.items.next(CartService.data);
     CartService.stor.set("cart" , CartService.data);
  }

  static async  showMessage() {
    const alert = await this.alertCtrl.create({
      header : 'إضافة للسلة',
      message : 'يتوجب عليك التسجيل للإضافة للسلة',
      mode : "ios",
      buttons : [{
        text : 'إغلاق',
        
      }]
    });

    alert.present();
  }

  async setData() {
    const cartData = await this.storage.get("cart");
    console.log(cartData);
    if(cartData){
      CartService.items.next(cartData);
      CartService.data = cartData;

    }

  }

  checkout(cartItems: any[], user: any) {
    return this.http.post(`${environment.apiUrl}/${endpoints.checkout}?access-token=${user.access_token}`,{
      cartItems, info : {
        name : user.name,
        mobile : user.mobile,
        address : user.address,
        area_id : user.area_id
      }
    }).toPromise();
  }

  reset() {
   CartService.items.next([]);
   this.storage.remove('cart');
   CartService.data = [];
  }
}
