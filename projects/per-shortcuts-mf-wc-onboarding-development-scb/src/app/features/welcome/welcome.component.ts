import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  InfoCardComponent,
  PageLayoutComponent,
  PrimaryButtonComponent,
} from '@shared/ui';

@Component({
  selector: 'onboarding-welcome',
  standalone: true,
  imports: [
    CommonModule,
    PageLayoutComponent,
    PrimaryButtonComponent,
    InfoCardComponent,
  ],
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss'],
})
export class WelcomeComponent {
  private readonly router = inject(Router);

  readonly highlights = [
    {
      title: 'Presencia en vivo',
      value: '98% asistencia',
      caption: 'Actualizado cada 30 segundos',
      tone: 'success' as const,
    },
    {
      title: 'Alertas activas',
      value: '3 avisos',
      caption: 'Llegadas tardías esta semana',
      tone: 'warning' as const,
    },
    {
      title: 'Tutor conectado',
      value: 'Laura Méndez',
      caption: 'Permiso biométrico vigente',
      tone: 'default' as const,
    },
  ];

  startGuidedFlow(): void {
    this.router.navigate(['/otp']);
  }
}
