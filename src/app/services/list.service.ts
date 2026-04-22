import { endpoints } from './../apis';
import { environment } from './../../environments/environment';
import { IMainCatRes } from './../models/MainCat';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ISubCatRes } from '../models/SubCat';
import { IProductRes } from '../models/product';
import { IAreaRes } from '../models/area';
import { ITermRes } from '../models/term';
import { filter } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ListService {
  
  
  constructor(private http: HttpClient) { }

  getAllProducts(parms){
    return this.http.get(`${environment.apiUrl}/${endpoints.allProducts}?${parms}`).toPromise();
  }  
  search(parms:string,page){
    parms = parms.replace("?","");
    return this.http.get(`${environment.apiUrl}/${endpoints.search}?${parms}&page=${page}`).toPromise();
  }  
  
  getMainCats(): IMainCatRes | PromiseLike<IMainCatRes> {
    return this.http.get<IMainCatRes>(`${environment.apiUrl}/${endpoints.categoryMain}`).toPromise();
  }
  getSubCats(mainId): ISubCatRes | PromiseLike<ISubCatRes> {
        return this.http.get<ISubCatRes>(`${environment.apiUrl}/${endpoints.categorySubByCategoryMainId}?id=${mainId}`).toPromise();
  }

  getEndCats(subId: any): ISubCatRes | PromiseLike<ISubCatRes> {
    return this.http.get<ISubCatRes>(`${environment.apiUrl}/${endpoints.categoryProductByCategorySubId}?id=${subId}`).toPromise();
  }

  getProducts(eid: any , offers = null,mainCat = null,page): IProductRes | PromiseLike<IProductRes> | any{
    console.log()
    const filters = this.getFilters(eid,offers,mainCat,page);
    if(offers){
      return this.search(filters , page);
    }
    return this.http.get<IProductRes>(`${environment.apiUrl}/${endpoints.allProducts}${filters}`).toPromise();
  }

  getAppSettings(){
    return this.http.get(`${environment.apiUrl}/${endpoints.settings}`).toPromise();
  }

  getAllAreas(): IAreaRes | PromiseLike<IAreaRes> {
    return this.http.get<IAreaRes>(`${environment.apiUrl}/${endpoints.area}`).toPromise();
  }
  
  getFilters(eid: any , offers , mainCat,page) {
    let filters = '?';
    if (eid){
      filters += 'filter[category_product_id]=' + eid + '&';
    } 
    if(offers){
      filters+= 'filter[offer]=' + offers + '&';
    }

    if(mainCat){
      filters+= 'category_main_id=' + mainCat + '&';
    }

    if(page){
      filters+='page='+page;
    }


    return filters;
  }

  getAllCondations() : PromiseLike<ITermRes> | ITermRes {
    return this.http.get<ITermRes>(`${environment.apiUrl}/${endpoints.term}`).toPromise();
  }

  
  cancelOrder(purchase_id: any, token: any) {
    return this.http.post(`${environment.apiUrl}/${endpoints.cancelPurchase}?access-token=${token}` , {
      purchase_id 
    }).toPromise();
  }



  getAds() {
    
    return this.http.get(`${environment.apiUrl}/${endpoints.banner}`).toPromise();
  }


  getHelp() {
    return this.http.get(`${environment.apiUrl}/${endpoints.help}`).toPromise();
  }

  getAboutApp() {
    return this.http.get(`${environment.apiUrl}/${endpoints.aboutApp}`).toPromise();
  }

}
