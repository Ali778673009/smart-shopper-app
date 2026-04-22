import { Component, OnInit, Input } from '@angular/core';
import { ModalController, Platform } from '@ionic/angular';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss'],
})
export class CheckoutComponent implements OnInit {
  @Input() data = null;
  constructor(
    private modalCtrl:ModalController,
    private platform:Platform
  ) { 
    this.platform.backButton.subscribe(() => {
      // this does work
      this.modalCtrl.dismiss();
    });
  }

  ngOnInit() {}
  close(){
      this.modalCtrl.dismiss();
  }
}
