import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  cart: { name: string; price: string; image: string; withDriver: boolean }[] = [];
  private apiUrl = 'http://localhost:5000/api';

  constructor(
    private router: Router,
    private cdr: ChangeDetectorRef,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        this.cart = JSON.parse(storedCart);
        console.log('CartComponent: Cart loaded from localStorage:', this.cart);
      } catch (e) {
        console.error('CartComponent: Error parsing cart from localStorage:', e);
      }
    } else {
      this.cart = [];
      console.log('CartComponent: No cart found in localStorage');
    }
    this.cdr.detectChanges();
  }

  toggleDriver(index: number): void {
    const item = this.cart[index];
    item.withDriver = !item.withDriver;
    
    let priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
    if (!item.withDriver) {
      priceNum -= 5000;
    } else {
      priceNum += 5000;
    }
    
    item.price = `$${priceNum.toLocaleString()}`;
    
    localStorage.setItem('cart', JSON.stringify(this.cart));
    console.log('CartComponent: Updated cart after toggleDriver:', this.cart);
    this.cdr.detectChanges();
  }

  removeFromCart(index: number): void {
    const car = this.cart[index];
    // Update the vehicle's booked status to true (available) in the backend
    this.http.patch(`${this.apiUrl}/cars/${encodeURIComponent(car.name)}/booked`, { booked: true }).subscribe({
      next: () => {
        console.log('CartComponent: Vehicle marked as available:', car.name);
        this.cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(this.cart));
        console.log('CartComponent: Removed item, updated cart:', this.cart);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('CartComponent: Error marking vehicle as available:', err);
        // Proceed with removal even if backend update fails
        this.cart.splice(index, 1);
        localStorage.setItem('cart', JSON.stringify(this.cart));
        console.log('CartComponent: Removed item despite backend error:', this.cart);
        this.cdr.detectChanges();
        alert('Vehicle removed from cart, but failed to update booked status in database.');
      }
    });
  }

  clearCart(): void {
    if (this.cart.length === 0) {
      alert('The cart is already empty.');
      console.log('CartComponent: clearCart: Cart already empty');
      return;
    }
    if (confirm('Are you sure you want to remove all items from the cart?')) {
      // Update booked status for all vehicles to true
      const updateRequests = this.cart.map(car =>
        this.http.patch(`${this.apiUrl}/cars/${encodeURIComponent(car.name)}/booked`, { booked: true }).toPromise()
      );
      Promise.allSettled(updateRequests).then(results => {
        results.forEach((result, index) => {
          if (result.status === 'rejected') {
            console.error(`CartComponent: Failed to mark vehicle as available: ${this.cart[index].name}`, result.reason);
          }
        });
        this.cart = [];
        localStorage.removeItem('cart');
        console.log('CartComponent: Cart cleared - localStorage cart:', localStorage.getItem('cart'));
        this.cdr.detectChanges();
      });
    }
  }

  proceedToCheckout(): void {
    if (this.cart.length === 0) {
      alert('Your cart is empty. Please add items before proceeding to checkout.');
      return;
    }
    this.router.navigate(['/checkout']);
  }
}