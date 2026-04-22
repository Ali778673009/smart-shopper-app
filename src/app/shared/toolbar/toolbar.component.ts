import { Component, OnInit, Input } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { CartPage } from '../../pages/cart/cart.page';
import { Observable, of } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { FavService } from 'src/app/services/fav.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss'],
})
export class ToolbarComponent implements OnInit {
  @Input() title = 'الرئيسية';
  @Input() share = false;
  @Input() cart = true;
  @Input() fav = false;
  @Input() back = null;
  @Input('search') searchShow = true;
  @Input() product = null;
  @Input() close = false;
  can_add_to_cart = false;
  cart_items$ : Observable<any[]>;
  in_fav = of([]);
  constructor(
    private modalCtrl:ModalController,
    private router:Router
  ) { 
    this.cart_items$ = CartService.items;
    this.cart_items$.subscribe(Res=>console.log(Res.length))
    AuthService.logedIn.subscribe(res=>{
      if(res){
        this.can_add_to_cart = true;
      }
    })
  }

  ngOnInit() {
    if(this.product){
      this.in_fav = FavService.items.pipe(
        map((d:any , i)=>d.filter((d)=>d.id === this.product.id))
        );
    }
  }
  search(){
      this.router.navigate(['search'],{
        queryParams : {
          back : this.router.url
        }
      });
      console.log()
  }

  async openCart(){
    const modal = await this.modalCtrl.create({
      component : CartPage,
    });
    modal.present();
  }

  shareIt(){

  }
  addToFav(){
    FavService.addToFav(this.product.id , this.product);
  }

  removeFromFav(){
    FavService.removeFromFav(this.product.id)
  }

  closeModal(){
  this.modalCtrl.dismiss();
  }

}
