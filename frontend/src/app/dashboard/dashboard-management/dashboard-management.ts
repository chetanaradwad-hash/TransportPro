import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

interface DashboardData {
  totalVehicles: number;
  totalDrivers: number;
  totalCustomers: number;
  totalBookings: number;
  totalTrips: number;
  totalPayments: number;
  totalExpenses: number;
}

@Component({
  selector: 'app-dashboard-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-management.html',
  styleUrl: './dashboard-management.css'
})
export class DashboardManagement implements OnInit {

  private apiUrl = 'http://localhost:8080/api/dashboard';

  dashboard: DashboardData = {
    totalVehicles: 0,
    totalDrivers: 0,
    totalCustomers: 0,
    totalBookings: 0,
    totalTrips: 0,
    totalPayments: 0,
    totalExpenses: 0
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.http.get<DashboardData>(this.apiUrl).subscribe({
      next: data => this.dashboard = data,
      error: error => console.error('Dashboard loading failed', error)
    });
  }
}