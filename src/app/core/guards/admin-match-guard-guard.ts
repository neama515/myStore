import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const adminMatchGuardGuard: CanMatchFn = (route, segments) => {

const _auth=inject(AuthService)
  const _router = inject(Router)
  if(_auth.checkIfLoggedInAndReturnRole()==='admin'){
  return true;

  }else{
return _router.navigate(['/login'])
  }

};
