import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { TravelPackage, NAV_PACKAGES } from '../shared/nav-packages';

@Component({
  selector: 'daddy-tours',
  templateUrl: './tours.component.html',
  styleUrls: ['./tours.component.scss']
})
export class ToursComponent implements OnInit {
  slug: string = '';
  packageData?: TravelPackage;
  filters: any = {}; 
  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // 1️⃣ Get slug from route params
    this.route.paramMap.subscribe((params: ParamMap) => {
      this.slug = params.get('slug') || '';
      this.packageData = NAV_PACKAGES.find(
        pkg => pkg.slug.toLowerCase() === this.slug.toLowerCase()
      );
    });

    // 2️⃣ Get query param 'days' if exists (pre-filter by days)
    this.route.queryParamMap.subscribe(params => {
      const daysParam = params.get('days');
      if (daysParam) {
        const dayNumber = parseInt(daysParam, 10);
        if (!isNaN(dayNumber)) {
          // Initialize duration filter with the day from query param
          this.filters.duration = { min: dayNumber, max: dayNumber };
        }
      }
    });
  }
}
