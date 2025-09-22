import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'shared-info-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './info-card.component.html',
  styleUrls: ['./info-card.component.scss'],
})
export class InfoCardComponent {
  @Input() title = '';
  @Input() value = '';
  @Input() caption?: string;
  @Input() tone: 'default' | 'success' | 'warning' = 'default';
}
