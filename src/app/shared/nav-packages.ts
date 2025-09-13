// src/app/shared/nav-packages.ts

export interface TravelPackage {
  id: number;
  slug: string;
  title: string;
  price: string;
  days: string;
  image: string;
  description: string;
  detailPrice: string;
  detailDuration: string;
}

export const NAV_PACKAGES: TravelPackage[] = [
  {
    id: 1,
    slug: 'raipur',
    title: 'Discover Raipur',
    price: '₹12,000',
    days: '3 Days / 2 Nights',
    image: 'assets/img/raipur.jpg',
    description:
      'Explore the cultural charm of Chhattisgarh with local temples, nature parks, and tribal heritage.',
    detailPrice: '₹12,000 per person (all inclusive)',
    detailDuration: '3 Days / 2 Nights guided tour',
  },
  {
    id: 2,
    slug: 'tokyo',
    title: 'Experience Tokyo',
    price: '¥95,000',
    days: '5 Days / 4 Nights',
    image: 'assets/img/tokyo.jpg',
    description:
      'Discover Tokyo’s futuristic skyline, Shibuya Crossing, historic temples, and authentic sushi culture.',
    detailPrice: '₹95,000 per person (excluding airfare)',
    detailDuration: '5 Days / 4 Nights guided tour',
  },
  // 👉 Add more city-based packages here
];
