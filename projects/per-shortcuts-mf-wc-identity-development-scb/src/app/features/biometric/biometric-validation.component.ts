import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

import { PageLayoutComponent, PrimaryButtonComponent } from '@shared/ui';

@Component({
  selector: 'identity-biometric-validation',
  standalone: true,
  imports: [CommonModule, PageLayoutComponent, PrimaryButtonComponent],
  templateUrl: './biometric-validation.component.html',
  styleUrls: ['./biometric-validation.component.scss'],
})
export class BiometricValidationComponent {
  private readonly router = inject(Router);

  readonly enableFaceId = signal(true);
  readonly enableFingerprint = signal(false);

  readonly isReady = computed(
    () => this.enableFaceId() || this.enableFingerprint(),
  );

  toggleFaceId(): void {
    this.enableFaceId.update((value) => !value);
  }

  toggleFingerprint(): void {
    this.enableFingerprint.update((value) => !value);
  }

  completeSetup(): void {
    if (!this.isReady()) {
      return;
    }
    this.router.navigate(['/monitoring/summary']);
  }
}
