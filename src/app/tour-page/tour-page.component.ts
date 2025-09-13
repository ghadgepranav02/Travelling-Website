import { Component } from '@angular/core';

@Component({
  selector: 'daddy-tour-page',
  templateUrl: './tour-page.component.html',
  styleUrls: ['./tour-page.component.scss']
})
export class TourPageComponent {
  appliedFilters: any = {};

  onFilterChange(filters: any) {
    this.appliedFilters = filters;
  }
}
