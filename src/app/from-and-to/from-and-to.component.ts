import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { UserService } from '../user.service'; // Adjust path if needed

@Component({
  selector: 'app-from-and-to',
  standalone: false,
  templateUrl: './from-and-to.component.html',
  styleUrls: ['./from-and-to.component.css']
})
export class FromAndToComponent {
  // Email logic
  userEmail: string = '';
  showLogout: boolean = false;

  // Location options
  locations: string[] = [
    'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli', 'Salem',
    'Erode', 'Tirunelveli', 'Vellore', 'Thoothukudi', 'Dindigul'
  ];

  // Trip details
  tripDetails = {
    from: '',
    to: '',
    tripType: 'single',
    date: '',
    startDate: '',
    endDate: '',
    days: 1
  };

  constructor(private router: Router, private userService: UserService) {
    // Try to get email from UserService
    this.userEmail = this.userService.getEmail();

    // If no email in UserService, check localStorage or sessionStorage
    if (!this.userEmail) {
      const storedUser = localStorage.getItem('login') || sessionStorage.getItem('login');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        this.userEmail = user.email || 'Guest';
        this.userService.setEmail(this.userEmail); // Update UserService
      } else {
        this.userEmail = 'Guest';
      }
    }

    // Redirect to login if no valid email
    if (!this.userEmail || this.userEmail === 'Guest') {
      console.warn('No user email found. Redirecting to login.');
      this.router.navigate(['/login']);
    }
  }

  // Called when trip type changes (handled in template)
  toggleDateFields(): void {}

  // Toggles the visibility of the logout button
  toggleLogout(): void {
    this.showLogout = !this.showLogout;
  }

  // Logout and redirect to login
  logout(event: MouseEvent): void {
    event.stopPropagation(); // Prevent email click from re-toggling
    localStorage.clear();
    sessionStorage.clear();
    this.userService.setEmail(''); // Clear email in UserService
    this.router.navigate(['/login']);
  }

  // Validates the form and navigates to vehicle-selection
  validateForm(): void {
    if (this.tripDetails.from === this.tripDetails.to) {
      alert("The 'From' and 'To' locations cannot be the same.");
      return;
    }

    if (this.tripDetails.tripType === 'single' && !this.tripDetails.date) {
      alert('Please select a valid date.');
      return;
    }

    if (this.tripDetails.tripType === 'range') {
      if (!this.tripDetails.startDate || !this.tripDetails.endDate) {
        alert('Please select both Start Date and End Date.');
        return;
      }

      const startDate = new Date(this.tripDetails.startDate);
      const endDate = new Date(this.tripDetails.endDate);

      if (startDate >= endDate) {
        alert('End Date must be later than the Start Date.');
        return;
      }

      const timeDiff = endDate.getTime() - startDate.getTime();
      this.tripDetails.days = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
    }

    localStorage.setItem('tripDetails', JSON.stringify(this.tripDetails));
    console.log('FromAndToComponent: tripDetails saved:', this.tripDetails);

    this.router.navigate(['/vehicle-selection'], {
      state: { tripDetails: this.tripDetails }
    });
  }
}