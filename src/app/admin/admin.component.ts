import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin',
  standalone: false,
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  bookings: any[] = [];
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    this.fetchTodayBookings();
  }

  fetchTodayBookings() {
    this.isLoading = true;
    this.http.get('http://localhost:5000/api/bookings').subscribe({
      next: (response: any) => {
        this.bookings = response;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching today\'s bookings:', error);
        this.errorMessage = 'Failed to load bookings. Please try again.';
        this.isLoading = false;
      }
    });
  }

  // Method to format tripDetails if specific fields are unavailable
  formatTripDetails(tripDetails: any): string {
    if (!tripDetails) {
      return 'No details available';
    }
    try {
      // If tripDetails is an object, convert to a readable string
      return JSON.stringify(tripDetails, null, 2)
        .replace(/[{}\[\]]/g, '') // Remove brackets and braces
        .replace(/"/g, '') // Remove quotes
        .trim();
    } catch (error) {
      return 'Invalid details';
    }
  }
}