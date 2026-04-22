import { Platform } from '@ionic/angular';
import { Injectable } from '@angular/core';
import {FCM} from '@ionic-native/fcm/ngx';
// import {Platform} from "@ionic-native/core"
@Injectable({
  providedIn: 'root'
})
export class FirebaseService {
  static TOKEN = null;
  constructor(
    private platform:Platform,
    private fcm:FCM
  ) { }

  async registerUserToken(){
    await this.platform.ready();
    const token = await this.fcm.getToken();
    console.log(token);
    FirebaseService.TOKEN = token;
    this.fcm.onTokenRefresh().subscribe(token=>{
        console.log(token);
        FirebaseService.TOKEN = token;
    })
  }
}
