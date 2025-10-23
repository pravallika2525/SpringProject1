import { Component, OnInit } from '@angular/core';
import { Price } from 'src/app/model/price';
import { PriceService } from 'src/app/service/price.service';

@Component({
  selector: 'app-price',
  templateUrl: './price.component.html',
  styleUrls: ['./price.component.css']
})
export class PriceComponent implements OnInit {
  price!: Price;   
  constructor(private service: PriceService) {}

  ngOnInit(): void {
    this.service.getprice().subscribe(data => {
      this.price = data;
    });
  }
}
