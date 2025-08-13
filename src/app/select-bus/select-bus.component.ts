import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-bus',
  standalone: false,
  templateUrl: './select-bus.component.html',
  styleUrls: ['./select-bus.component.css']
})
export class SelectBusComponent implements OnInit {
  buses = [
    {
      name: 'AC Travels Luxury Bus',
      price: '₹60,000',
      image: './jonathan-borba-T5jzpRTVF1U-unsplash.jpg',
      features: ['AC Seater', 'DJ Lights', 'Dolby Atmos', 'Wi-Fi'],
      description: 'Travel in style with our luxury bus, featuring top-tier entertainment and comfort for an unforgettable journey.',
      booked: false
    },
    {
      name: 'Royal Star Sleeper Bus',
      price: '₹75,000',
      image: '/juan-encalada-6mcVaoGNz1w-unsplash.jpg',
      features: ['Sleeper Berths', 'AC', 'Personal TV', 'Charging Ports'],
      description: 'Enjoy a restful journey with our sleeper bus, designed for long-distance travel with premium amenities.',
      booked: false
    },
    {
      name: 'SJ Travels Van - Premium',
      price: '₹60,000',
      image: 'assets/images/black_and_white.jpg',
      features: ['Diesel Engine', 'Automatic', 'Leather Seats', 'Climate Control'],
      description: 'Perfect for family or group trips, offering spacious interiors and modern comforts.',
      booked: false
    },
    {
      name: 'SJ Travels Van - Deluxe',
      price: '₹65,000',
      image: 'assets/images/black_and_white.jpg',
      features: ['Diesel Engine', 'Automatic', 'Panoramic Windows', 'Mini Fridge'],
      description: 'Experience deluxe travel with added features for a seamless and comfortable ride.',
      booked: false
    },
    {
      name: 'Elite Cruiser Party Bus',
      price: '₹80,000',
      image: 'assets/images/party_bus.jpg',
      features: ['Dance Floor', 'LED Lighting', 'Premium Sound', 'Bar Area'],
      description: 'Turn your trip into a celebration with our party bus, equipped for fun and festivities on the go.',
      booked: false
    }
  ];

  constructor(private router: Router) {}

  ngOnInit() {
    // Load cart from localStorage and mark booked buses
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    this.buses.forEach(bus => {
      bus.booked = cart.some((cartItem: any) => cartItem.name === bus.name);
    });
  }

  addToCart(bus: any) {
    bus.booked = true; // Mark the bus as booked
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(bus);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.router.navigate(['/cart']); // Navigate to cart page
  }
}