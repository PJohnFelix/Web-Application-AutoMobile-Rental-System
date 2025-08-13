import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payment-selection',
  standalone: false,
  templateUrl: './payment-selection.component.html',
  styleUrls: ['./payment-selection.component.css'],
})
export class PaymentSelectionComponent implements OnInit {
  userEmail: string = 'user@example.com'; // Default/fallback email

  constructor(private router: Router) {}

  ngOnInit() {
    const storedUser =
      localStorage.getItem('login') || sessionStorage.getItem('login');

    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        if (user && user.email) {
          this.userEmail = user.email;
          console.log('✅ Retrieved email:', this.userEmail);
        } else {
          console.warn('⚠️ Email not found in user data');
        }
      } catch (error) {
        console.error('❌ Error parsing stored user data:', error);
      }
    } else {
      console.warn('⚠️ No user data found in localStorage or sessionStorage');
    }
  }

  onOfflineClick() {
    console.log('🟢 Offline payment clicked');
    this.router.navigate(['/from-and-to']);
  }

  onPaymentMethodClick(method: string) {
    console.log(`🟢 Payment method clicked: ${method}`);
    alert(`Redirecting to ${method}...`);

    // Redirect to payment URLs (placeholders)
    switch (method) {
      case 'Paytm':
        window.location.href = 'https://paytm.com/';
        break;
      case 'QPay':
        window.location.href = 'https://www.paytm.com/';
        break;
      default:
        console.warn('Unknown payment method:', method);
        break;
    }
  }
}
