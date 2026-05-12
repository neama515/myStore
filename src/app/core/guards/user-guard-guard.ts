import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const userGuardGuard: CanActivateFn = (route, state) => {
  const _auth=inject(AuthService)
  const _router = inject(Router)
  if(_auth.checkIfLoggedInAndReturnRole()==='user'){
  return true;

  }else{
return _router.navigate(['/login'])
  }
};
