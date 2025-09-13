import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'daddy-seller-info',
  templateUrl: './seller-info.component.html',
  styleUrls: ['./seller-info.component.scss']
})
export class SellerInfoComponent {
    productId: string | null = null;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Get productId from parent route
    this.route.parent?.paramMap.subscribe(params => {
      this.productId = params.get('id');
    });
  }
}
