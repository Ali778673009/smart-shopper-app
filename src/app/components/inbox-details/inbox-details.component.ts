import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-inbox-details',
  templateUrl: './inbox-details.component.html',
  styleUrls: ['./inbox-details.component.scss'],
})
export class InboxDetailsComponent implements OnInit {
  @Input() message = null;
  constructor(private modalCtrl:ModalController) { }

  ngOnInit() {
    console.log(this.message)
    // this.message.created_at = new Date(this.message.created_at * 1000);
    console.log(this.message);
  }


  ngAfterViewInit(): void {
    //Called after ngAfterContentInit when the component's view has been initialized. Applies to components only.
    //Add 'implements AfterViewInit' to the class.
    // this.message.created_at = new Date(this.message.created_at * 1000);
  }

  close(){
    this.modalCtrl.dismiss();
  }

}
