import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { CondationsPage } from './condations.page';

describe('CondationsPage', () => {
  let component: CondationsPage;
  let fixture: ComponentFixture<CondationsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ CondationsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(CondationsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
