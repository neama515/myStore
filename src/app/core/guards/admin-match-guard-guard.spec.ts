import { TestBed } from '@angular/core/testing';
import { CanMatchFn } from '@angular/router';

import { adminMatchGuardGuard } from './admin-match-guard-guard';

describe('adminMatchGuardGuard', () => {
  const executeGuard: CanMatchFn = (...guardParameters) =>
    TestBed.runInInjectionContext(() => adminMatchGuardGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
