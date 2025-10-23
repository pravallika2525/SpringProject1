import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FaqcComponent } from './faqc.component';

describe('FaqcComponent', () => {
  let component: FaqcComponent;
  let fixture: ComponentFixture<FaqcComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FaqcComponent]
    });
    fixture = TestBed.createComponent(FaqcComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
