import { Routes } from '@angular/router';

import { AttendanceSummaryComponent } from './features/summary/attendance-summary.component';
import { SelectAttendanceComponent } from './features/attendance/select-attendance.component';

export const remoteRoutes: Routes = [
  {
    path: '',
    redirectTo: 'attendance',
    pathMatch: 'full',
  },
  {
    path: 'attendance',
    component: SelectAttendanceComponent,
  },
  {
    path: 'summary',
    component: AttendanceSummaryComponent,
  },
];
