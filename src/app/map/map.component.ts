import { Component, ElementRef, QueryList, ViewChildren, AfterViewInit } from '@angular/core';

type Category = 'Desert' | 'Hill Stations' | 'Beach' | 'Safari';

@Component({
  selector: 'daddy-map',
  templateUrl: './map.component.html',
  styleUrls: ['./map.component.scss']
})
export class MapComponent implements AfterViewInit {
  @ViewChildren('continentImg') continentImgs!: QueryList<ElementRef<HTMLImageElement>>;

  isInternational = true;

  // 🌍 International Locations
  locations = [
    {
      name: 'North America',
      position: { top: '15%', left: '0%' },
      mapImg: '/assets/img/north-america.png',
      packages: [
        { title: 'USA West Coast', image: '/assets/img/usa.jpg', price: '₹2,50,000' },
        { title: 'Canada Rockies', image: '/assets/img/canada.jpg', price: '₹2,20,000' }
      ]
    },
    {
      name: 'South America',
      position: { top: '15%', left: '20%' },
      mapImg: '/assets/img/south-america.png',
      packages: [
        { title: 'Brazil Carnival', image: '/assets/img/brazil.jpg', price: '₹1,80,000' },
        { title: 'Peru & Machu Picchu', image: '/assets/img/peru.jpg', price: '₹2,40,000' }
      ]
    },
    {
      name: 'Europe',
      position: { top: '15%', left: '40%' },
      mapImg: '/assets/img/europe.png',
      packages: [
        { title: 'Paris & Swiss Alps', image: '/assets/img/europe.jpg', price: '₹3,20,000' },
        { title: 'Italy & Greece', image: '/assets/img/italy.jpg', price: '₹2,90,000' }
      ]
    },
    {
      name: 'Africa',
      position: { top: '15%', left: '60%' },
      mapImg: '/assets/img/africa.png',
      packages: [
        { title: 'Kenya Safari', image: '/assets/img/kenya.jpg', price: '₹1,50,000' },
        { title: 'Egypt Pyramids', image: '/assets/img/egypt.jpg', price: '₹2,20,000' }
      ]
    },
    {
      name: 'Asia',
      position: { top: '15%', left: '80%' },
      mapImg: '/assets/img/asia.png',
      packages: [
        { title: 'Thailand Beaches', image: '/assets/img/thailand.jpg', price: '₹80,000' },
        { title: 'Japan Tour', image: '/assets/img/japan.jpg', price: '₹2,00,000' }
      ]
    },
    {
      name: 'Australia',
      position: { top: '15%', left: '100%' },
      mapImg: '/assets/img/australia.png',
      packages: [
        { title: 'Sydney & Melbourne', image: '/assets/img/australia.jpg', price: '₹1,90,000' },
        { title: 'Great Barrier Reef', image: '/assets/img/reef.jpg', price: '₹2,30,000' }
      ]
    }
  ];

  // 🇮🇳 Domestic Locations
  domesticLocations = [
    {
      name: 'North India',
      position: { top: '15%', left: '0%' },
      mapImg: '/assets/img/east-india.png',
      packages: [
        { title: 'Delhi', image: '/assets/img/delhi.jpg', price: '₹15,000' },
        { title: 'Himachal Pradesh', image: '/assets/img/himachal.jpg', price: '₹18,000' },
        { title: 'Jammu & Kashmir', image: '/assets/img/kashmir.jpg', price: '₹22,000' },
        { title: 'Leh & Ladakh', image: '/assets/img/ladakh.jpg', price: '₹25,000' }
      ]
    },
    {
      name: 'East India',
      position: { top: '15%', left: '25%' },
      mapImg: '/assets/img/east-india.png',
      packages: [
        { title: 'Odisha', image: '/assets/img/odisha.jpg', price: '₹12,000' },
        { title: 'Darjeeling', image: '/assets/img/darjeeling.jpg', price: '₹16,000' },
        { title: 'Assam & Meghalaya', image: '/assets/img/north-east.jpg', price: '₹20,000' }
      ]
    },
    {
      name: 'West India',
      position: { top: '15%', left: '50%' },
      mapImg: '/assets/img/west-india.png',
      packages: [
        { title: 'Rajasthan', image: '/assets/img/rajasthan.jpg', price: '₹19,000' },
        { title: 'Gujarat', image: '/assets/img/gujarat.jpg', price: '₹17,000' },
        { title: 'Goa', image: '/assets/img/goa.jpg', price: '₹14,000' }
      ]
    },
    {
      name: 'South India',
      position: { top: '15%', left: '75%' },
      mapImg: '/assets/img/south-india.png',
      packages: [
        { title: 'Kerala', image: '/assets/img/kerala.jpg', price: '₹21,000' },
        { title: 'Tamil Nadu', image: '/assets/img/tamilnadu.jpg', price: '₹18,000' },
        { title: 'Karnataka', image: '/assets/img/karnataka.jpg', price: '₹20,000' }
      ]
    }
  ];

  selectedLocation = this.locations[0];
  arrowPos = { top: '0px', left: '0px' };

  ngAfterViewInit() {
    this.updateArrowPos(0); // default on first load
  }

  toggleMode(event: Event) {
    this.isInternational = (event.target as HTMLInputElement).checked;
    this.selectedLocation = this.isInternational
      ? this.locations[0]
      : this.domesticLocations[0];
    this.updateArrowPos(0);
  }

  selectLocation(loc: any, index: number) {
    this.selectedLocation = loc;
    this.updateArrowPos(index);
  }

  get currentLocations() {
    return this.isInternational ? this.locations : this.domesticLocations;
  }

  get selectedPackages() {
    return this.selectedLocation?.packages || [];
  }

  updateArrowPos(index: number) {
    const imgEl = this.continentImgs.get(index)?.nativeElement;
    if (imgEl) {
      const rect = imgEl.getBoundingClientRect();
      const parentRect = imgEl.offsetParent?.getBoundingClientRect()!;
      const centerX = rect.left - parentRect.left + rect.width / 2;
      const topY = rect.top - parentRect.top;

      this.arrowPos = {
        top: `${topY - 20}px`,
        left: `${centerX}px`
      };
    }
  }

  // Adventure Categories
  selectedCategory: Category = 'Desert';

  categories: { name: Category; icon: string }[] = [
    { name: 'Desert', icon: 'desert' },
    { name: 'Hill Stations', icon: 'hill' },
    { name: 'Beach', icon: 'beach' },
    { name: 'Safari', icon: 'safari' }
  ];

  places: Record<Category, { name: string; image: string }[]> = {
    Desert: [
      { name: 'Rajasthan', image: '/assets/img/desert1.jpg' },
      { name: 'Dubai', image: '/assets/img/desert2.jpg' },
      { name: 'Sahara', image: '/assets/img/desert3.jpg' }
    ],
    'Hill Stations': [
      { name: 'Manali', image: '/assets/img/hill1.jpg' },
      { name: 'Shimla', image: '/assets/img/hill2.jpg' },
      { name: 'Darjeeling', image: '/assets/img/hill3.jpg' }
    ],
    Beach: [
      { name: 'Goa', image: '/assets/img/beach1.jpg' },
      { name: 'Maldives', image: '/assets/img/beach2.jpg' },
      { name: 'Bali', image: '/assets/img/beach3.jpg' }
    ],
    Safari: [
      { name: 'Singapore', image: '/assets/img/singapore.jpg' },
      { name: 'Australia', image: '/assets/img/australia.jpg' },
      { name: 'Kenya', image: '/assets/img/kenya.jpg' },
      { name: 'Madhya Pradesh', image: '/assets/img/madhya-pradesh.jpg' },
      { name: 'Maharashtra', image: '/assets/img/maharashtra.jpg' }
    ]
  };

  get filteredPlaces() {
    return this.places[this.selectedCategory];
  }

  selectCategory(category: Category) {
    this.selectedCategory = category;
  }
}
