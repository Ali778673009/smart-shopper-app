import { UniqueDeviceID } from '@ionic-native/unique-device-id/ngx';
import { Component, OnInit, Input } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ModalController, AlertController, LoadingController } from '@ionic/angular';
import { AreasComponent } from '../../../components/areas/areas.component';
import { IArea } from 'src/app/models/area';
import { AuthService } from '../../../services/auth.service';
import { FirebaseService } from '../../../services/firebase.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage implements OnInit {
  registerForm : FormGroup;
  @Input() selectedArea : IArea = null;
  filedNames = {
    full_name : 'الإسم ',
    username : 'إسم المستخدم',
    password : 'كلمة المرور',
    mobile : 'رقم الهاتف',
    area_id : 'الموقع',
    // ip_service : 'رقم خاص',
    accept : 'الموافقة',
    firebase_token : 'توكن',
  };

  errors = {
    required : 'قيمة فارغة',
    passwordSame : 'غير متطابقة',
    

  };
  constructor(
    private modalCtrl: ModalController,
    private authService: AuthService,
    private alertCtrl: AlertController,
    private loadingCtrl: LoadingController,
    private uniqueDeviceID: UniqueDeviceID,
    private router: Router,
    private activeRoute: ActivatedRoute
  ) { 
  }
  
  ngOnInit() {
    this.createForm();
    if (this.activeRoute.snapshot.queryParams['selectedArea']){
      this.selectedArea = JSON.parse(this.activeRoute.snapshot.queryParams['selectedArea']);
    }
    
  }
  async createForm() {
    let uuid = null;
    console.log(uuid);
    this.registerForm = new FormGroup({
      full_name : new FormControl('', [Validators.required]),
      username : new FormControl('', [Validators.required]),
      password : new FormControl('', [Validators.required]),
      confirm_password : new FormControl('', [Validators.required]),
      mobile : new FormControl('', [Validators.required]),
      area_id : new FormControl(null, [Validators.required]),
      ip_service : new FormControl(uuid),
      accept : new FormControl(0, [Validators.required , Validators.requiredTrue]),
      firebase_token : new FormControl(FirebaseService.TOKEN),
    });

    try {
      uuid = await this.uniqueDeviceID.get();
    } catch (error) {
      try {

        
        uuid  = FirebaseService.TOKEN;
        if (!uuid){
          uuid = "1231231231231231231231231";

        }
        
      } catch (error) {
        uuid = "1231231231231231231231231";
      }
    }
    this.registerForm.get('ip_service').setValue(uuid);
  }

  

  close(){
      this.modalCtrl.dismiss();
  }

  getFormErrors(){
    if (this.registerForm.get("password").value != this.registerForm.get('confirm_password').value){
        this.registerForm.get('password').setErrors({
          passwordSame : true
        });
        
    }
    let error_show = false;
    Object.keys(this.registerForm.value).forEach(async(con) => {
        const erro = this.registerForm.get(con).errors;
        if (erro && !error_show){
          
          error_show = true;
          const message = (`${this.filedNames[con]} ${this.errors[Object.keys(erro)[0]]}`);
          const errorAlert = this.alertCtrl.create({
            message ,
            header : 'خطاء',
            mode : 'ios',
            buttons : [
              {
                text : 'إغلاق'  
              }
            ]
          });
          (await errorAlert).present();
        }
    })
  }

  async register(data){
    if (this.registerForm.invalid){
      this.getFormErrors();
      return false;
    }
    const loading = await this.loadingCtrl.create();
    loading.present();
    delete data.confirm_password;
    delete data.accept;
    try {
      const registerResult : any = await this.authService.sginup(data);
      await loading.dismiss();
      // alert("Hisham")
      // await loading.onDidDismiss();
      if (registerResult.status){
          if (registerResult.data.error){
            // alert("ERRRR")
             this.showErrors(registerResult.data.fields);
          } else {
            const alertSuccess = await this.alertCtrl.create({
              header : 'تم التسجيل بنجاح',
              message : registerResult.data.message,
              mode : 'ios',
              buttons : [
                {
                  text : 'إغلاق'
                }
              ]
            });
            alertSuccess.present();
            this.modalCtrl.dismiss();
          }
      } else {
        this.showErrors({
          data : 'واجهنا خطاء ما نرجوا المعاودة لاحقا'
        })
      }
    } catch (error) {
      loading.dismiss();
      this.showErrors({
        data : 'توجد مشكلة في إتصالك بالإنترنت تحقق من ذلك وعاود المحاولة لاحقا'
      })
      console.log(error);
    }
  }
  async showErrors(fields: any) {
    const keys = Object.keys(fields);
    const values = Object.values(fields);
    let errors = "";
    values.forEach(err => {
      errors += `<li>${err}</li>`;
    });
    try {
      
      keys.forEach(k => {
        // this.registerForm.get(k).setValue('');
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

  async openAreaModal(){
    const modal = await this.modalCtrl.create({
      component : AreasComponent,

    });

    modal.present();
    const result = await modal.onDidDismiss();
    if (result.data){
      this.selectedArea = result.data.area;
      this.setFormData('area_id' , this.selectedArea.id ? this.selectedArea.id : 1);
    }
    console.log(result);
  }
  setFormData(field: string, value: number) {
    this.registerForm.get(field).setValue(value);
  }

  async goToCondations(){
    await this.router.navigate(['condations'], {
      queryParams : {
        back : 'register',
      }
    });
    // this.modalCtrl.dismiss();
  }

}
