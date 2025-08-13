import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forget-password',
  standalone:false, 
  templateUrl: './forget-password.component.html',
  styleUrls: ['./forget-password.component.css']
})
export class ForgetPasswordComponent {
  showOtpGroup: boolean = false;
  otpMessage: string = '';
  otp: string = '';

  constructor(private router: Router) {}

  handleSubmit(form: any): void {
    if (form.valid) {
      this.showOtpGroup = true;
      this.otpMessage = 'OTP sent to your email.';
    }
  }

  verifyOtp(): void {
    // Redirect to the new password page
    this.router.navigate(['/new-password']); // Replace with your actual route
  }
}