import { Component, input } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

export type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <span
      
      [class]="severityClass()"
    >
      <span
        
        [class]="severityDotClass()"
      ></span>
      {{ label() | transloco }}
    </span>
  `,
})
export class StatusBadgeComponent {
  readonly status = input.required<string>();
  readonly variant = input<StatusVariant>('neutral');

  readonly severityClass = (): string => {
    return `badge badge-${this.variant()}`;
  };

  readonly severityDotClass = (): string => {
    return `badge-dot badge-dot-${this.variant()}`;
  };

  readonly label = (): string => {
    const key = `status.orders.${this.status()}`;
    return key;
  };
}
