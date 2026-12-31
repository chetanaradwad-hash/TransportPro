
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Vehicle, VehicleService } from '../services/vehicle.service';

@Component({
  selector: 'app-vehicle-add',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicle-add.html',
  styleUrl: './vehicle-add.css'
})
export class VehicleAdd {

  private vehicleService = inject(VehicleService);
  private router = inject(Router);

  registrationNumber = '';
  vehicleType = '';
  capacity: number | null = null;
  errorMessage = '';
  loading = false;

  saveVehicle(): void {

    if (
      !this.registrationNumber.trim() ||
      !this.vehicleType.trim() ||
      this.capacity === null ||
      this.capacity <= 0
    ) {
      this.errorMessage = 'Please fill all vehicle details.';
      return;
    }

    const vehicle: Vehicle = {
      registrationNumber: this.registrationNumber.trim().toUpperCase(),
      vehicleType: this.vehicleType.trim(),
      capacity: this.capacity,
      status: 'AVAILABLE'
    };

    this.loading = true;
    this.errorMessage = '';

    this.vehicleService.create(vehicle).subscribe({

      next: () => {
        this.loading = false;
        this.router.navigate(['/vehicles']);
      },

      error: (error) => {
        console.error(error);
        this.loading = false;

        const message = error.error?.message || '';

        if (message.toLowerCase().includes('already registered')) {
          this.errorMessage =
            'This vehicle is already registered. Please enter a different registration number.';
        } else {
          this.errorMessage =
            'Vehicle save failed. Please try again.';
        }
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/vehicles']);
  }
}
