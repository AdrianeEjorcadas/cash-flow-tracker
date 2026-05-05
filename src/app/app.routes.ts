import { Routes } from '@angular/router';
import { authGuard } from './core/guard/auth-guard';
import { loginGuard } from './core/guard/login-guard';
import { userResolver } from './core/resolver/user.resolver';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },
    {
        path: 'login',
        loadComponent: () => import('../app/features/auth/login/login').then(m => m.Login),
        title: 'Login ~ Cashflow Tracker',
        canActivate: [loginGuard],
    },
    {
        path: 'register',
        loadComponent: () => import('../app/features/auth/register/register').then(m => m.Register),
        title: 'Register ~ Cashflow Tracker',
        canActivate: [loginGuard],
    },
    {
        path: 'confirm-email',
        loadComponent: () => import('../app/features/auth/confirm-email/confirm-email').then(m => m.ConfirmEmail),
        title: 'Confirming Email',
        canActivate: [loginGuard],
    },
    {
        path: 'forgot-password',
        loadComponent: () => import('../app/features/auth/forgot-password/forgot-password').then(m => m.ForgotPassword),
        title: 'Forgot Password ~ Cashflow Tracker',
        canActivate: [loginGuard],
    },
    {
        path: 'reset-password',
        loadComponent: () => import('../app/features/auth/reset-password/reset-password').then(m => m.ResetPassword),
        title: 'Reset Password ~ Cashflow Tracker',
        canActivate: [loginGuard],
    },
    {
        path: 'home',
        loadComponent: () => import('./features/main/main-page/main-page').then(m => m.MainPage),
        title: 'Home ~ Cashflow Tracker',
        canActivate: [authGuard],
        canActivateChild: [authGuard],
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                loadComponent: () => import('./features/dashboard/dashboard-view/dashboard-view').then(m => m.DashboardView),
                title: 'Dashboard ~ Cashflow Tracker',
            },
            {
                path: 'categories',
                title: 'Categories ~ Cashflow Tracker',
                loadComponent: () => import('./features/categories/category/category').then(m => m.Category),
            },
            {
                path: 'transactions',
                title: 'Transactions ~ Cashflow Tracker',
                loadComponent: () => import('./features/transaction/transaction-view/transaction-view').then(m => m.TransactionView),
            },
            {
                path: 'account-settings',
                title: 'Account Settings',
                loadComponent: () => import('./features/auth/account-settings/account-settings').then(m => m.AccountSettings),
                resolve: {userName: userResolver},
                children: [
                    {
                        path: '',
                        redirectTo: 'profile-details',
                        pathMatch: 'full',
                    },
                    {
                        path: 'profile-details',
                        title: 'Profile Details',
                        loadComponent: () => import('./features/auth/edit-profile/edit-profile').then(m => m.EditProfile),
                        resolve: {userName: userResolver}
                    },
                    {
                        path: 'change-password',
                        title: 'Change Password',
                        loadComponent: () => import('./features/auth/change-password/change-password').then(m => m.ChangePassword),
                        resolve: {userName: userResolver}
                    },
                ]
            },
        ]
    },
    {
        path: '**',
        redirectTo: ''
    }
];
