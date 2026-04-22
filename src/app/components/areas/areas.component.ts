import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { ListService } from '../../services/list.service';
import { IAreaRes } from '../../models/area';

@Component({
  selector: 'app-areas',
  templateUrl: './areas.component.html',
  styleUrls: ['./areas.component.scss'],
})
export class AreasComponent implements OnInit {
  areas : IAreaRes;
  loading = true;
  error = false;
  constructor(
    private modalCtrl:ModalController,
    private listService:ListService
  ) { }

  ngOnInit() {
    this.getListOfAreas();
  }
  async getListOfAreas() {
    this.loading = true;
    this.error = false;
    try {
      this.areas = await this.listService.getAllAreas();
      this.loading  = false;
      this.error = false;
    } catch (error) {
      this.loading  = false;
      this.error = true;
    }
  }
  
  close(){
    this.modalCtrl.dismiss(null);
  }
  selectArea(area){
    this.modalCtrl.dismiss({area });
  }
}
