import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { LoadingController, AlertController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sugession',
  templateUrl: './sugession.page.html',
  styleUrls: ['./sugession.page.scss'],
})
export class SugessionPage implements OnInit {
  sugessForm: FormGroup;
  constructor(
    private loadingCtrl: LoadingController,
    private alertCtrl: AlertController,
    private authService:AuthService,
    private toastCtrl:ToastController
  ) { }

  ngOnInit() {
    this.createForm();
  }
  createForm() {
    this.sugessForm = new FormGroup({
      title : new FormControl('' , Validators.required),
      msg : new FormControl('' , Validators.required),
    });
  }

  async submit(formData) {
    const loading = await this.loadingCtrl.create();
    loading.present();

    try {
      const user : any =  await this.authService.info;
      const user_token = user.access_token;
      const result:any= await this.authService.setSugession(formData , user_token);
      if(result.status == 1){
        if(result.data.error){
          this.showErrors(result.data.fields);
        } else {
          this.showSucess(result.data.message);
          this.sugessForm.reset();
        }
      }
      
      loading.dismiss();
      
    } catch (error) {
      loading.dismiss();
      this.showErrors({
        internet : ['هناك مشكلة في الاتصال بالانترنت']
      });
    }

  }
  async showSucess(message: any) {
    const successToast = await this.toastCtrl.create({
      message,
      duration : 4000,
      position : "bottom"
    });
    successToast.present();
  }
  async showErrors(fields: any) {
    let message = "";
    
    Object.values(fields).forEach((d)=>{
      message+="<li>"+d[0]+"</li>";
    });

    const errorAlert = await this.alertCtrl.create({
      header : 'خطاء',
      message  ,
      mode : "ios"
    });

    errorAlert.present();
  }

}
