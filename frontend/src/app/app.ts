
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { Vehicle, VehicleService } from './services/vehicle.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './app.html'
})
export class App implements OnInit {

  private vehicleService = inject(VehicleService);
  private router = inject(Router);

  vehicles: Vehicle[] = [];
  errorMessage = '';

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.vehicleService.getAll().subscribe({
      next: (vehicles) => {
        this.vehicles = vehicles;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Vehicles load failed.';
      }
    });
  }

  editVehicle(vehicle: Vehicle): void {
    if (vehicle.id !== undefined) {
      this.router.navigate(['/vehicles/edit', vehicle.id]);
    }
  }

  deleteVehicle(id: number | undefined): void {
    if (id === undefined) return;

    if (!confirm('Are you sure you want to delete this vehicle?')) return;

    this.vehicleService.delete(id).subscribe({
      next: () => this.loadVehicles(),
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Vehicle delete failed.';
      }
    });
  }
}
