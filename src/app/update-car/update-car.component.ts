import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-update-car',
  standalone:false,
  templateUrl: './update-car.component.html',
  styleUrls: ['./update-car.component.css']
})
export class UpdateCarComponent implements OnInit {
  cars: any[] = [];
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadCars();
  }

  loadCars() {
    this.http.get<any[]>(`${this.apiUrl}/cars`).subscribe({
      next: (cars) => {
        // Default booked to true if missing
        this.cars = cars.map(car => ({
          ...car,
          booked: car.booked !== undefined ? car.booked : true
        }));
        console.log('Cars loaded:', this.cars);
      },
      error: (err) => {
        console.error('Error fetching cars:', err);
        alert('Failed to load car data. Please try again.');
      }
    });
  }

  toggleBookedStatus(car: any) {
    const newStatus = !car.booked;
    const encodedName = encodeURIComponent(car.name); // Encode name to handle spaces/special characters
    console.log(`Toggling status for car: ${car.name}, new status: ${newStatus}`);
    
    this.http.patch(`${this.apiUrl}/cars/${encodedName}/booked`, { booked: newStatus }).subscribe({
      next: (response) => {
        console.log('Status update response:', response);
        car.booked = newStatus; // Update local state
        this.loadCars(); // Refresh car list
      },
      error: (err) => {
        console.error('Error updating booked status:', err);
        const errorMessage = err.error?.message || 'Unknown error';
        alert(`Failed to update status for ${car.name}. Error: ${errorMessage}`);
      }
    });
  }
}