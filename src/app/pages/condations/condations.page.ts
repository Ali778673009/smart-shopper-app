import { Component, OnInit } from '@angular/core';
import { ListService } from '../../services/list.service';
import { ITermRes, ITerm } from '../../models/term';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-condations',
  templateUrl: './condations.page.html',
  styleUrls: ['./condations.page.scss'],
})
export class CondationsPage implements OnInit {
  terms : ITerm[];
  title = 'الشروط والاحكام';
  loading = true;
  error = false;
  back = null;
  constructor(
    private listServices :ListService,
    private activatedRoute : ActivatedRoute
  ) { 
    if(this.activatedRoute.snapshot.queryParamMap.get('back')){
      // alert(this.activatedRoute.snapshot.queryParamMap.get('back'))
      this.back = this.activatedRoute.snapshot.queryParamMap.get('back');
    }
  }

  ngOnInit() {
    this.getAllCondations();
  }
  async getAllCondations() {
    this.loading = true;
    this.error = false;
    try {
      const condations : ITermRes = await this.listServices.getAllCondations();
      this.terms = condations.data;

      this.title = this.terms[0].title;
      this.loading = false;
      this.error = false;
    } catch (error) {
      console.error(error);
      this.error = true;
      this.loading = false;
    }
  }

}
