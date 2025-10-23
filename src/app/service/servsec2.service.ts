import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Servsec2 } from '../model/servsec2';

@Injectable({
  providedIn: 'root'
})
export class Servsec2Service {

    private url="http://localhost:8086/api/v1/getservice2"
    constructor(private http:HttpClient) { }
    addservsec():Observable<Servsec2>{
  return this.http.get<Servsec2>(this.url)
  }
}
