import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import{HttpClient, HttpClientModule} from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './spring/navbar/navbar.component';
import { HerosecComponent } from './spring/herosec/herosec.component';
import { Servsec1Component } from './spring/servsec1/servsec1.component';
import { Servsec2Component } from './spring/servsec2/servsec2.component';
import { PriceComponent } from './spring/price/price.component';
import { FaqcComponent } from './spring/faqc/faqc.component';
import { FootercComponent } from './spring/footerc/footerc.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HerosecComponent,
    Servsec1Component,
    Servsec2Component,
    PriceComponent,
    FaqcComponent,
    FootercComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
