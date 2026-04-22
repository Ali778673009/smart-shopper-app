import { Component, OnInit } from '@angular/core';
import { LoadingController, AlertController, ModalController, Platform } from '@ionic/angular';
import { ListService } from '../../services/list.service';
import { BehaviorSubject } from 'rxjs';
import { LatLngLiteral, LatLng , LatLngBounds} from '@agm/core';
import { FitBoundsService, FitBoundsAccessor } from '@agm/core/services/fit-bounds';
// import { LatLngBounds } from '@agm/core';
import { RegisterPage } from '../auth/register/register.page';
import { Router } from '@angular/router';
import { CallNumber } from '@ionic-native/call-number/ngx';
declare var google;
@Component({
  selector: 'app-locations',
  templateUrl: './locations.page.html',
  styleUrls: ['./locations.page.scss'],
})
export class LocationsPage implements OnInit {
  lat: number = 14.955702472190785;
  lng: number = 45.51997262500002;
  areas = [];
  cordnatesReady = new BehaviorSubject(false);
  constructor(
    private loadingCtrl:LoadingController,
    private listService:ListService,
    private alertCtrl:AlertController,
    private modalCtrl:ModalController,
    private router:Router,
    private callServices:CallNumber,
    private platform:Platform
  ) { 
    
  }

  ngOnInit() {
    this.getAllAreas();
  }
  async getAllAreas() {
    const loading = await this.loadingCtrl.create();
    loading.present();
    try {
      const areas = await this.listService.getAllAreas();
      console.log(areas);
      this.areas = areas.data;
      loading.dismiss();
      this.cordnatesReady.next(true);
    } catch (error) {
      loading.dismiss();
    }
  }


  getMap(ev : any){
    const bounds: LatLngBounds = new google.maps.LatLngBounds();
    this.cordnatesReady.subscribe(res=>{
      if(res){
        this.areas.map((d)=>{
          return {lat :  d.lat * 1 , lng : d.lng * 1};
        }).forEach((d)=>{
          bounds.extend(d);
        });
        // console.log(latLng);
        ev.fitBounds(bounds);
        ev.setZoom(5);
      }
    });
  }

  ngOnDestroy(): void {
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    this.cordnatesReady.unsubscribe();
  }

  async postionClick(area){
      const alertMsg = await this.alertCtrl.create({
        header : `هل انت من منطقة ${area.title}`,
        message : 'يمكنك التسجيل في التطبيق حيث وان التطبيق يغطي هذة المنطقة',
        mode : 'ios',
        buttons : [
          {
            text : 'التسجيل الان',
            handler : async()=>{
                // const modal = await this.modalCtrl.create({
                //   component : RegisterPage,
                //   componentProps : {selectedArea : area}
                // });
                // modal.present();
                this.router.navigate(['register'],{
                  queryParams : {
                    selectedArea : JSON.stringify(area),
                  }
                });
            }
          },
          {
            text : 'التواصل بالمندوب',
            handler : async()=>{
              try {
                await this.platform.ready()
                if(this.platform.is('cordova')){
                  this.callServices.callNumber(area.mobile,true).then(res=>{
                    console.log(res);
                  });
                }
              } catch (error) {

              }
              console.log(area.mobile);
            }
          },
          {
            text : 'إغلاق'
          }
        ]
      });
      alertMsg.present();
  }

}
