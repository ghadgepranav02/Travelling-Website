import { Injectable } from '@angular/core';
import { Tour } from './africa-tour.component'; // import interface

@Injectable({ providedIn: 'root' })
export class TourService {
  private tours: Tour[] = [
    {
      code: 'VY',
      duration: '5N/6D',
      categories: ['Safari', 'Adventure', 'Explorer'],
      title: 'Kenya Safari',
      dates: 4,
      price: '₹2,35,000',
      image: '/assets/kenya-safari.jpg'
    },
    {
      code: 'VK',
      duration: '8N/9D',
      categories: ['Explorer'],
      title: 'Kilimanjaro Trek',
      dates: 1,
      price: '₹3,05,000',
      image: '/assets/kilimanjaro.jpg'
    },
    {
      code: 'V1',
      duration: '12N/13D',
      categories: ['Safari', 'Adventure', 'Explorer'],
      title: 'South Africa Kenya With Victoria Falls',
      dates: 6,
      price: '₹3,99,000',
      image: '/assets/south-africa.jpg',
      badge: 'Best Seller',
      monsoonOffer: 'Includes Monsoon Discount ₹3,000'
    }
  ];

  getTours() {
    return this.tours;
  }
}
