import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageLayoutComponent, PrimaryButtonComponent } from '@shared/ui';

interface AttendanceEvent {
  date: string;
  status: 'Presente' | 'Tardanza' | 'Ausente';
  checkIn: string;
}

interface CourseSummary {
  name: string;
  lecturer: string;
  attendanceRate: number;
  schedule: string;
}

@Component({
  selector: 'monitoring-attendance-summary',
  standalone: true,
  imports: [CommonModule, PageLayoutComponent, PrimaryButtonComponent],
  templateUrl: './attendance-summary.component.html',
  styleUrls: ['./attendance-summary.component.scss'],
})
export class AttendanceSummaryComponent {
  private readonly router = inject(Router);

  private readonly course = signal<CourseSummary | null>(this.loadCourseFromState());

  readonly timeline = signal<AttendanceEvent[]>([
    { date: 'Lun 21 Oct', status: 'Presente', checkIn: '07:52' },
    { date: 'Mie 23 Oct', status: 'Tardanza', checkIn: '08:07' },
    { date: 'Vie 25 Oct', status: 'Presente', checkIn: '07:49' },
    { date: 'Lun 28 Oct', status: 'Presente', checkIn: '07:55' },
  ]);

  readonly statusColor = computed(() => {
    const course = this.course();
    if (!course) {
      return '#a5b4fc';
    }
    if (course.attendanceRate >= 95) {
      return '#34d399';
    }
    if (course.attendanceRate >= 85) {
      return '#fbbf24';
    }
    return '#f87171';
  });

  private loadCourseFromState(): CourseSummary | null {
    const navigation = this.router.getCurrentNavigation();
    const stateCourse = (navigation?.extras.state as { course?: CourseSummary })?.course;
    if (stateCourse) {
      return stateCourse;
    }
    const historyState = window.history.state?.course as CourseSummary | undefined;
    return historyState ?? null;
  }

  backToSelection(): void {
    this.router.navigate(['/monitoring/attendance']);
  }
}
