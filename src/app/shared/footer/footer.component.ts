import { Component, OnInit, ViewChild } from '@angular/core';
import { ListService } from '../../services/list.service';
import { Storage } from '@ionic/storage';
import { IonSlides } from '@ionic/angular';
// import { Slides } from '@ionic/angular';
@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent implements OnInit {
  ads = [];
  slideOptsOne = {
    initialSlide: 0,
    slidesPerView: 1,
    autoplay:true
   };

   sliderOne: any;



  @ViewChild('slideWithNav',null) slideWithNav: any;
  constructor(
    private listService:ListService,
    private storage:Storage
  ) { 
    this.sliderOne =
      {
        isBeginningSlide: true,
        isEndSlide: false,
        slidesItems: [
          {
            id: 1,
            image: '../../assets/images/1.jpg'
          },
          {
            id: 2,
            image: '../../assets/images/2.jpg'
          },
          {
            id: 3,
            image: '../../assets/images/3.jpg'
          },
          {
            id: 4,
            image: '../../assets/images/4.jpg'
          },
          {
            id: 5,
            image: '../../assets/images/5.jpg'
          }
        ]
      };
  }

  ngOnInit() {
      this.getAds();
  }
  async getAds() {
    try {
      this.ads = await this.storage.get('ads');
      const ads : any = await  this.listService.getAds();
      console.log(ads);
      this.ads= ads.data;
      this.storage.set('ads' , this.ads);
    } catch (error) {
      console.log(error);
    }
  }



  // Method called when slide is changed by drag or navigation
  SlideDidChange(object, slideView:IonSlides) {
    slideView.startAutoplay();
    // this.checkIfNavDisabled(object, slideView);
  }

  // Call methods to check if slide is first or last to enable disbale navigatio. 
  checkIfNavDisabled(object, slideView) {
    this.checkisBeginning(object, slideView);
    this.checkisEnd(object, slideView);
  }

  checkisBeginning(object, slideView) {
    slideView.isBeginning().then((istrue) => {
      object.isBeginningSlide = istrue;
    });
  }
  checkisEnd(object, slideView) {
    slideView.isEnd().then((istrue) => {
      object.isEndSlide = istrue;
    });
  }

}
