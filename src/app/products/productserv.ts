import { Injectable } from '@angular/core';
import { Product } from '../models/product';
import { NgForm } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class Productserv {
  products: Product[] = [];
  insideproducts: Product[] = [];

  AddToMock(f: NgForm) 
  {
    this.insideproducts.push({
      Name: f.value.NameOf,
      Price: f.value.PriceOf,
      Stock: f.value.Stock
    });

    this.products.push({
      Name: f.value.NameOf,
      Price: f.value.PriceOf,
      Stock: f.value.Stock
    });

    f.resetForm();
  }

  DeleteFromMock(product: Product)
  {
    this.insideproducts.splice(this.insideproducts.indexOf(product), 1);
    this.products.splice(this.products.indexOf(product), 1);
  }

  SearchFor(searchword: string) 
  {
    this.products = this.insideproducts
    .filter(x => x.Name.includes(searchword) 
    || x.Price.toString().includes(searchword)
    || x.Stock.toString().includes(searchword));
  }
}
