import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Faq } from '../model/faq';

@Injectable({
  providedIn: 'root'
})
export class FaqservService {

  private url="http://localhost:8086/api/v1/getfaq"
  constructor(private http:HttpClient) { }
  addingfaq():Observable<Faq>{
return this.http.get<Faq>(this.url)
  }
}
