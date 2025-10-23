import { TestBed } from '@angular/core/testing';

import { FooterservService } from './footerserv.service';

describe('FooterservService', () => {
  let service: FooterservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FooterservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
