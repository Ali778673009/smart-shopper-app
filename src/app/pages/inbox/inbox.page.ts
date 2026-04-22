import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { ModalController } from '@ionic/angular';
import { InboxDetailsComponent } from '../../components/inbox-details/inbox-details.component';

@Component({
  selector: 'app-inbox',
  templateUrl: './inbox.page.html',
  styleUrls: ['./inbox.page.scss'],
})
export class InboxPage implements OnInit {
  loading = true;
  error = false;
  messages = [];
  constructor(
    private authService:AuthService,
    private modalCtrl:ModalController
  ) { }

  ngOnInit() {

    this.getInbox();
  }

  async getInbox(){
    this.loading = true;
    this.error = false;
    
    try {
      const user :any = await this.authService.info;
      const access_token = user.access_token;
      const messages : any = await this.authService.getInbox(access_token);
      this.messages = messages.data.map((d)=>{
          d.created_at = new Date(d.created_at * 1000);
          return d;
      });
      
    } catch (error) {
      
    }

  }


  async inboxDetails(message){
      const modal  = await this.modalCtrl.create(
        {
          component : InboxDetailsComponent,
          componentProps : {
            message
          }
        }
      );

      modal.present();
  }

}
