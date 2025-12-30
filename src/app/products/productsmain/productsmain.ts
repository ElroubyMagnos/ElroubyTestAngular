import { Component } from '@angular/core';
import { Productserv } from '../productserv';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-productsmain',
  imports: [FormsModule],
  templateUrl: './productsmain.html',
  styleUrl: './productsmain.less',
})
export class Productsmain {
  constructor(public productsrv: Productserv)
  {}
}
