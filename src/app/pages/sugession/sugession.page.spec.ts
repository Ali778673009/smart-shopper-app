import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SugessionPage } from './sugession.page';

describe('SugessionPage', () => {
  let component: SugessionPage;
  let fixture: ComponentFixture<SugessionPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SugessionPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SugessionPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
