import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HerosecComponent } from './herosec.component';

describe('HerosecComponent', () => {
  let component: HerosecComponent;
  let fixture: ComponentFixture<HerosecComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HerosecComponent]
    });
    fixture = TestBed.createComponent(HerosecComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
