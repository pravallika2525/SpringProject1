import { Component, OnInit } from '@angular/core';
import { Herosec } from 'src/app/model/herosec';
import { HerosecservService } from 'src/app/service/herosecserv.service';

@Component({
  selector: 'app-herosec',
  templateUrl: './herosec.component.html',
  styleUrls: ['./herosec.component.css']
})
export class HerosecComponent implements OnInit{
  herosec!:Herosec;
constructor(private service:HerosecservService){}
  ngOnInit():void{
  this.service.addherosec().subscribe(data => this.herosec=data)
}
}
