import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { UserService } from '../user.service'; // Adjust path if needed

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  rememberMe: boolean = false;
  isLoading: boolean = false;

  constructor(
    private http: HttpClient,
    private router: Router,
    private userService: UserService
  ) {}

  onSubmit() {
    if (!this.email || !this.password) {
      alert('Please enter both email and password.');
      return;
    }

    // Check for admin credentials
    if (this.email.trim() === 'admin@001' && this.password === 'pass001') {
      // Save email in shared service
      this.userService.setEmail(this.email.trim());

      // Store user data in storage based on rememberMe
      const userData = { email: this.email.trim(), isAdmin: true };
      if (this.rememberMe) {
        localStorage.setItem('login', JSON.stringify(userData));
      } else {
        sessionStorage.setItem('login', JSON.stringify(userData));
      }

      // Redirect to admin page
      this.router.navigate(['/admin']);
      return;
    }

    // Normal login flow for non-admin users
    const loginData = { email: this.email.trim(), password: this.password };
    this.isLoading = true;

    this.http.post('http://localhost:5000/api/login', loginData).subscribe({
      next: (response: any) => {
        console.log('✅ Login successful:', response);

        // Save email in shared service
        this.userService.setEmail(this.email.trim());

        if (this.rememberMe) {
          localStorage.setItem('login', JSON.stringify(response.user));
        } else {
          sessionStorage.setItem('login', JSON.stringify(response.user));
        }

        this.router.navigate(['/from-and-to']);
      },
      error: (error) => {
        console.error('❌ Login error:', error);
        alert(error.error.message || 'Login failed. Please try again.');
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
}