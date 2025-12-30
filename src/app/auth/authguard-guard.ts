import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Authserv } from './authserv';

export const authguardGuard: CanActivateFn = (route, state) => {
  var authserv = inject(Authserv);
  var router = inject(Router);


  var logged = authserv.isLoggedIn();
  if (!logged)
  {
    router.navigate(['/login']);
  }
  
  return logged;
};
