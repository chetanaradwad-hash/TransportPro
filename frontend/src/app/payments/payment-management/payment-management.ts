import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Booking {
  id: number;
}

interface Payment {
  id?: number;
  bookingId: number | null;
  amount: number | null;
  paymentDate: string;
  paymentMethod: string;
  paymentStatus: string;
}

@Component({
  selector: 'app-payment-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-management.html'
})
export class PaymentManagement implements OnInit {

  private paymentUrl = 'http://localhost:8080/api/payments';
  private bookingUrl = 'http://localhost:8080/api/bookings';

  payments: Payment[] = [];
  bookings: Booking[] = [];
  editingId?: number;

  payment: Payment = this.emptyPayment();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadPayments();
    this.loadBookings();
  }

  emptyPayment(): Payment {
    return {
      bookingId: null,
      amount: null,
      paymentDate: '',
      paymentMethod: 'CASH',
      paymentStatus: 'PENDING'
    };
  }

  loadPayments(): void {
    this.http.get<Payment[]>(this.paymentUrl).subscribe({
      next: data => this.payments = data,
      error: error => console.error(error)
    });
  }

  loadBookings(): void {
    this.http.get<Booking[]>(this.bookingUrl).subscribe({
      next: data => this.bookings = data,
      error: error => console.error(error)
    });
  }

  savePayment(): void {
    const request = this.editingId
      ? this.http.put(`${this.paymentUrl}/${this.editingId}`, this.payment)
      : this.http.post(this.paymentUrl, this.payment);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadPayments();
      },
      error: error => console.error('Payment save failed', error)
    });
  }

  editPayment(item: Payment): void {
    this.payment = { ...item };
    this.editingId = item.id;
  }

  deletePayment(id?: number): void {
    if (id === undefined) return;

    this.http.delete(`${this.paymentUrl}/${id}`).subscribe({
      next: () => this.loadPayments(),
      error: error => console.error(error)
    });
  }

  resetForm(): void {
    this.payment = this.emptyPayment();
    this.editingId = undefined;
  }
}