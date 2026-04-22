import { Component, OnInit } from '@angular/core';
import { ListService } from '../../services/list.service';
import { LoadingController } from '@ionic/angular';

@Component({
  selector: 'app-about-app',
  templateUrl: './about-app.page.html',
  styleUrls: ['./about-app.page.scss'],
})
export class AboutAppPage implements OnInit {
  about = {
    instegram : '',
    twitter : '',
    facebook : '',
    mobile : '',
    whatsapp : '',
    email : '',
    address : '',
    description : '',
    logo : ''
  }
  constructor(
    private listService:ListService,
    private loadingCtrl:LoadingController
  ) { }

  ngOnInit() {
    this.getAboutAppData();
  }


  async getAboutAppData(){
    const loading = await this.loadingCtrl.create();
    loading.present();

    try {
      const about : {data:any} | any  = await this.listService.getAboutApp();
      console.log(about);
      loading.dismiss();
      this.about = about.data;
      // loading.dismiss();
    } catch (error) {
      loading.dismiss();
      
    }


  }

}
