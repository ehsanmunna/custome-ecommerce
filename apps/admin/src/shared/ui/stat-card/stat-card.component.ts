import { Component, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

export type StatCardStatus = 'loading' | 'ready' | 'empty' | 'error';

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div
      
      [class.loading]="status() === 'loading'"
    >
      <div >
        <div >
          <div
            
          >
            <span></span>
          </div>
          <p >
            {{ label() | transloco }}
          </p>
        </div>
        @if (status() === 'error') {
          <button
            (click)="retry.emit()"
            
            aria-label="{{ 'dashboard.widgetRetry' | transloco }}"
          >
            <span ></span>
          </button>
        }
      </div>

      @if (status() === 'loading') {
        <div ></div>
      } @else if (status() === 'empty') {
        <div >
          <span ></span>
          {{ 'dashboard.noData' | transloco }}
        </div>
      } @else if (status() === 'error') {
        <div >
          <span ></span>
          {{ 'dashboard.widgetError' | transloco }}
        </div>
      } @else {
        <div >
          <span >{{ value() }}</span>
          @if (delta() !== null && delta() !== undefined) {
            <span
              
              [class.delta-up]="deltaDirection() === 'up'"
              [class.delta-down]="deltaDirection() === 'down'"
            >
              {{
                deltaDirection() === 'up'
                  ? ('dashboard.deltaUp' | transloco: { value: delta() })
                  : ('dashboard.deltaDown' | transloco: { value: delta() })
              }}
            </span>
          }
        </div>
      }
    </div>
  `,
})
export class StatCardComponent {
  readonly value = input.required<string | number>();
  readonly label = input.required<string>();
  readonly delta = input<number | string | null>(null);
  readonly deltaDirection = input<'up' | 'down' | null>(null);
  readonly status = input<StatCardStatus>('ready');

  readonly retry = output<void>();
}
