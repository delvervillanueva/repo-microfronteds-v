import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'welcome',
    loadChildren: () =>
      import('onboarding/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'otp',
    loadChildren: () => import('otp/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'monitoring',
    loadChildren: () =>
      import('monitoring/Routes').then((m) => m.remoteRoutes),
  },
  {
    path: 'biometric',
    loadChildren: () =>
      import('identity/Routes').then((m) => m.remoteRoutes),
  },
  { path: '', pathMatch: 'full', redirectTo: 'welcome' },
  { path: '**', redirectTo: 'welcome' },
];
