import { Component, OnInit, Input } from '@angular/core';
import { IProduct } from '../../models/product';
import { of } from 'rxjs';
import { CartService } from '../../services/cart.service';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.page.html',
  styleUrls: ['./product-details.page.scss'],
})
export class ProductDetailsPage implements OnInit {
  @Input() product : IProduct = null;
  in_cart = of([]);
  qt = 1;
  constructor() { }

  ngOnInit() {
    this.in_cart = CartService.items.pipe(
      map((d:any , i)=>d.filter((d)=>d.id === this.product.id))
    )
  }

  removeFormCart(){
    CartService.removeFromCart(this.product.id);
  }

  addToCart(){
    CartService.addToCart(this.product.id ,this.product);
    CartService.updateCart(this.product.id , this.qt);

  }

  addQt(){
    this.qt+=1;
    // CartService.updateCart(this.product.id , this.qt);
  }
  removeQt(){
    if(this.qt === 1) {
    return;
    }
    this.qt-=1;
      // CartService.updateCart(this.product.id , this.qt);
  }

  

}
