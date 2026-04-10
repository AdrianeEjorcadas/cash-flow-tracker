import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard-view/dashboard-view').then(m => m.DashboardView),
        title: 'Dashboard ~ Cashflow Tracker'
    },
    {
        path: 'categories',
        title: 'Categories ~ Cashflow Tracker',
        loadComponent: () => import('./features/categories/category/category').then(m => m.Category)
    },
    {
        path: 'transactions',
        title: 'Transactions ~ Cashflow Tracker',
        loadComponent: () => import('./features/transaction/transaction-view/transaction-view').then(m => m.TransactionView)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
