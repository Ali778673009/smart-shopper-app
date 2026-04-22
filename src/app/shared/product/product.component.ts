import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss'],
})
export class ProductComponent implements OnInit {
  imageUrl  = 'assets/imgs/pic-catogry3.png';
  // imageUrl  = 'assets/imgs/product-test.jpg';
  @Input() src = null;
  @Input() title = null;
  @Input() id = null;
  @Output() clicked = new EventEmitter();
  constructor() { }

  ngOnInit() {
    this.checkImage(this.src);
  }

  checkImage(url) {
    console.log('1');
    const s: any = document.createElement('IMG');
    s.src = url;
    s.onerror = ()=> {
  	// console.log('file with ' + url + ' invalid');
    // alert('file with ' + url + ' invalid');
    };
    s.onload = async() => {
      // alert("Hisham");
        try {
          this.imageUrl = this.src;
          // console.log();
          // this.baseReady.emit(await getBase64Image(this.src));
        } catch (error) {
          
        }
    };
  }

  onClick(){
    this.clicked.emit(this.id);
  }

}
