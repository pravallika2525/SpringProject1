import { TestBed } from '@angular/core/testing';

import { HerosecservService } from './herosecserv.service';

describe('HerosecservService', () => {
  let service: HerosecservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HerosecservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
