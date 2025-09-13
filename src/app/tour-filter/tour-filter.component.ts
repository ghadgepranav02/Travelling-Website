import { Component, EventEmitter, Output, Input, OnInit } from '@angular/core';

type SectionKey = 'duration' | 'date' | 'price' | 'indian' | 'world';

@Component({
  selector: 'daddy-tour-filter',
  templateUrl: './tour-filter.component.html',
  styleUrls: ['./tour-filter.component.scss']
})
export class TourFilterComponent implements OnInit {
  @Output() filterChanged = new EventEmitter<any>();
  @Input() filters: any; // receive initial filters from parent

  isOpen: Record<SectionKey, boolean> = {
    duration: true,
    date: true,
    price: false,
    indian: false,
    world: false
  };

  minDuration = 7;
  maxDuration = 20;

  departureDates = [
    'September-2025',
    'October-2025',
    'November-2025',
    'February-2026',
    'March-2026'
  ];
  selectedDates: string[] = [];

  priceRanges = [
    'Below ₹1.2L',
    '₹1.2L - ₹3.2L',
    '₹3.2L - ₹5.2L',
    'Above ₹5.2L'
  ];
  selectedPrice = '';

  indianTours = ['Goa', 'Kerala', 'Rajasthan'];
  selectedIndianTours: string[] = [];

  worldTours = ['Europe', 'USA', 'Australia'];
  selectedWorldTours: string[] = [];

  ngOnInit(): void {
    // Initialize sliders if parent provides a duration (from URL query param)
    if (this.filters?.duration) {
      this.minDuration = this.filters.duration.min;
      this.maxDuration = this.filters.duration.max;
    }
  }

  toggleSection(section: SectionKey) {
    this.isOpen[section] = !this.isOpen[section];
  }

  onDurationChange() {
    this.emitFilters();
  }

  onDateChange(date: string, event: any) {
    if (event.target.checked) this.selectedDates.push(date);
    else this.selectedDates = this.selectedDates.filter(d => d !== date);
    this.emitFilters();
  }

  onPriceChange(price: string) {
    this.selectedPrice = price;
    this.emitFilters();
  }

  onIndianTourChange(tour: string, event: any) {
    if (event.target.checked) this.selectedIndianTours.push(tour);
    else this.selectedIndianTours = this.selectedIndianTours.filter(t => t !== tour);
    this.emitFilters();
  }

  onWorldTourChange(tour: string, event: any) {
    if (event.target.checked) this.selectedWorldTours.push(tour);
    else this.selectedWorldTours = this.selectedWorldTours.filter(t => t !== tour);
    this.emitFilters();
  }

  emitFilters() {
    this.filterChanged.emit({
      duration: { min: this.minDuration, max: this.maxDuration },
      dates: this.selectedDates,
      price: this.selectedPrice,
      indianTours: this.selectedIndianTours,
      worldTours: this.selectedWorldTours
    });
  }
}
