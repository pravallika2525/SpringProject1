import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servsec2Component } from './servsec2.component';

describe('Servsec2Component', () => {
  let component: Servsec2Component;
  let fixture: ComponentFixture<Servsec2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [Servsec2Component]
    });
    fixture = TestBed.createComponent(Servsec2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
