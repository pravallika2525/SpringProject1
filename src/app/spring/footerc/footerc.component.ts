import { Component, OnInit } from '@angular/core';
import { Footer } from 'src/app/model/footer';
import { FooterservService } from 'src/app/service/footerserv.service';

@Component({
  selector: 'app-footerc',
  templateUrl: './footerc.component.html',
  styleUrls: ['./footerc.component.css']
})
export class FootercComponent implements OnInit {
 footer!:Footer;
  constructor(private service:FooterservService){}
  ngOnInit(): void {
      this.service.insertingfooter().subscribe(data => this.footer=data)
  }
}
