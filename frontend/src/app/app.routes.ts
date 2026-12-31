
import { Routes } from '@angular/router';

import { Login } from './login/login';
import { MainLayout } from './main-layout';
import { authGuard } from './auth.guard';

import { DashboardManagement } from './dashboard/dashboard-management/dashboard-management';
import { App } from './app';
import { VehicleAdd } from './vehicles/vehicle-add';

import { DriverManagement } from './drivers/driver-management/driver-management';
import { CustomerManagement } from './customers/customer-management/customer-management';
import { BookingManagement } from './bookings/booking-management/booking-management';
import { PaymentManagement } from './payments/payment-management/payment-management';
import { TripManagement } from './trips/trip-management/trip-management';
import { ExpenseManagement } from './expenses/expense-management/expense-management';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: 'dashboard', component: DashboardManagement },
      { path: 'vehicles/add', component: VehicleAdd },
      { path: 'vehicles', component: App },
      { path: 'drivers', component: DriverManagement },
      { path: 'customers', component: CustomerManagement },
      { path: 'bookings', component: BookingManagement },
      { path: 'payments', component: PaymentManagement },
      { path: 'trips', component: TripManagement },
      { path: 'expenses', component: ExpenseManagement },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
