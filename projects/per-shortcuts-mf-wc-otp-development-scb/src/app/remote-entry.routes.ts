import { Routes } from '@angular/router';

import { OtpValidationComponent } from './features/verification/otp-validation.component';

export const remoteRoutes: Routes = [
  {
    path: '',
    component: OtpValidationComponent,
  },
];
