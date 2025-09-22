import { Routes } from '@angular/router';

import { WelcomeComponent } from './features/welcome/welcome.component';

export const remoteRoutes: Routes = [
  {
    path: '',
    component: WelcomeComponent,
  },
];
