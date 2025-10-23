import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servsec1Component } from './servsec1.component';

describe('Servsec1Component', () => {
  let component: Servsec1Component;
  let fixture: ComponentFixture<Servsec1Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Servsec1Component]
    });
    fixture = TestBed.createComponent(Servsec1Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
