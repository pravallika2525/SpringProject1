import { Component, OnInit } from '@angular/core';
import { Navbarmodel } from 'src/app/model/navbarmodel';
import { NavbarservService } from 'src/app/service/navbarserv.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  navbars!:Navbarmodel;
  constructor(private service :NavbarservService){}
  ngOnInit():void{
  this.service.adding().subscribe(data => this.navbars=data)
  }
}
