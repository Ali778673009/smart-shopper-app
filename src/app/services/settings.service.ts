import { Storage } from '@ionic/storage';
import { Injectable } from '@angular/core';
import { ListService } from './list.service';
import { HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
import { endpoints } from '../apis';

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  
  

  constructor(
    private http:HttpClient,
    private storage :Storage
    ) { 

  }
  async setSettings() {
    try {
      const settings = await this.getSettings();
      return this.storage.set("settings" , settings);
    } catch (error) {
      return null;
    }
  }

   getSettings() {
    return this.http.get(`${environment.apiUrl}/${endpoints.settings}`).toPromise();
  }
  
  allSettings(){
    return this.storage.get("settings");
  }
  
  getShippingPrice(access_token) {
    return this.http.get(`${environment.apiUrl}/${endpoints.shipping_price}?access-token=${access_token}`).toPromise();
    // throw new Error("Method not implemented.");
    
  }
}
