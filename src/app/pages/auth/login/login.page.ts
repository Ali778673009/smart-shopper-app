import { Component, OnInit } from '@angular/core';
import { ModalController, LoadingController, AlertController, ToastController } from '@ionic/angular';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {
  loginForm: FormGroup;
  constructor(
    private modalCtrl:ModalController,
    private authService:AuthService,
    private loadingCtrl:LoadingController,
    private alertCtrl:AlertController,
    private toastCrrl:ToastController
  ) { }

  ngOnInit() {
    this.createForm();
  }


  createForm(){
    this.loginForm = new FormGroup({
      username: new FormControl('' , Validators.required),
      password : new FormControl('' , Validators.required)
    });
  }

  async login(data){
    const loading = await this.loadingCtrl.create();
    loading.present();
    try {
      const loginResult: any = await this.authService.login(data);
      await loading.dismiss();
      // tslint:disable-next-line: triple-equals
      if(loginResult.status == 1){
          if(loginResult.data.error){
            this.showErrors(loginResult.data.fields);
          } else {
            await this.authService.registerDataForUser(loginResult.data);
            await this.modalCtrl.dismiss();
            const toast = await this.toastCrrl.create({
              message : loginResult.data.message,
              duration : 9000,
              position : "bottom"
            });
            toast.present();
          }
      }
    } catch (error) {
      await loading.dismiss();
      this.showErrors({
        password : 'تاكد من إتصالك بالإنترنت'
      })
    }
  }
  close(){
    this.modalCtrl.dismiss(null);
  }

  async showErrors(fields: any) {
    const keys = Object.keys(fields);
    const values = Object.values(fields);
    let errors = "";
    values.forEach(err => {
      errors += `<li>${err}</li>`;
    });
    try {
      
      keys.forEach(k=>{
        this.loginForm.get(k).setValue('');
      })
    } catch (error) {
      
    }

    const errorAlert = await this.alertCtrl.create({
      header : 'خطاء',
      message : errors,
      mode : "ios",
      buttons : [
        {
          text : 'إغلاق',
        }
      ]
    })
    errorAlert.present();
    return errorAlert.onDidDismiss()



  }

}
