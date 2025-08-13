import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-registration',
  standalone: false,
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.css']
})
export class RegistrationComponent {
  constructor(private http: HttpClient) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      const formData = {
        username: form.value.username,
        password: form.value.password,
        confirmPassword: form.value.confirmPassword,
        phone: form.value.phone,
        email: form.value.email,
        gender: form.value.gender,
        terms: form.value.terms
      };

      this.http.post('http://localhost:5000/api/register', formData).subscribe({
        next: (response: any) => {
          alert(response.message); // Show success message
          form.resetForm(); // Reset form after successful submission
        },
        error: (error) => {
          alert(error.error.message || 'An error occurred during registration');
        }
      });
    } else {
      alert('Please fill out all required fields');
    }
  }
}