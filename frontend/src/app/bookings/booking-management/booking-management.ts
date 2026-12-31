
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Customer {
  id: number;
  customerName: string;
}

interface Vehicle {
  id: number;
  registrationNumber: string;
  vehicleType: string;
}

interface Booking {
  id?: number;
  customerId: number | null;
  vehicleId: number | null;
  pickupLocation: string;
  dropLocation: string;
  bookingDate: string;
  bookingStatus: string;
}

@Component({
  selector: 'app-booking-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-management.html'
})
export class BookingManagement implements OnInit {

  private bookingUrl = 'http://localhost:8080/api/bookings';
  private customerUrl = 'http://localhost:8080/api/customers';
  private vehicleUrl = 'http://localhost:8080/api/vehicles';

  bookings: Booking[] = [];
  customers: Customer[] = [];
  vehicles: Vehicle[] = [];
  editingId?: number;

  booking: Booking = this.emptyBooking();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadBookings();
    this.loadCustomers();
    this.loadVehicles();
  }

  emptyBooking(): Booking {
    return {
      customerId: null,
      vehicleId: null,
      pickupLocation: '',
      dropLocation: '',
      bookingDate: '',
      bookingStatus: 'PENDING'
    };
  }

  loadBookings(): void {
    this.http.get<Booking[]>(this.bookingUrl).subscribe({
      next: data => this.bookings = data,
      error: error => console.error('Booking loading failed', error)
    });
  }

  loadCustomers(): void {
    this.http.get<Customer[]>(this.customerUrl).subscribe({
      next: data => this.customers = data,
      error: error => console.error('Customer loading failed', error)
    });
  }

  loadVehicles(): void {
    this.http.get<Vehicle[]>(this.vehicleUrl).subscribe({
      next: data => this.vehicles = data,
      error: error => console.error('Vehicle loading failed', error)
    });
  }

  saveBooking(): void {
    const request = this.editingId
      ? this.http.put(`${this.bookingUrl}/${this.editingId}`, this.booking)
      : this.http.post(this.bookingUrl, this.booking);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadBookings();
      },
      error: error => console.error('Booking save failed', error)
    });
  }

  editBooking(item: Booking): void {
    this.booking = { ...item };
    this.editingId = item.id;
  }

  deleteBooking(id?: number): void {
    if (id === undefined) return;

    this.http.delete(`${this.bookingUrl}/${id}`).subscribe({
      next: () => this.loadBookings(),
      error: error => console.error('Booking delete failed', error)
    });
  }

  resetForm(): void {
    this.booking = this.emptyBooking();
    this.editingId = undefined;
  }
}
