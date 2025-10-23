import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Footer } from '../model/footer';

@Injectable({
  providedIn: 'root'
})
export class FooterservService {

  private url="http://localhost:8086/api/v1/getfooter"
  constructor(private http:HttpClient) { }
  insertingfooter():Observable<Footer>{
    return this.http.get<Footer>(this.url)

  }
}
