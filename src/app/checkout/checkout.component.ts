import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../user.service';

interface CartItem {
  name: string;
  price: string;
  image: string;
  withDriver: boolean;
}

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  tripDetails: any = {};
  cart: CartItem[] = [];
  days: number = 1;
  totalPrice: number = 0;
  userEmail: string = '';

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserService,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('CheckoutComponent: ngOnInit started');

    // 1. Load cart from localStorage
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      try {
        this.cart = JSON.parse(storedCart);
        console.log('CheckoutComponent: Cart loaded from localStorage:', this.cart);
      } catch (e) {
        console.error('CheckoutComponent: Error parsing cart from localStorage:', e);
      }
    } else {
      console.log('CheckoutComponent: No cart found in localStorage');
    }

    // 2. Calculate totalPrice from cart items
    if (this.cart.length > 0) {
      this.totalPrice = this.cart.reduce((sum, item) => {
        const priceNum = parseInt(item.price.replace(/[^0-9]/g, '')) || 0;
        console.log('CheckoutComponent: Parsing price for', item.name, ':', item.price, '->', priceNum);
        return sum + priceNum;
      }, 0);
      localStorage.setItem('totalPrice', this.totalPrice.toString());
      console.log('CheckoutComponent: totalPrice calculated from cart:', this.totalPrice);
    } else {
      this.totalPrice = 0;
      localStorage.setItem('totalPrice', '0');
      console.log('CheckoutComponent: Cart is empty, totalPrice set to 0');
    }

    // 3. Load tripDetails from localStorage
    const storedTrip = localStorage.getItem('tripDetails');
    if (storedTrip) {
      try {
        this.tripDetails = JSON.parse(storedTrip);
        this.days = Number(this.tripDetails.days) || 1;
        console.log('CheckoutComponent: tripDetails loaded from localStorage:', this.tripDetails);
      } catch (e) {
        console.error('CheckoutComponent: Error parsing tripDetails from localStorage:', e);
      }
    } else {
      console.log('CheckoutComponent: No tripDetails found in localStorage');
    }

    // 4. Load user email from UserService
    this.userEmail = this.userService.getEmail();
    console.log('CheckoutComponent: Logged-in user email:', this.userEmail);

    console.log('CheckoutComponent: Final state - cart:', this.cart, 'totalPrice:', this.totalPrice, 'days:', this.days);
  }

  getFormattedTotalPrice(): string {
    return `$${this.totalPrice.toLocaleString()}`;
  }

  calculateTotalCost(): string {
    const total = this.totalPrice * this.days;
    return `$${total.toLocaleString()}`;
  }

  confirmBooking(): void {
    if (this.cart.length === 0) {
      alert('Your cart is empty. Please add items before confirming the booking.');
      console.log('CheckoutComponent: confirmBooking: Empty cart');
      return;
    }

    if (!this.userEmail) {
      alert('User email not found. Please log in again.');
      console.log('CheckoutComponent: confirmBooking: No user email');
      this.router.navigate(['/login']);
      return;
    }

    if (!this.tripDetails || Object.keys(this.tripDetails).length === 0) {
      alert('Trip details are missing. Please provide trip details.');
      console.log('CheckoutComponent: confirmBooking: Missing tripDetails');
      return;
    }

    // Prepare booking data
    const bookingData = {
      email: this.userEmail,
      cart: this.cart,
      tripDetails: this.tripDetails,
      totalPrice: Number(this.totalPrice),
      days: Math.floor(Number(this.days)),
      payment_status: 'no'
    };

    console.log('CheckoutComponent: Sending bookingData:', JSON.stringify(bookingData, null, 2));
    console.log('CheckoutComponent: Validating bookingData:', {
      email: !!bookingData.email,
      cart: !!bookingData.cart?.length,
      tripDetails: !!bookingData.tripDetails && Object.keys(bookingData.tripDetails).length > 0,
      totalPrice: bookingData.totalPrice != null,
      days: bookingData.days != null,
      payment_status: bookingData.payment_status
    });

    // Send booking data to backend
    this.http.post('http://localhost:5000/api/bookings', bookingData).subscribe({
      next: (response) => {
        console.log('CheckoutComponent: Booking saved successfully:', response);
        // Clear cart
        this.cart = [];
        localStorage.removeItem('cart');
        localStorage.removeItem('totalPrice');
        console.log('CheckoutComponent: Cart cleared - localStorage cart:', localStorage.getItem('cart'));
        this.cdr.detectChanges();
        alert('Booking confirmed successfully!');
        this.router.navigate(['/payment-selection']);
      },
      error: (error) => {
        console.error('CheckoutComponent: Error saving booking:', error);
        alert(`Failed to save booking: ${error.error?.message || 'Unknown error'}`);
      }
    });
  }
}