import { IMainCatRes } from './../../models/MainCat';
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ListService } from '../../services/list.service';

@Component({
  selector: 'app-filters',
  templateUrl: './filters.component.html',
  styleUrls: ['./filters.component.scss'],
})
export class FiltersComponent implements OnInit {
  currentSegment = "all";
  cats: IMainCatRes;
  @Output() selected = new EventEmitter();
  constructor(
    private listService:ListService
  ) { }

  ngOnInit() {
    this.getCats();
  }
  async getCats() {
    try {
      this.cats =await this.listService.getMainCats();
      
    } catch (error) {
      
    }
  }

  segmentChanged(ev){
    // alert(ev);  
    console.log(ev);
    if(!ev){
      ev = 'all';
    }
    this.currentSegment = ev;
    this.selected.emit(ev);
  }

}
