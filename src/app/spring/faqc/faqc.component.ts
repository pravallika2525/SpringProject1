import { Component, OnInit } from '@angular/core';
import { Faq } from 'src/app/model/faq';
import { FaqservService } from 'src/app/service/faqserv.service';

@Component({
  selector: 'app-faqc',
  templateUrl: './faqc.component.html',
  styleUrls: ['./faqc.component.css']
})
export class FaqcComponent implements OnInit {
  faq!:Faq;
constructor(private service:FaqservService){}
  ngOnInit():void{
  this.service.addingfaq().subscribe(data => this.faq=data)
  }
}
