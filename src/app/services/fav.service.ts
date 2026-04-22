import { endpoints } from './../apis';
import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { ToastController, AlertController } from '@ionic/angular';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class FavService {
  
  constructor(private  storage:Storage , 
    private http:HttpClient,
    private toast:ToastController,
    private alertCtrl:AlertController
    ) { 
    FavService.stor = this.storage;
    FavService.http2 = http;
    FavService.toastCtrl = toast;
    FavService.alertCtrl = alertCtrl;

    
  }
  static items : BehaviorSubject<Array<any>> = new BehaviorSubject([]);
  static data = [];
  static stor:Storage ;
  static http2:HttpClient;
  static toastCtrl:ToastController;
  static alertCtrl : AlertController

  static addToFav(id: any,data) {
    let userlogedIn = false;
    AuthService.logedIn.subscribe(res=>{
      userlogedIn = res;
    });
    if(!userlogedIn){
      FavService.showMessage();
      return false;
    }
    FavService.data.push({id , data ,qt : 1});
    FavService.items.next(FavService.data);
    FavService.stor.set('fav',FavService.data);
    try {
      FavService.stor.get('user').then(res=>{
        if(res){
          FavService.http2.post(`${environment.apiUrl}/${endpoints.addFavorite}?access-token=${res.access_token}`,{
            product_id : id
          }).subscribe(async(res:any)=>{
            if(res.status){
              if(res.data.message){
                  const a = await FavService.toastCtrl.create({
                    message : res.data.message,
                    position : "bottom",
                    duration : 4000
                  });
                  a.present();
              }
            }
          },async(err)=>{
            FavService.removeFromFav(id);
            const a = await FavService.toastCtrl.create({
              message : 'لم يتم إضافة المنتج للمفضلة راجع اتصالك بالانترنت',
              position : "bottom",
              duration : 4000
            });
            a.present();
          })
        } else {
          FavService.removeFromFav(id);
        }
      })
    } catch (error) {
      
    }
  }
  static async  showMessage() {
    const alert = await this.alertCtrl.create({
      header : 'إضافة للمفضلة',
      message : 'يتوجب عليك التسجيل للإضافة للمفضلة',
      mode : "ios",
      buttons : [{
        text : 'إغلاق',
        
      }]
    });

    alert.present();
  }

  static removeFromFav(id){
    console.log(id);
    console.log(FavService.data);
    FavService.data = FavService.data.filter(d=>d.id != id);
    FavService.items.next(FavService.data);
    FavService.stor.set('fav' , FavService.data);


    try {
      FavService.stor.get('user').then(res=>{
        if(res){
          FavService.http2.post(`${environment.apiUrl}/${endpoints.deleteFavorite}?access-token=${res.access_token}`,{
            product_id : id
          }).subscribe(async(res:any)=>{
            if(res.status){
              if(res.data.message){
                  const a = await FavService.toastCtrl.create({
                    message : res.data.message,
                    position : "bottom",
                    duration : 4000
                  });
                  a.present();
              }
            }
          },async(err)=>{
            FavService.removeFromFav(id);
            const a = await FavService.toastCtrl.create({
              message : 'لم يتم إضافة المنتج للمفضلة راجع اتصالك بالانترنت',
              position : "bottom",
              duration : 4000
            });
            a.present();
          })
        } else {
          FavService.removeFromFav(id);
        }
      })
    } catch (error) {
      
    }
  }

  async setData() {
    
    const favData = await this.storage.get('fav');
    console.log(favData);
    if(favData){
      // alert("Hisham")
      FavService.items.next(favData);
      FavService.data = favData;

    }

  }

  getFavFromServer(data: any,page=1) {
    // this.http.get()
    const access_token = data.access_token;
    this.http.get(`${environment.apiUrl}/${endpoints.favs}?page=${page}&access-token=${access_token}`)
    .subscribe((res:any)=>{
        const products = (res.data.items as Array<any>).map((pro:any)=>{
          pro.product.id = pro.product.id * 1;
          return {id:(pro.product.id * 1),data:pro.product,qt:1};
        });

        this.storage.set('fav' , products);
        this.setData();

        console.log(products);

    })
    console.log(data);
  }
}
