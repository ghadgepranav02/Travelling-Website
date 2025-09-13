import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PACKAGES, TravelPackage } from '../shared/packages';


@Component({
  selector: 'daddy-package-detail',
  templateUrl: './package-detail.component.html',
  styleUrls: ['./package-detail.component.scss']
})
export class PackageDetailComponent {
  pkg?: TravelPackage;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const slug = params.get('slug');
      if (slug) {
        this.pkg = PACKAGES.find(p => p.slug === slug);
      }
    });
  }
}
