import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import {
  InfoCardComponent,
  PageLayoutComponent,
  PrimaryButtonComponent,
} from '@shared/ui';

interface CourseOption {
  id: string;
  name: string;
  lecturer: string;
  schedule: string;
  attendanceRate: number;
}

@Component({
  selector: 'monitoring-select-attendance',
  standalone: true,
  imports: [CommonModule, PageLayoutComponent, PrimaryButtonComponent, InfoCardComponent],
  templateUrl: './select-attendance.component.html',
  styleUrls: ['./select-attendance.component.scss'],
})
export class SelectAttendanceComponent {
  private readonly router = inject(Router);

  readonly courses: CourseOption[] = [
    {
      id: 'ing-sistemas',
      name: 'Ingeniería de Sistemas II',
      lecturer: 'M. Sc. Valeria Campos',
      schedule: 'Lun - Mie - Vie / 08:00 - 10:00',
      attendanceRate: 96,
    },
    {
      id: 'estadistica',
      name: 'Estadística Aplicada',
      lecturer: 'PhD. Andrés Núñez',
      schedule: 'Mar - Jue / 10:00 - 12:00',
      attendanceRate: 88,
    },
    {
      id: 'etica',
      name: 'Ética Profesional',
      lecturer: 'Lic. Patricia Ríos',
      schedule: 'Sábado / 09:00 - 12:00',
      attendanceRate: 92,
    },
  ];

  readonly selectedCourse = signal<CourseOption | null>(null);

  selectCourse(course: CourseOption): void {
    this.selectedCourse.set(course);
  }

  continueToSummary(): void {
    const course = this.selectedCourse();
    if (!course) {
      return;
    }

    this.router.navigate(['/monitoring/summary'], {
      state: { course },
    });
  }
}
