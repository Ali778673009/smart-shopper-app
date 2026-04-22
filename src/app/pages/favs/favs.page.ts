import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { FavService } from '../../services/fav.service';

@Component({
  selector: 'app-favs',
  templateUrl: './favs.page.html',
  styleUrls: ['./favs.page.scss'],
})
export class FavsPage implements OnInit {
  favs$: Observable<Array<any>> = of([]);
  constructor(
  
  ) { 
    this.favs$ = FavService.items;
    this.favs$.subscribe(res=>console.log('Hisham Fav',res));
  }

  ngOnInit() {
  }

}
