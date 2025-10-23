import { TestBed } from '@angular/core/testing';

import { NavbarservService } from './navbarserv.service';

describe('NavbarservService', () => {
  let service: NavbarservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NavbarservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
