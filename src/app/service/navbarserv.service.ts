import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Navbarmodel } from '../model/navbarmodel';

@Injectable({
  providedIn: 'root'
})
export class NavbarservService {

  private url="http://localhost:8086/api/v1/gett";
  constructor(private http:HttpClient) { }
  adding():Observable<Navbarmodel>{
   return this.http.get<Navbarmodel>(this.url);
  }
}
