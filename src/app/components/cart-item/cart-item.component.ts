import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { IProduct } from '../../models/product';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart-item',
  templateUrl: './cart-item.component.html',
  styleUrls: ['./cart-item.component.scss'],
})
export class CartItemComponent implements OnInit {
  @Input() qt = 1;
  imageUrl = "assets/imgs/pic-products.png";
  @Input() product:IProduct;
  @Output() deleted = new EventEmitter();
  constructor() { }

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

  addQt(){
    this.qt+=1;
    CartService.updateCart(this.product.id , this.qt);
  }
  removeQt(){
    if(this.qt === 1) {
    return;
    }
    this.qt-=1;
    CartService.updateCart(this.product.id , this.qt);
  }

  deleteFromCart(){
    try {
      CartService.removeFromCart(this.product.id);
      this.deleted.emit(this.product.id);
    } catch (error) {
      
    }
  }

}
