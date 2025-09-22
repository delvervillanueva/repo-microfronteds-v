import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { PageLayoutComponent, PrimaryButtonComponent } from '@shared/ui';

@Component({
  selector: 'otp-validation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PageLayoutComponent, PrimaryButtonComponent],
  templateUrl: './otp-validation.component.html',
  styleUrls: ['./otp-validation.component.scss'],
})
export class OtpValidationComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  readonly otpForm = this.fb.group({
    code: this.fb.control('', [Validators.required, Validators.pattern(/^[0-9]{6}$/)]),
  });

  readonly status = signal<'idle' | 'validating' | 'error'>('idle');
  readonly helperMessage = computed(() => {
    if (this.status() === 'error') {
      return 'El código ingresado no es válido. Intenta nuevamente.';
    }
    return 'Enviamos un código de 6 dígitos al correo y teléfono registrados.';
  });

  resendCode(): void {
    this.status.set('idle');
  }

  validateOtp(): void {
    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      this.status.set('error');
      return;
    }

    this.status.set('validating');

    setTimeout(() => {
      this.status.set('idle');
      this.router.navigate(['/monitoring']);
    }, 600);
  }
}
