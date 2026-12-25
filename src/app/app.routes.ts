import type { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/auth.guards';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'forgot-password',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/forgot-password/forgot-password.page').then((m) => m.ForgotPasswordPage),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./pages/register/register.page').then((m) => m.RegisterPage),
  },
  {
    path: 'navigation-tabs',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/navigation-tabs/navigation-tabs.page').then((m) => m.NavigationTabsPage),
    children: [
      {
        path: 'home',
        loadComponent: () => import('./pages/home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'food',
        loadComponent: () => import('./pages/food/food.page').then((m) => m.FoodPage),
      },
      {
        path: 'journal',
        loadComponent: () => import('./pages/journal/journal.page').then((m) => m.JournalPage),
      },
      { path: '', redirectTo: 'home', pathMatch: 'full' },
    ],
  },
  { path: '', redirectTo: 'navigation-tabs/home', pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
