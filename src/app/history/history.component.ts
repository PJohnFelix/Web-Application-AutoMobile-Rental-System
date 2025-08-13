import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { UserService } from '../user.service';

interface Booking {
  _id: string;
  email: string;
  cart: { name: string; price: string; image: string; withDriver: boolean }[];
  tripDetails: {
    from: string;
    to: string;
    tripType: string;
    date: string;
    startDate: string;
    endDate: string;
    days: number;
  };
  totalPrice: number;
  days: number;
  payment_status: string;
  createdAt: string;
}

@Component({
  selector: 'app-history',
  standalone: false,
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})
export class HistoryComponent implements OnInit {
  userEmail: string = '';
  bookings: Booking[] = [];
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private userService: UserService, private http: HttpClient) {}

  ngOnInit(): void {
    // Get email from UserService
    this.userEmail = this.userService.getEmail()?.toLowerCase() || '';

    // Fallback to storage if service is empty
    if (!this.userEmail) {
      const storedUser = localStorage.getItem('login') || sessionStorage.getItem('login');
      if (storedUser) {
        try {
          const user = JSON.parse(storedUser);
          this.userEmail = user.email?.toLowerCase() || 'Guest';
        } catch (e) {
          console.error('Error parsing stored user:', e);
          this.userEmail = 'Guest';
        }
      } else {
        this.userEmail = 'Guest';
      }
    }

    // Fetch bookings if email is valid
    if (this.userEmail && this.userEmail !== 'Guest') {
      this.fetchBookings();
    } else {
      this.errorMessage = 'Please log in to view your booking history.';
    }
  }

  private fetchBookings(): void {
    this.isLoading = true;
    this.errorMessage = '';

    const url = `http://localhost:5000/api/bookings/${encodeURIComponent(this.userEmail)}`;
    this.http.get<Booking[]>(url).subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching bookings:', error);
        this.errorMessage = 'Failed to load bookings. Please try again later.';
        this.bookings = [];
        this.isLoading = false;
      }
    });
  }
}