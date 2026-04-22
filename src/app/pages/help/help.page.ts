import { Component, OnInit } from '@angular/core';
import { ListService } from '../../services/list.service';

@Component({
  selector: 'app-help',
  templateUrl: './help.page.html',
  styleUrls: ['./help.page.scss'],
})
export class HelpPage implements OnInit {
  
  help = [];
  loading = true;
  error = false;
  constructor(
    private listService:ListService
  ) { }

  ngOnInit() {
    this.getHelpData();
  }

  expandItem(item){
    
    if (item.expanded) {
      item.expanded = false;
    } else {
      this.help.map(listItem => {
        if (item == listItem) {
          listItem.expanded = !listItem.expanded;
        } else {
          listItem.expanded = false;
        }
        return listItem;
      });
    }
    console.log(item)
  }

  async getHelpData(){
    try {
      const help_data : any = await this.listService.getHelp();
      this.help = help_data.data.map((d)=>{
        d.expanded = false;
        return d;
      });
      this.loading = false;
      this.error = false;
    } catch (error) {
      this.loading = false;
      this.error = true;
    }  

  }

}
