import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'
import { Authserv } from '../authserv';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.less',
})
export class Login {
  constructor(public login: Authserv)
  {

  }
}
