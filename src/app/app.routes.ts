import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '',
        pathMatch: 'full',
        redirectTo: 'categories'
    },
    {
        
    },
    {
        path: 'categories',
        title: 'Cashflow Categories',
        loadComponent: () => import('./features/categories/category/category').then(m => m.Category)
    },
    {
        path: '**',
        redirectTo: ''
    }
];
