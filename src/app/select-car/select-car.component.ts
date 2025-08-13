import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface Car {
  name: string;
  price: string;
  image: string;
  description: string;
  features: string[];
  booked: boolean;
}

@Component({
  selector: 'app-select-car',
  standalone: false,
  templateUrl: './select-car.component.html',
  styleUrls: ['./select-car.component.css']
})
export class SelectCarComponent implements OnInit {
  cars: Car[] = [];
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.loadCars();
  }

  loadCars() {
    // Fetch cars from the backend
    this.http.get<Car[]>(`${this.apiUrl}/cars`).subscribe({
      next: (cars) => {
        this.cars = cars;
        console.log('SelectCarComponent: Cars loaded from STJindia.cars:', this.cars);
      },
      error: (err) => {
        console.error('SelectCarComponent: Error fetching cars:', err);
      }
    });
  }

  isCarInCart(carName: string): boolean {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    return cart.some((item: any) => item.name === carName);
  }

  addToCart(car: Car) {
    // Check if car is already booked or in cart
    if (car.booked === false) {
      alert('This car is already booked.');
      return;
    }
    if (this.isCarInCart(car.name)) {
      alert('This car is already in your cart.');
      return;
    }

    // Mark the car as booked in the backend
    this.http.post(`${this.apiUrl}/booked-vehicles`, { name: car.name }).subscribe({
      next: () => {
        // Update local state
        car.booked = false;
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const cartItem = {
          name: car.name,
          price: car.price,
          image: car.image,
          withDriver: false
        };
        cart.push(cartItem);
        localStorage.setItem('cart', JSON.stringify(cart));
        console.log('SelectCarComponent: Added to cart and marked as booked:', cartItem);
        this.loadCars(); // Refresh car list to reflect updated booked status
        this.router.navigate(['/cart']);
      },
      error: (err) => {
        console.error('SelectCarComponent: Error booking car:', err);
        if (err.status === 400 && err.error.message === 'Car is already booked') {
          alert('This car is already booked.');
        } else if (err.status === 404) {
          alert('Car not found.');
        } else {
          alert('Failed to book the car. Please try again.');
        }
      }
    });
  }
}