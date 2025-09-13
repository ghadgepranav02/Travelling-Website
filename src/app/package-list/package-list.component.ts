import { Component, Input } from '@angular/core';
import { PACKAGES, TravelPackage } from '../shared/packages';

@Component({
  selector: 'daddy-package-list',
  templateUrl: './package-list.component.html',
  styleUrls: ['./package-list.component.scss']
})
export class PackageListComponent {
  @Input() filters: any;

  tours: TravelPackage[] = PACKAGES;

  get filteredTours(): TravelPackage[] {
    let filtered = [...this.tours];

    // Duration filter
    if (this.filters?.duration) {
      const min = this.filters.duration.min;
      const max = this.filters.duration.max;
      filtered = filtered.filter(tour => {
        const days = parseInt(tour.days.split(' ')[0], 10);
        return days >= min && days <= max;
      });
    }

    // Date filter
    if (this.filters?.dates?.length > 0) {
      filtered = filtered.filter(tour =>
        this.filters.dates.some((date: string) =>
          tour.departureDates?.includes(date)
        )
      );
    }

    // Price filter
    if (this.filters?.price) {
      filtered = filtered.filter(tour => {
        const priceValue = parseInt(tour.price.replace(/[^0-9]/g, ''), 10); // numeric value only
        switch (this.filters.price) {
          case 'Below ₹1.2L':
            return priceValue < 120000;
          case '₹1.2L - ₹3.2L':
            return priceValue >= 120000 && priceValue <= 320000;
          case '₹3.2L - ₹5.2L':
            return priceValue >= 320000 && priceValue <= 520000;
          case 'Above ₹5.2L':
            return priceValue > 520000;
          default:
            return true;
        }
      });
    }

    // Indian Tours filter
    if (this.filters?.indianTours?.length > 0) {
      filtered = filtered.filter(tour =>
        this.filters.indianTours.includes(tour.region)
      );
    }

    // World Tours filter
    if (this.filters?.worldTours?.length > 0) {
      filtered = filtered.filter(tour =>
        this.filters.worldTours.includes(tour.region)
      );
    }

    return filtered;
  }
}
