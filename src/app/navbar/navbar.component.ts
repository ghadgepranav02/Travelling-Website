import { Component } from '@angular/core';

// India types
type Region = 'East India' | 'West India' | 'North India' | 'South India';

interface StateCities {
  state: string;
  cities: string[];
}

// World types
type Continent = 'Asia' | 'Europe' | 'North America' | 'South America' | 'Africa' | 'Australia';

interface CountryCities {
  country: string;
  cities: string[];
}

@Component({
  selector: 'daddy-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  // Mega menu toggles
  megaMenuOpen = false;
  worldMenuOpen = false;

  // Selected region/continent
  selectedRegion: Region = 'East India';
  selectedContinent: Continent = 'Asia';

  // India menu data
  regionCities: Record<Region, StateCities[]> = {
    'East India': [
      { state: 'Chhattisgarh', cities: ['Raipur', 'Bilaspur', 'Durg', 'Korba', 'Rajnandgaon'] },
      { state: 'Odisha', cities: ['Bhubaneswar', 'Cuttack', 'Puri', 'Rourkela', 'Sambalpur'] },
      { state: 'Bihar', cities: ['Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur', 'Darbhanga'] },
      { state: 'Jharkhand', cities: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Hazaribagh'] },
      { state: 'West Bengal', cities: ['Kolkata', 'Howrah', 'Durgapur', 'Asansol', 'Siliguri'] },
      { state: 'Assam', cities: ['Guwahati', 'Dibrugarh', 'Silchar', 'Jorhat', 'Tezpur'] },
    ],
    'West India': [
      { state: 'Rajasthan', cities: ['Jaipur', 'Udaipur', 'Jodhpur', 'Ajmer', 'Bikaner', 'Kota'] },
      { state: 'Gujarat', cities: ['Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar'] },
      { state: 'Goa', cities: ['Panaji', 'Vasco da Gama', 'Margao', 'Mapusa', 'Ponda'] },
      { state: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Thane', 'Solapur'] },
    ],
    'North India': [
      { state: 'Delhi', cities: ['New Delhi', 'Connaught Place', 'Dwarka', 'Rohini', 'Karol Bagh'] },
      { state: 'Punjab', cities: ['Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali'] },
      { state: 'Himachal Pradesh', cities: ['Shimla', 'Manali', 'Dharamshala', 'Solan', 'Mandi', 'Bilaspur'] },
      { state: 'Uttarakhand', cities: ['Dehradun', 'Nainital', 'Haridwar', 'Rishikesh', 'Mussoorie', 'Haldwani'] },
      { state: 'Haryana', cities: ['Gurgaon', 'Faridabad', 'Panipat', 'Karnal', 'Hisar', 'Rohtak'] },
      { state: 'Uttar Pradesh', cities: ['Lucknow', 'Varanasi', 'Agra', 'Prayagraj', 'Kanpur', 'Noida', 'Meerut'] },
      { state: 'Jammu & Kashmir', cities: ['Srinagar', 'Jammu', 'Anantnag', 'Baramulla', 'Leh', 'Kargil'] },
    ],
    'South India': [
      { state: 'Kerala', cities: ['Kochi', 'Thiruvananthapuram', 'Munnar', 'Kozhikode', 'Alappuzha', 'Thrissur'] },
      { state: 'Karnataka', cities: ['Bangalore', 'Mysore', 'Mangalore', 'Hubli', 'Belgaum', 'Gulbarga', 'Shimoga'] },
      { state: 'Tamil Nadu', cities: ['Chennai', 'Madurai', 'Coimbatore', 'Trichy', 'Salem', 'Tirunelveli', 'Vellore'] },
      { state: 'Andhra Pradesh', cities: ['Vijayawada', 'Visakhapatnam', 'Guntur', 'Tirupati', 'Kurnool', 'Rajahmundry'] },
      { state: 'Telangana', cities: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'] },
    ]
  };

  // World menu data
  worldContinents: Record<Continent, CountryCities[]> = {
    Asia: [
      { country: 'Japan', cities: ['Tokyo', 'Osaka', 'Kyoto', 'Hiroshima'] },
      { country: 'China', cities: ['Beijing', 'Shanghai', 'Guangzhou', 'Shenzhen'] },
      { country: 'India', cities: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'] },
      { country: 'Thailand', cities: ['Bangkok', 'Chiang Mai', 'Phuket', 'Pattaya'] },
    ],
    Europe: [
      { country: 'France', cities: ['Paris', 'Lyon', 'Nice', 'Marseille'] },
      { country: 'Germany', cities: ['Berlin', 'Munich', 'Hamburg', 'Frankfurt'] },
      { country: 'Italy', cities: ['Rome', 'Milan', 'Venice', 'Florence'] },
      { country: 'Spain', cities: ['Barcelona', 'Madrid', 'Valencia', 'Seville'] },
    ],
    'North America': [
      { country: 'USA', cities: ['New York', 'Los Angeles', 'Chicago', 'Las Vegas'] },
      { country: 'Canada', cities: ['Toronto', 'Vancouver', 'Montreal', 'Calgary'] },
      { country: 'Mexico', cities: ['Mexico City', 'Cancún', 'Guadalajara', 'Tulum'] },
    ],
    'South America': [
      { country: 'Brazil', cities: ['Rio de Janeiro', 'São Paulo', 'Brasília'] },
      { country: 'Argentina', cities: ['Buenos Aires', 'Mendoza', 'Córdoba'] },
      { country: 'Peru', cities: ['Lima', 'Cusco', 'Arequipa'] },
    ],
    Africa: [
      { country: 'South Africa', cities: ['Cape Town', 'Johannesburg', 'Durban'] },
      { country: 'Kenya', cities: ['Nairobi', 'Mombasa'] },
      { country: 'Egypt', cities: ['Cairo', 'Alexandria', 'Giza'] },
    ],
    Australia: [
      { country: 'Australia', cities: ['Sydney', 'Melbourne', 'Brisbane', 'Perth'] },
      { country: 'New Zealand', cities: ['Auckland', 'Wellington', 'Christchurch'] }
    ]
  };

  // Getter methods for dynamic keys
  get regionKeys(): Region[] {
    return Object.keys(this.regionCities) as Region[];
  }

  get continentKeys(): Continent[] {
    return Object.keys(this.worldContinents) as Continent[];
  }

  selectRegion(region: Region): void {
    this.selectedRegion = region;
  }

  selectContinent(continent: Continent): void {
    this.selectedContinent = continent;
  }
}
