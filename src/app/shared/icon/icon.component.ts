import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.scss'],
})
export class IconComponent implements OnInit {
  @Input() margin = '20px';
  // tslint:disable-next-line: variable-name
  @Input() no_margin = false;
  @Input() name = 'home';
  constructor() { }

  ngOnInit() {}

}
