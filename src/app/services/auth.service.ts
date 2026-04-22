import { FavService } from 'src/app/services/fav.service';
import { endpoints } from './../apis';
import { environment } from './../../environments/environment.prod';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Storage } from '@ionic/storage';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  static logedIn = new BehaviorSubject(null);

  constructor(
    private http: HttpClient,
    private storage: Storage,
    private favService: FavService
    ) { }

    sginup(data: any) {
      return this.http.post(`${environment.apiUrl}/${endpoints.register}` , data).toPromise();
    }
    login(data: any) {
      return this.http.post(`${environment.apiUrl}/${endpoints.login}` , data).toPromise();
    }
    async checkUserLogin() {
      const user = await this.storage.get('user');
      if (user) {
        AuthService.logedIn.next(user);
      }
    }
    get token() {
      return new Promise((resolve, reject) => {
        AuthService.logedIn.subscribe(res => {
          if (res) {
            resolve(res.access_token);
          } else {
            reject(null);
          }
        });
      });
    }

    get info() {
      return new Promise((resolve, reject) => {
        AuthService.logedIn.subscribe(res => {
          if (res) {
            resolve(res);
          } else {
            resolve(null);
          }
        });
      });
    }

    registerDataForUser(data: any) {
        AuthService.logedIn.next(data);
        this.favService.getFavFromServer(data);
        return this.storage.set('user' , data);
    }

    getUsreInfoFromServer(token) {
      return this.http.post(`${environment.apiUrl}/${endpoints.userInfo}` , {
        token
      }).toPromise();
    }

    updateProfile(data: any , token) {
      console.log(data);
      data['file'] = data['avatar'];
      return this.http.post(`${environment.apiUrl}/${endpoints.updateUser}?access-token=${token}` , data).toPromise();
    }

    getOrdersOfUser(token: any , page= 1): Array<any> | PromiseLike<any> {
      return this.http.get(`${environment.apiUrl}/${endpoints.orders}?access-token=${token}&page=${page}`).toPromise();
    }

    setSugession(data , token) {
      return this.http.post(`${environment.apiUrl}/${endpoints.add_sugesstion}?access-token=${token}`, data).toPromise();
    }
    getInbox(token) {
      return this.http.get(`${environment.apiUrl}/${endpoints.inbox}?access-token=${token}`).toPromise();
    }
}
