import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Servsec1 } from '../model/servsec1';

@Injectable({
  providedIn: 'root'
})
export class Servsec1Service {

  private url="http://localhost:8086/api/v1/getservice1"
  constructor(private http:HttpClient) { }
  addservsec():Observable<Servsec1>{
return this.http.get<Servsec1>(this.url)
}}
