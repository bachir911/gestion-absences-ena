import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListeAnniversairesComponent } from './liste-anniversaires.component';

describe('ListeAnniversairesComponent', () => {
  let component: ListeAnniversairesComponent;
  let fixture: ComponentFixture<ListeAnniversairesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListeAnniversairesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ListeAnniversairesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
