import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth.service';
import { async } from '@angular/core/testing';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { LoadingController, AlertController, ToastController, Platform, ActionSheetController } from '@ionic/angular';
import { take } from 'rxjs/operators';
import { Camera , CameraOptions } from '@ionic-native/camera/ngx';
import { File } from '@ionic-native/file/ngx';

@Component({
  selector: 'app-account',
  templateUrl: './account.page.html',
  styleUrls: ['./account.page.scss'],
})
export class AccountPage implements OnInit {
  // tslint:disable-next-line: variable-name
  current_user: any = null;
  profileForm: FormGroup;
  token = null;
  constructor(
    private authService: AuthService,
    private loadingCtrl :LoadingController,
    private alertCtrl:AlertController,
    private toastCrrl:ToastController,
    private platform:Platform,
    private camera:Camera,
    private actionSheetCtrl:ActionSheetController,
    
  ) { }

  ngOnInit() {

    this.getUserProfile();
    this.makeForm();
  }
  makeForm() {
    this.profileForm = new FormGroup({
      username : new FormControl('', Validators.required),
      name : new FormControl('', Validators.required),
      email : new FormControl('', Validators.required),
      mobile : new FormControl('', Validators.required),
      address : new FormControl('', Validators.required),
      description : new FormControl('', Validators.required),
      avatar : new FormControl('', Validators.required),
    });
  }
  async getUserProfile() {
    AuthService.logedIn
    .pipe(take(2))
    .subscribe(async (res) => {
      if (res) {
        this.current_user = res;
        this.fillData();
        const token = await this.authService.token;
        this.token = token;
        console.log(token);
        try {
          const user: any = await this.authService.getUsreInfoFromServer(token);
          console.log(user);
          if (user.data) {
          this.current_user = user.data;
          this.fillData();
          }

        } catch (error) {

        }

      }
    });

    // console.log(this.current_user)
    try {


    } catch (error) {
      // alert("al")
      console.log(error);
    }

  }
  fillData() {
    Object.keys(this.current_user).forEach((v)=>{
      try {
        this.profileForm.get(v).setValue(this.current_user[v]);
      } catch (error) {
        
      }  
    })
  }

  async updateProfile(data){
        const loading = await this.loadingCtrl.create();
        console.log(data);
        loading.present();
        this.platform.backButton.subscribe(res=>{
          loading.dismiss();
        })
        try {
          // delete data.avatar;
          const updateResult : any = await this.authService.updateProfile(data , this.token);
          await loading.dismiss();

          if(updateResult.status == 1){
            if(updateResult.data.error){
              this.showErrors(updateResult.data.fields);
            } else {
              console.log(updateResult.data)
              console.log(this.current_user);
              this.current_user.name = updateResult.data.name;
              this.current_user.email = updateResult.data.email;
              this.current_user.mobile = updateResult.data.mobile;
              this.current_user.email = updateResult.data.email;
              this.current_user.address = updateResult.data.address;
              this.current_user.description = updateResult.data.description;
              // this.current_user.avatar = updateResult.data.avatar;
              this.current_user.area_id = updateResult.data.area_id;
              await this.authService.registerDataForUser(this.current_user);
              // await this.modalCtrl.dismiss();
              const toast = await this.toastCrrl.create({
                message : 'تم تعديل البروفايل بنجاح',
                duration : 9000,
                position : "bottom"
              });
              toast.present();
            }
        }
          // await this.authService.registerDataForUser(updateResult.data);

        } catch (error) {
          await loading.dismiss();
          this.showErrors({
            password : 'تاكد من إتصالك بالإنترنت'
          })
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
      
      keys.forEach(k=>{
        this.profileForm.get(k).setValue('');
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

  async addImage(){
      
      const options: CameraOptions = {
        quality: 100,
        destinationType: this.camera.DestinationType.DATA_URL,
        encodingType: this.camera.EncodingType.JPEG,
        mediaType: this.camera.MediaType.ALLMEDIA
      }
      const actionSheet = await  this.actionSheetCtrl.create({
        mode : 'ios',
        header : 'إختر مصدر الصورة',
        buttons : [
          {
            text :'أخذ صورة بواسطة الكميراء',
            handler : ()=>{
              options.sourceType = this.camera.PictureSourceType.CAMERA;
            }
          },
          {
            text : 'من الاستوديو',
            handler : ()=>{
              options.sourceType = this.camera.PictureSourceType.PHOTOLIBRARY
            }
          }
        ]
      });

      actionSheet.present();
      await actionSheet.onDidDismiss();
      await this.platform.ready();
      

      this.camera.getPicture(options).then((imageData) => {
        // imageData is either a base64 encoded string or a file URI
        // If it's base64 (DATA_URL):
        this.profileForm.get("avatar").setValue('data:image/jpeg;base64,' + imageData);
        console.log(this.profileForm.get('avatar').value);
        this.current_user.avatar = this.profileForm.get('avatar').value;
       }, (err) => {
        // Handle error
        // alert("Error");
       });
  }
}
