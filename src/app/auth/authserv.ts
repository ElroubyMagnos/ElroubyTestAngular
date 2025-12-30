import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root',
})
export class Authserv {
  login(email: string, pass: string)
  {
    if (email && pass && email.length > 0 && pass.length > 0)
    {
      localStorage.setItem('Token', `${email}|${pass}`);
      this.toastr.success('Logged in Successfully')

      this.router.navigate(['/products'])
    }
    else
    {
      this.toastr.error('Fail to login')
    }
  }
  logout()
  {
    localStorage.clear();
  }
  isLoggedIn() : boolean
  {
    if (isPlatformBrowser(this.platformId))
    {
      var Token = localStorage.getItem('Token');
      if (Token)
        return true;
    }
    return false;
  }

  constructor(private toastr: ToastrService, private router: Router, @Inject(PLATFORM_ID) private platformId: Object)
  {}
}
