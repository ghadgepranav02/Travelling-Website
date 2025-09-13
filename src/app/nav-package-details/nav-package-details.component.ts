import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PACKAGES, TravelPackage } from '../shared/packages';

@Component({
  selector: 'daddy-nav-package-details',
  templateUrl: './nav-package-details.component.html',
  styleUrls: ['./nav-package-details.component.scss']
})
export class NavPackageDetailsComponent {
  pkg?: TravelPackage;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const slug = this.route.snapshot.paramMap.get('slug'); // get slug from route
    if (slug) {
      this.pkg = PACKAGES.find(p => p.slug.toLowerCase() === slug.toLowerCase());
    }
  }
}
