import { TestBed } from '@angular/core/testing';

import { Servsec2Service } from './servsec2.service';

describe('Servsec2Service', () => {
  let service: Servsec2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servsec2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
