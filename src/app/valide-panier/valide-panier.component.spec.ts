import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidePanierComponent } from './valide-panier.component';

describe('ValidePanierComponent', () => {
  let component: ValidePanierComponent;
  let fixture: ComponentFixture<ValidePanierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidePanierComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ValidePanierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
