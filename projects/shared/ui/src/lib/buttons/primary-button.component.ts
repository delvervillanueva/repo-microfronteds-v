import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'shared-primary-button',
  standalone: true,
  templateUrl: './primary-button.component.html',
  styleUrls: ['./primary-button.component.scss'],
})
export class PrimaryButtonComponent {
  @Input() label = 'Continuar';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
  @Input() disabled = false;

  @Output() pressed = new EventEmitter<Event>();

  handleClick(event: Event): void {
    event.stopPropagation();
    if (this.disabled) {
      return;
    }
    this.pressed.emit(event);
  }
}
