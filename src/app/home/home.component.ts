import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'daddy-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  // styles:['']
})
export class HomeComponent {
 productId=12345;
 constructor(private _router:Router){}
 navigateToProductDetail(){
  this._router.navigate(["/product"]);
 }
}
