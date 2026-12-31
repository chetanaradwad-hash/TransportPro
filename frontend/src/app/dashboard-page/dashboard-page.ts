
import { Component } from '@angular/core';
import { App } from '../app';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [App],
  template: `<app-root></app-root>`
})
export class DashboardPage {}
