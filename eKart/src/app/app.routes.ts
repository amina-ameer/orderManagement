import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
    },
    {
    path: 'customers',
    loadComponent: () =>
      import('./features/customers/customer-table/customer-table').then((m) => m.CustomerTable),
  },
    { path: '**', redirectTo: 'dashboard' }
];
