import { Component, OnInit } from '@angular/core';
import { Servsec1 } from 'src/app/model/servsec1';
import { Servsec1Service } from 'src/app/service/servsec1.service';

@Component({
  selector: 'app-servsec1',
  templateUrl: './servsec1.component.html',
  styleUrls: ['./servsec1.component.css']
})
export class Servsec1Component implements OnInit{

  serv1!:Servsec1;
  constructor(private service:Servsec1Service){}
  ngOnInit(): void {
        this.service.addservsec().subscribe(data => this.serv1=data)
  }
}
