import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then( m => m.HomePage)
  },
  {
    path: 'new',
    loadComponent: () => import('./pages/expense-new/expense-new.page').then( m => m.ExpenseNewPage)
  },
  {
    path: 'detail/:id',
    loadComponent: () => import('./pages/expense-detail/expense-detail.page').then( m => m.ExpenseDetailPage)
  },
];
