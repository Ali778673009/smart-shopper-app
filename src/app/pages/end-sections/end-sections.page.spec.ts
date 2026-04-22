import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { EndSectionsPage } from './end-sections.page';

describe('EndSectionsPage', () => {
  let component: EndSectionsPage;
  let fixture: ComponentFixture<EndSectionsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EndSectionsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(EndSectionsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
