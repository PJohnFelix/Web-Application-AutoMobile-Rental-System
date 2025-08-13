import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Optional: Define the expected structure of a User object
export interface User {
  username: string;
  email: string;
  phone?: string;
  gender?: string;
  terms?: boolean;
  // Add more fields if needed
}

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private email: string = '';
  private apiUrl = 'http://localhost:5000/api/users';

  constructor(private http: HttpClient) {}

  // Store email in memory
  setEmail(email: string): void {
    this.email = email;
  }

  getEmail(): string {
    return this.email;
  }
  deleteUser(email: string): Observable<any> {
    return this.http.delete(`http://localhost:5000/api/users/${email}`);
  }
  

  // Fetch all users from MongoDB
  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl);
  }
}
