import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Trip {
  id: number;
}

interface Expense {
  id?: number;
  tripId: number | null;
  expenseType: string;
  amount: number | null;
  expenseDate: string;
  description: string;
}

@Component({
  selector: 'app-expense-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expense-management.html'
})
export class ExpenseManagement implements OnInit {

  private apiUrl = 'http://localhost:8080/api/expenses';
  private tripUrl = 'http://localhost:8080/api/trips';

  expenses: Expense[] = [];
  trips: Trip[] = [];

  editingId?: number;

  expense: Expense = this.emptyExpense();

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadExpenses();
    this.loadTrips();
  }

  emptyExpense(): Expense {
    return {
      tripId: null,
      expenseType: 'FUEL',
      amount: null,
      expenseDate: '',
      description: ''
    };
  }

  loadExpenses(): void {
    this.http.get<Expense[]>(this.apiUrl).subscribe({
      next: data => this.expenses = data,
      error: error => console.error(error)
    });
  }

  loadTrips(): void {
    this.http.get<Trip[]>(this.tripUrl).subscribe({
      next: data => this.trips = data,
      error: error => console.error(error)
    });
  }

  saveExpense(): void {
    const request = this.editingId
      ? this.http.put(`${this.apiUrl}/${this.editingId}`, this.expense)
      : this.http.post(this.apiUrl, this.expense);

    request.subscribe({
      next: () => {
        this.resetForm();
        this.loadExpenses();
      },
      error: error => console.error('Expense save failed', error)
    });
  }

  editExpense(item: Expense): void {
    this.expense = { ...item };
    this.editingId = item.id;
  }

  deleteExpense(id?: number): void {
    if (id === undefined) return;

    this.http.delete(`${this.apiUrl}/${id}`).subscribe({
      next: () => this.loadExpenses(),
      error: error => console.error(error)
    });
  }

  resetForm(): void {
    this.expense = this.emptyExpense();
    this.editingId = undefined;
  }
}