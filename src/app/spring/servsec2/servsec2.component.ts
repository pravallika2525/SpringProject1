import { Component } from '@angular/core';
import { Servsec2 } from 'src/app/model/servsec2';
import { Servsec2Service } from 'src/app/service/servsec2.service';

@Component({
  selector: 'app-servsec2',
  templateUrl: './servsec2.component.html',
  styleUrls: ['./servsec2.component.css']
})
export class Servsec2Component {

  serv2!:Servsec2;
  constructor(private service:Servsec2Service){}
  ngOnInit(): void {
        this.service.addservsec().subscribe(data => this.serv2=data)
  }
}
