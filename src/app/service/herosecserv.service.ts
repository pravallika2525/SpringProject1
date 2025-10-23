import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Herosec } from '../model/herosec';

@Injectable({
  providedIn: 'root'
})
export class HerosecservService {

  private url="http://localhost:8086/api/v1/getherosec";
  constructor(private http:HttpClient) { }
  addherosec():Observable<Herosec>{
    return this.http.get<Herosec>(this.url);
  }
}
