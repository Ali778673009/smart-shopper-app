import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { SubSectionsPage } from './sub-sections.page';

describe('SubSectionsPage', () => {
  let component: SubSectionsPage;
  let fixture: ComponentFixture<SubSectionsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SubSectionsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(SubSectionsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
