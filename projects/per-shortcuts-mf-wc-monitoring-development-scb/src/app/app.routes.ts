import { Routes } from '@angular/router';

import { AttendanceSummaryComponent } from './features/summary/attendance-summary.component';
import { SelectAttendanceComponent } from './features/attendance/select-attendance.component';

export const appRoutes: Routes = [
  { path: 'attendance', component: SelectAttendanceComponent },
  { path: 'summary', component: AttendanceSummaryComponent },
  { path: '', pathMatch: 'full', redirectTo: 'attendance' },
];
