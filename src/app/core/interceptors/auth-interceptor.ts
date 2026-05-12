import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const _authService=inject(AuthService)
  const token = _authService.checkIfLoggedInAndReturnToken()
  if(token){

    // const headers = new HttpHeaders({Authorization:`Bearer ${token}`})

const cloned=req.clone({
  setHeaders:{Authorization:`Bearer ${token}`}
})
return next(cloned)
  }
  return next(req);
};
