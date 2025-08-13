import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-select-van',
  standalone: false,
  templateUrl: './select-van.component.html',
  styleUrls: ['./select-van.component.css'],
})
export class SelectVanComponent {
  constructor(private router: Router) {}

  vans = [
    {
      name: 'Mercedes-Benz Sprinter',
      image: '/pexels-felix-haumann-1938529-3796556.jpg',
      features: ['Diesel Engine', 'Automatic', 'Leather Seats', 'Wi-Fi'],
      price: '₹60,000',
      description:
        'Travel in ultimate luxury with the Mercedes-Benz Sprinter, offering unmatched comfort and space for group journeys.',
    },
    {
      name: 'Toyota HiAce Luxury',
      image: '/pexels-wendywei-2652945.jpg',
      features: ['Diesel Engine', 'Automatic', 'Panoramic Windows', 'Climate Control'],
      price: '₹55,000',
      description:
        'The Toyota HiAce combines reliability and luxury, perfect for family trips or corporate travel.',
    },
    {
      name: 'Ford Transit Deluxe',
      image: '/ford.jpg',
      features: ['Diesel Engine', 'Automatic', 'Spacious Cabin', 'Entertainment System'],
      price: '₹58,000',
      description:
        'Experience a smooth and spacious ride with the Ford Transit, ideal for long-distance group travel.',
    },
    {
      name: 'Volkswagen Caravelle',
      image: '/pexels-1166197-2594966.jpg',
      features: ['Diesel Engine', 'Automatic', 'Premium Interiors', 'Advanced Safety'],
      price: '₹62,000',
      description:
        'The Volkswagen Caravelle offers a blend of elegance and practicality for a refined travel experience.',
    },
    {
      name: 'Hyundai Staria Premium',
      image: '/front-left-side-417.jpg',
      features: ['Diesel Engine', 'Automatic', 'Futuristic Design', 'Smart Tech'],
      price: '₹65,000',
      description:
        'Step into the future with the Hyundai Staria, featuring cutting-edge design and superior comfort.',
    },
  ];

  addToCart(name: string, price: string, image: string): void {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push({ name, price, image });
    localStorage.setItem('cart', JSON.stringify(cart));
    this.router.navigate(['/cart']); // Navigate to CartComponent
  }
}