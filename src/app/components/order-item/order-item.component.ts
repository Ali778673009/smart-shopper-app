import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ListService } from '../../services/list.service';
import { AuthService } from '../../services/auth.service';
import { take } from 'rxjs/operators';
import { ModalController } from '@ionic/angular';
import { ReorderComponent } from '../reorder/reorder.component';

@Component({
  selector: 'app-order-item',
  templateUrl: './order-item.component.html',
  styleUrls: ['./order-item.component.scss'],
})
export class OrderItemComponent implements OnInit {
  @Input() order : any;
  listed = true;
  @Output() deleting = new EventEmitter();
  @Output() deleted = new EventEmitter();
  @Output() showDetails = new EventEmitter();
    order_statues = {
    
    status1 : {
      text : 'جديد',
    },
    status2 : {
      text : 'جاري التحضير',
    },
    status3 : {
      text : 'تم الشحن',
    },
    status4 : {
      text : 'تم التسليم',
    }

  }
  
  constructor(
    private listService:ListService,
    private modalCtrl:ModalController
  ) { }

  ngOnInit() {}

  cancelTheOrder(){
    AuthService.logedIn
    .pipe(take(1))
    .subscribe(res=>{
      console.log();
      this.deleteOrder(res.access_token);
    })
  }

  showDetailsEvent(){
     this.showDetails.emit(this.order);
  }
  
  async deleteOrder(token){
    this.deleting.emit(true);
    try {
      await this.listService.cancelOrder(this.order.reference_no ,token);
      this.listed = false;
      this.deleted.emit({success: true});

    } catch (error) {
      this.deleted.emit({success : false , error});
    }
    
  }

  async reorder(order){
      const modal = await this.modalCtrl.create({
        component : ReorderComponent,
        componentProps : {order}
      });

      modal.present();
  }

}
