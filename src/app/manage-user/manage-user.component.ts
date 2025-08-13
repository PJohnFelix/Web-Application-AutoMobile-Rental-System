import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-manage-user',
  standalone: false,
  templateUrl: './manage-user.component.html',
  styleUrls: ['./manage-user.component.css']
})
export class ManageUserComponent implements OnInit {
  bookings: any[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.fetchAllBookings();
  }

  fetchAllBookings() {
    this.isLoading = true;
    this.errorMessage = '';
    this.http.get('http://localhost:5000/api/bookings').subscribe({
      next: (response: any) => {
        this.bookings = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching bookings:', error);
        this.errorMessage = 'Failed to load bookings. Please try again.';
        this.isLoading = false;
      }
    });
  }

  togglePaymentStatus(booking: any) {
    const newStatus = booking.payment_status === 'Paid' ? 'Not Paid' : 'Paid';
    this.http.patch(`http://localhost:5000/api/bookings/${booking._id}/payment-status`, { payment_status: newStatus }).subscribe({
      next: () => {
        console.log(`✅ Updated payment status for booking ${booking._id} to ${newStatus}`);
        booking.payment_status = newStatus; // Update UI without refetching
      },
      error: (error) => {
        console.error('❌ Error updating payment status:', error);
        this.errorMessage = error.status === 404 ? 'Booking not found.' : 'Failed to update payment status.';
      }
    });
  }

  formatTripDetails(tripDetails: any): string {
    if (!tripDetails) {
      return 'No details available';
    }
    try {
      return JSON.stringify(tripDetails, null, 2)
        .replace(/[{}\[\]]/g, '')
        .replace(/"/g, '')
        .trim();
    } catch (error) {
      return 'Invalid details';
    }
  }
}