import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { PriceComponent } from '../spring/price/price.component';
import { Price } from '../model/price';

@Injectable({
  providedIn: 'root'
})
export class PriceService {

  private url="http://localhost:8086/api/v1/getprice"
  constructor(private http:HttpClient) { }
  getprice():Observable<Price>{
   return this.http.get<Price>(this.url);
  }
}
