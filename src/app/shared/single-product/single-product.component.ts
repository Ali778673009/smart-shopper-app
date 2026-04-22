import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IProduct } from 'src/app/models/product';
import { CartService } from '../../services/cart.service';
import { filter, map } from 'rxjs/operators';
import { of } from 'rxjs';
import { FavService } from '../../services/fav.service';

@Component({
  selector: 'app-single-product',
  templateUrl: './single-product.component.html',
  styleUrls: ['./single-product.component.scss'],
})
export class SingleProductComponent implements OnInit {
  imageUrl = "assets/imgs/pic-products.png";
  @Input() product : IProduct;
  @Output() clicked = new EventEmitter();
  in_cart = of([]);
  in_fav = of([]);
  constructor() { 

    CartService.items.subscribe(res=>console.log(res))
  }

  ngOnInit() {
    this.checkImage(this.product.image);
    this.checkInCart();
    this.checkInFav();
  }
  checkInFav(){
    this.in_fav = FavService.items.pipe(
      map((d:any , i)=>d.filter((d)=>d.id === this.product.id))
      );
  }
  checkInCart(){
    this.in_cart = CartService.items.pipe(
      map((d:any , i)=>d.filter((d)=>d.id === this.product.id))
      );
  }
  checkImage(url) {
    // console.log('1');
    const s: any = document.createElement('IMG');
    s.src = url;
    s.onerror = ()=> {
  	// console.log('file with ' + url + ' invalid');
    // alert('file with ' + url + ' invalid');
    };
    s.onload = async() => {
      // alert("Hisham");
        try {
          this.imageUrl = this.product.image;
          // console.log();
          // this.baseReady.emit(await getBase64Image(this.src));
        } catch (error) {
          
        }
    };
  }

  addToFav(){
    FavService.addToFav(this.product.id , this.product);
  }

  removeFromFav(){
    FavService.removeFromFav(this.product.id)
  }

  onClick(){
    this.clicked.emit(this.product);
  }


  addToCart(id){

      CartService.addToCart(id ,this.product);
  }

  removeFromCart(id){
      CartService.removeFromCart(id);
  }

}
