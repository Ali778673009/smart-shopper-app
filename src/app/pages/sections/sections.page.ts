import { Component, OnInit } from '@angular/core';
import { ListService } from 'src/app/services/list.service';
import { Router } from '@angular/router';
import { IMainCatRes } from 'src/app/models/MainCat';

@Component({
  selector: 'app-sections',
  templateUrl: './sections.page.html',
  styleUrls: ['./sections.page.scss'],
})
export class SectionsPage implements OnInit {
  constructor(
    private listService:ListService,
    private router :Router
  ) { }
  error = false;
  loading = true;
  cats : IMainCatRes = null;

  ngOnInit() {
    this.getAllMainCats();
  }
  async getAllMainCats() {
    
    this.error = false;
    this.loading = true;

    try {
      this.cats = await this.listService.getMainCats();
      console.log(this.cats.data[0].id);
      this.error = false;
      this.loading = false;
    } catch (error) {
      console.error(error);
    }
  }

  openSearchAdvance(){}


  goToSubSection(ev , item){
      this.router.navigate(['sections' , ev , 'sub-sections'],{
        queryParams : {
          back : 'sections',
          title : item.title
        }
      })
  }
}
