import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';

import {
  PageLayoutComponent,
  PrimaryButtonComponent,
} from '@shared/ui';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    PageLayoutComponent,
    PrimaryButtonComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  readonly steps = [
    { label: 'Bienvenida', path: '/welcome', description: 'Guía inicial para familias' },
    { label: 'Código OTP', path: '/otp', description: 'Doble factor para mayor seguridad' },
    { label: 'Asistencia', path: '/monitoring', description: 'Panel de clases en tiempo real' },
    { label: 'Biometría', path: '/biometric', description: 'Validación adicional para tutores' },
  ];
}
