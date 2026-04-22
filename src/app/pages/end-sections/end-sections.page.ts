import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ISubCatRes } from 'src/app/models/SubCat';
import { ListService } from '../../services/list.service';

@Component({
  selector: 'app-end-sections',
  templateUrl: './end-sections.page.html',
  styleUrls: ['./end-sections.page.scss'],
})
export class EndSectionsPage implements OnInit {
  back = null;
  title = '';
  mainId = null;
  subId = null;
  loading = true;
  error = false;
  subSections : ISubCatRes = null;
  constructor(
    private activatedRoute:ActivatedRoute,
    private listService:ListService,
    private router:Router
  ) {
    this.back = this.activatedRoute.snapshot.queryParamMap.get('back');
    this.title = this.activatedRoute.snapshot.queryParamMap.get('title');
    this.mainId = this.activatedRoute.snapshot.params.id;
    this.subId = this.activatedRoute.snapshot.params.eid;
    console.log(this.subId)
   }

  ngOnInit() {
    this.getSubSections();
  }


  async getSubSections() {
    this.loading = true;
    this.error  = false;
    try {
      this.subSections = await this.listService.getEndCats(this.subId);
      // console.log(this.subSections)
      this.loading = false;
      this.error  = false;
    } catch (error) {
      console.log(error);
      this.loading = false;
      this.error = true;
    }
  }

  goToProductsPage(ev , item){
    this.router.navigate(['products'] , {
      queryParams : {
        back : this.router.url,
        title : item.title,
        id : item.id,
        mainId : this.mainId,
        subId : this.subId
      }
    })
  }


}
