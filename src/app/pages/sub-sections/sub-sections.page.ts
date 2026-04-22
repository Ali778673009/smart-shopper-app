import { ISubCatRes } from './../../models/SubCat';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ListService } from '../../services/list.service';

@Component({
  selector: 'app-sub-sections',
  templateUrl: './sub-sections.page.html',
  styleUrls: ['./sub-sections.page.scss'],
})
export class SubSectionsPage implements OnInit {
  back = null;
  title = "";
  mainId = null;
  subSections : ISubCatRes = null;
  loading = true;
  error = false;
  constructor(
    private actvatedRoute:ActivatedRoute,
    private listService:ListService,
    private router:Router
  ) { 
    this.back = this.actvatedRoute.snapshot.queryParamMap.get('back');
    this.title = this.actvatedRoute.snapshot.queryParamMap.get('title');
    this.mainId = this.actvatedRoute.snapshot.params.id;
    
  }

  ngOnInit() {
    this.getSubSections();
  }
  async getSubSections() {
    this.loading = true;
    this.error  = false;
    try {
      this.subSections = await this.listService.getSubCats(this.mainId);
      // console.log(this.subSections)
      this.loading = false;
      this.error  = false;
    } catch (error) {
      console.log(error);
      this.loading = false;
      this.error = true;
    }
  }

  goToSub2Section(id , item){
    this.router.navigate(['sections',this.mainId,'sub-sections',id , 'end-section'],{
      queryParams : {
        back : 'sections/'+this.mainId+"/sub-sections",
        title : item.title
      }
    });
    // console.log(item)   
  }

}
