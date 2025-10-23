import { TestBed } from '@angular/core/testing';

import { Servsec1Service } from './servsec1.service';

describe('Servsec1Service', () => {
  let service: Servsec1Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servsec1Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
