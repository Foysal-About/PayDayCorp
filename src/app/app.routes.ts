import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'employees', loadComponent: () => import('./pages/employees/employees.component').then(m => m.EmployeesComponent) },
  { path: 'salary', loadComponent: () => import('./pages/salary/salary.component').then(m => m.SalaryComponent) },
  { path: 'requests', loadComponent: () => import('./pages/requests/requests.component').then(m => m.RequestsComponent) },
  { path: 'failed-transactions/repayment', loadComponent: () => import('./pages/failed-transactions/failed-repayment.component').then(m => m.FailedRepaymentComponent) },
  { path: 'failed-transactions/disbursement', loadComponent: () => import('./pages/failed-transactions/failed-disbursement.component').then(m => m.FailedDisbursementComponent) },
  { path: 'reports', loadComponent: () => import('./pages/reports/reports.component').then(m => m.ReportsComponent) },
];
