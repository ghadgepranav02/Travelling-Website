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
  highlights?: string[];
  inclusions?: string[];

  // 🔥 Added for filters
  departureDates: string[];   // needed for date filter
  region: string;             // "India" or "World"
}


  export const PACKAGES: TravelPackage[] = [
  {
    id: 1,
    slug: "seniors-special-kerala",
    title: "Seniors' Special Kerala",
    price: "₹50,000",
    days: "8 Days | 3 Dept.",
    image: "assets/img/kerala.jpg",
    description: "Kerala tour covering Thiruvananthapuram, Alleppey, Munnar, Cochin & more.",
    detailPrice: "₹55,000",
    detailDuration: "8 Days | 6 Cities | 2 States",
    highlights: [
      "Houseboat stay in Alleppey",
      "Tea plantations in Munnar",
      "Kathakali dance show"
    ],
    inclusions: [
      "Hotel stay with breakfast",
      "Sightseeing tours",
      "Airport transfers"
    ],
    departureDates: ["September-2025", "October-2025", "November-2025"], // ✅
    region: "India" // ✅
  },
  {
    id: 2,
    slug: "seniors-special-andaman",
    title: "Seniors' Special Andaman",
    price: "₹75,000",
    days: "7 Days | 2 Dept.",
    image: "assets/img/andaman.jpg",
    description: "Beautiful beaches & islands of Andaman.",
    detailPrice: "₹75,000",
    detailDuration: "7 Days | 5 Cities",
    highlights: [
      "Radhanagar Beach visit",
      "Snorkeling experience",
      "Ross Island sightseeing"
    ],
    inclusions: [
      "Ferry and sightseeing",
      "Hotel stay with breakfast",
      "Local guide services"
    ],
    departureDates: ["October-2025", "February-2026"], // ✅
    region: "India" // ✅
  },
  {
    id: 3,
    slug: "seniors-special-mauritius",
    title: "Seniors' Special Mauritius",
    price: "₹1,55,000",
    days: "7 Days | 1 Dept.",
    image: "assets/img/mauritius.jpg",
    description: "Enjoy the luxury and beaches of Mauritius.",
    detailPrice: "₹1,55,000",
    detailDuration: "7 Days | 1 Dept.",
    highlights: [
      "Beach resort stay",
      "Catamaran cruise",
      "Botanical garden visit"
    ],
    inclusions: [
      "All meals included",
      "Airport transfers",
      "Guided tours"
    ],
    departureDates: ["November-2025", "March-2026"], // ✅
    region: "World" // ✅
  },
  {
    id: 4,
    slug: "seniors-special-raipur",
    title: "Seniors' Special Raipur",
    price: "₹28,000",
    days: "4 Days | 2 Dept.",
    image: "assets/img/raipur.jpg",
    description: "Explore Raipur city highlights with culture and heritage.",
    detailPrice: "₹28,000",
    detailDuration: "4 Days | 1 City",
    highlights: [
      "Heritage city tour",
      "Local cuisine tasting"
    ],
    inclusions: [
      "Hotel stay with breakfast",
      "Local sightseeing"
    ],
    departureDates: ["September-2025", "February-2026"], // ✅
    region: "India" // ✅
  },
  {
    id: 5,
    slug: "seniors-special-tribal",
    title: "Raipur & Tribal Cultural Experience",
    price: "₹35,000",
    days: "5 Days | 1 Dept.",
    image: "assets/img/raipur-tribal.jpg",
    description: "Explore tribal culture and lifestyle around Raipur.",
    detailPrice: "₹35,000",
    detailDuration: "5 Days | 3 Cities",
    highlights: [
      "Tribal village visit",
      "Cultural performances"
    ],
    inclusions: [
      "Hotel stay",
      "Local guides",
      "Meals included"
    ],
    departureDates: ["October-2025"], // ✅
    region: "India" // ✅
  },
  {
    id: 6,
    slug: "seniors-special-goa",
    title: "Seniors' Special Goa",
    price: "₹45,000",
    days: "6 Days | 2 Dept.",
    image: "assets/img/goa.jpg",
    description: "Relaxing beaches and nightlife experience in Goa.",
    detailPrice: "₹45,000",
    detailDuration: "6 Days | 2 Cities",
    highlights: [
      "Beach relaxation",
      "Night market visit",
      "Water sports"
    ],
    inclusions: [
      "Hotel stay",
      "Breakfast",
      "Transfers"
    ],
    departureDates: ["March-2026"], // ✅
    region: "India" // ✅
  }
];
