import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Vehicle {
  name: string;
  image: string;
  icon: string;
}

@Component({
  selector: 'app-vehicle-selection',
  standalone: false,
  templateUrl: './vehicle-selection.component.html',
  styleUrls: ['./vehicle-selection.component.css']
})
export class VehicleSelectionComponent {
  constructor(private router: Router) {}

  vehicles: Vehicle[] = [
    { name: 'Van', image: '/benz_van.jpg', icon: '🚐' },
    { name: 'Car', image: '/pexels-bradley-de-melo-742237632-31853161.jpg', icon: '🚘' },
    { name: 'Bus', image: '/bus2.jpg', icon: '🚌' }
  ];

  selectedVehicle: Vehicle | null = null;

  selectVehicle(vehicle: Vehicle) {
    this.selectedVehicle = vehicle;
    localStorage.setItem('selectedVehicle', vehicle.name); // Store selection in localStorage
  }

  navigateToNext() {
    if (this.selectedVehicle) {
      const routes: { [key: string]: string } = {
        'Van': '/select-van', // Navigate to select-van component for Van
        'Car': '/select-car', // Navigate to select-car component for Car
        'Bus': '/select-bus'  // Navigate to select-bus component for Bus
      };
      const route = routes[this.selectedVehicle.name];
      if (route) {
        this.router.navigate([route]);
      } else {
        console.error(`No route defined for vehicle: ${this.selectedVehicle.name}`);
      }
    } else {
      console.error('No vehicle selected');
    }
  }
}