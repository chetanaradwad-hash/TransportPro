
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Booking {
  id: number;
}

interface Driver {
  id: number;
  driverName: string;
}

interface Vehicle {
  id: number;
  registrationNumber: string;
  vehicleType: string;
}

interface Trip {
  id?: number;
  bookingId: number | null;
  driverId: number | null;
  vehicleId: number | null;
  startLocation: string;
  destination: string;
  startDate: string;
  endDate: string;
  tripStatus: string;
}

@Component({
  selector: 'app-trip-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './trip-management.html'
})
export class TripManagement implements OnInit {

  private tripUrl = 'http://localhost:8080/api/trips';
  private bookingUrl = 'http://localhost:8080/api/bookings';
  private driverUrl = 'http://localhost:8080/api/drivers';
  private vehicleUrl = 'http://localhost:8080/api/vehicles';

  trips: Trip[] = [];
  bookings: Booking[] = [];
  drivers: Driver[] = [];
  vehicles: Vehicle[] = [];

  editingId?: number;
  trip: Trip = this.emptyTrip();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadTrips();
    this.loadBookings();
    this.loadDrivers();
    this.loadVehicles();
  }

  emptyTrip(): Trip {
    return {
      bookingId: null,
      driverId: null,
      vehicleId: null,
      startLocation: '',
      destination: '',
      startDate: '',
      endDate: '',
      tripStatus: 'PLANNED'
    };
  }

  loadTrips(): void {
    this.http.get<Trip[]>(this.tripUrl).subscribe({
      next: data => this.trips = data,
      error: error => console.error(error)
    });
  }

  loadBookings(): void {
    this.http.get<Booking[]>(this.bookingUrl).subscribe({
      next: data => this.bookings = data,
      error: error => console.error(error)
    });
  }

  loadDrivers(): void {
    this.http.get<Driver[]>(this.driverUrl).subscribe({
      next: data => this.drivers = data,
      error: error => console.error(error)
    });
  }

  loadVehicles(): void {
    this.http.get<Vehicle[]>(this.vehicleUrl).subscribe({
      next: data => this.vehicles = data,
      error: error => console.error(error)
    });
  }

  saveTrip(): void {
    const request = this.editingId
      ? this.http.put(`${this.tripUrl}/${this.editingId}`, this.trip)
      : this.http.post(this.tripUrl, this.trip);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadTrips();
      },
      error: error => console.error('Trip save failed', error)
    });
  }

  editTrip(item: Trip): void {
    this.trip = { ...item };
    this.editingId = item.id;
  }

  deleteTrip(id?: number): void {
    if (id === undefined) return;

    this.http.delete(`${this.tripUrl}/${id}`).subscribe({
      next: () => this.loadTrips(),
      error: error => console.error(error)
    });
  }

  resetForm(): void {
    this.trip = this.emptyTrip();
    this.editingId = undefined;
  }
}

