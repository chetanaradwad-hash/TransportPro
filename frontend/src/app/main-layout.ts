
import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">

      <aside class="sidebar">
        <h2>🚛 TransportPro</h2>
        <p>Management Panel</p>

        <nav>
          <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
          <a routerLink="/vehicles" routerLinkActive="active">Vehicles</a>
          <a routerLink="/drivers" routerLinkActive="active">Drivers</a>
          <a routerLink="/customers" routerLinkActive="active">Customers</a>
          <a routerLink="/bookings" routerLinkActive="active">Bookings</a>
          <a routerLink="/payments" routerLinkActive="active">Payments</a>
          <a routerLink="/trips" routerLinkActive="active">Trips</a>
          <a routerLink="/expenses" routerLinkActive="active">Expenses</a>
        </nav>

        <button type="button" class="logout-btn" (click)="logout()">
          🚪 Logout
        </button>
      </aside>

      <main class="main-content">

        <header>
          <h1>Transport Management System</h1>
          <p>Welcome to TransportPro Admin Panel</p>
        </header>

        <section>
          <router-outlet></router-outlet>
        </section>

      </main>
    </div>
  `
})
export class MainLayout {

  private http = inject(HttpClient);
  private router = inject(Router);

  logout(): void {
    this.http.post(
      'http://localhost:8080/api/auth/logout',
      {},
      { withCredentials: true }
    ).subscribe({
      next: () => this.finishLogout(),
      error: () => this.finishLogout()
    });
  }

  private finishLogout(): void {
    sessionStorage.removeItem('isLoggedIn');
    this.router.navigate(['/login']);
  }
}
