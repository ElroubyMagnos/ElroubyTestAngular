import { TestBed } from '@angular/core/testing';

import { Authserv } from './authserv';

describe('Authserv', () => {
  let service: Authserv;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Authserv);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
