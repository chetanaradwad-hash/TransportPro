import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Customer {
  id?: number;
  customerName: string;
  mobileNumber: string;
  email: string;
  address: string;
}

@Component({
  selector: 'app-customer-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customer-management.html'
})
export class CustomerManagement implements OnInit {

  private apiUrl = 'http://localhost:8080/api/customers';

  customers: Customer[] = [];

  customer: Customer = {
    customerName: '',
    mobileNumber: '',
    email: '',
    address: ''
  };

  editingId?: number;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.http.get<Customer[]>(this.apiUrl).subscribe({
      next: data => this.customers = data,
      error: error => console.error('Customer loading failed', error)
    });
  }

  saveCustomer(): void {
    if (this.editingId) {
      this.http.put(`${this.apiUrl}/${this.editingId}`, this.customer)
        .subscribe(() => {
          this.resetForm();
          this.loadCustomers();
        });
    } else {
      this.http.post(this.apiUrl, this.customer)
        .subscribe(() => {
          this.resetForm();
          this.loadCustomers();
        });
    }
  }

  editCustomer(item: Customer): void {
    this.customer = { ...item };
    this.editingId = item.id;
  }

  deleteCustomer(id?: number): void {
    if (id === undefined) return;

    this.http.delete(`${this.apiUrl}/${id}`).subscribe(() => {
      this.loadCustomers();
    });
  }

  resetForm(): void {
    this.customer = {
      customerName: '',
      mobileNumber: '',
      email: '',
      address: ''
    };
    this.editingId = undefined;
  }
}