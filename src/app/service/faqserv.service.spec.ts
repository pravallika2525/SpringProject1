import { TestBed } from '@angular/core/testing';

import { FaqservService } from './faqserv.service';

describe('FaqservService', () => {
  let service: FaqservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FaqservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
