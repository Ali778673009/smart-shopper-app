import { Platform, MenuController } from '@ionic/angular';
import { IMainCatRes } from './../../models/MainCat';
import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { ListService } from '../../services/list.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
})
export class HomePage implements OnInit,AfterViewInit,OnDestroy {
  constructor(
    private listService:ListService,
    private router :Router,
    private platform:Platform,
    private menuCtrl:MenuController
  ) { }
  error = false;
  loading = true;
  cats : IMainCatRes = null;
  backButtonSubscription; 

  ionViewDidLeave() {
    this.backButtonSubscription.unsubscribe();
    // alert('Leave');
  }
  ionViewDidEnter() {
    this.backButtonSubscription = this.platform.backButton.subscribe(() => {
      this.menuCtrl.isOpen().then(res=>{
        // alert(res)
        if(!res){
          navigator['app'].exitApp();
        } else {
          this.menuCtrl.close();
        }
      });
    });
  }
  ngAfterViewInit(): void {
    // alert('start')
   
    
  }
  ngOnDestroy(): void {
    // alert('close')
    //Called once, before the instance is destroyed.
    //Add 'implements OnDestroy' to the class.
    
  }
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
      this.error = true;
      this.loading  = false;
      console.error(error);
    }
  }

  openSearchAdvance() {}


  goToSubSection(ev , item) {
      this.router.navigate(['sections' , ev , 'sub-sections'],{
        queryParams : {
          back : 'sections',
          title : item.title
        }
      })
  }
}
