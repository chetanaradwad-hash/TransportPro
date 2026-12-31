import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Driver, DriverService } from '../../services/driver.service';

@Component({
  selector: 'app-driver-management',
  imports: [CommonModule, FormsModule],
  templateUrl: './driver-management.html',
  styleUrl: './driver-management.css'
})
export class DriverManagement implements OnInit {
  private driverService = inject(DriverService);

  drivers: Driver[] = [];
  errorMessage = '';

  editingId: number | null = null;
  fullName = '';
  licenseNumber = '';
  phone = '';
  status = 'AVAILABLE';

  ngOnInit(): void {
    this.loadDrivers();
  }

  loadDrivers(): void {
    this.driverService.getAll().subscribe({
      next: (drivers) => {
        this.drivers = drivers;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Drivers load झाले नाहीत.';
      }
    });
  }

  saveDriver(): void {
    if (!this.fullName.trim() || !this.licenseNumber.trim() || !this.phone.trim()) {
      this.errorMessage = 'सगळी माहिती भरा.';
      return;
    }

    const driver: Driver = {
      fullName: this.fullName.trim(),
      licenseNumber: this.licenseNumber.trim(),
      phone: this.phone.trim(),
      status: this.status
    };

    const id = this.editingId;
    const request = id === null
      ? this.driverService.create(driver)
      : this.driverService.update(id, driver);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadDrivers();
      },
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Driver save/update झाला नाही.';
      }
    });
  }

  editDriver(driver: Driver): void {
    if (driver.id == null) {
      return;
    }

    this.editingId = driver.id;
    this.fullName = driver.fullName;
    this.licenseNumber = driver.licenseNumber;
    this.phone = driver.phone;
    this.status = driver.status;
    this.errorMessage = '';
  }

  resetForm(): void {
    this.editingId = null;
    this.fullName = '';
    this.licenseNumber = '';
    this.phone = '';
    this.status = 'AVAILABLE';
    this.errorMessage = '';
  }

  deleteDriver(id?: number): void {
    if (id == null || !confirm('हा driver delete करायचा आहे का?')) {
      return;
    }

    this.driverService.delete(id).subscribe({
      next: () => this.loadDrivers(),
      error: (error) => {
        console.error(error);
        this.errorMessage = 'Driver delete झाला नाही.';
      }
    });
  }
}