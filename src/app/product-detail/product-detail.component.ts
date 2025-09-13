import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'daddy-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent implements OnInit {
  productId: string | null = null;
  category:string |null=null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.productId = params.get('id');
      console.log('Product ID:', this.productId);
    });
    this.route.queryParamMap.subscribe(params => {
      this.category = params.get('category');
      console.log('category:', this.category);
    });
  
    // this.route.paramMap.subscribe(params => {
    //   this.productId = params.get('id');
    // });
  }

  
}
