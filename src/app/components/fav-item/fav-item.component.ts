import { Component, OnInit, Input } from '@angular/core';
import { IProduct } from '../../models/product';
import { FavService } from '../../services/fav.service';
import { CartService } from 'src/app/services/cart.service';
import { map } from 'rxjs/operators';
import { of } from 'rxjs';

@Component({
  selector: 'app-fav-item',
  templateUrl: './fav-item.component.html',
  styleUrls: ['./fav-item.component.scss'],
})
export class FavItemComponent implements OnInit {
  imageUrl = 'assets/imgs/pic-products.png';
  @Input() product: IProduct = null;
  in_cart = of([]);
  constructor() {
    this.in_cart = CartService.items.pipe(
      map((d: any , i) => d.filter((d) => d.id === this.product.id))
      );
  }

  ngOnInit() {
    this.checkImage(this.product.image);
  }

  checkImage(url) {
    // console.log('1');
    const s: any = document.createElement('IMG');
    s.src = url;
    s.onerror = () => {
  	// console.log('file with ' + url + ' invalid');
    // alert('file with ' + url + ' invalid');
    };
    s.onload = async () => {
      // alert("Hisham");
        try {
          this.imageUrl = this.product.image;
          // console.log();
          // this.baseReady.emit(await getBase64Image(this.src));
        } catch (error) {

        }
    };
  }

  deleteFromFav() {
    FavService.removeFromFav(this.product.id);
  }


  addToCart(){

    CartService.addToCart(this.product.id ,this.product);
}

removeFromCart(){
    CartService.removeFromCart(this.product.id);
}

}
