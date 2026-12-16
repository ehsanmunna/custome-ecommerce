import { Component, input, output, computed, inject } from '@angular/core';

import { ChartThemeService } from '../chart-theme.service';
import { TranslocoPipe } from '@jsverse/transloco';

export interface OrderStatusCount {
  status: string;
  count: number;
}

export interface OrderStatusAsyncState {
  status: 'loading' | 'ready' | 'empty' | 'error';
  data?: OrderStatusCount[];
  error?: string;
}

@Component({
  selector: 'app-order-status-widget',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div
      
    >
      <h3 >
        {{ 'dashboard.orderStatus' | transloco }}
      </h3>

      @if (state().status === 'loading') {
        <div >
          <div ></div>
        </div>
      } @else if (state().status === 'empty') {
        <div >
          <p >
            {{ 'dashboard.orderStatusEmpty' | transloco }}
          </p>
        </div>
      } @else if (state().status === 'error') {
        <div >
          <div >
            <p >
              {{ 'dashboard.widgetError' | transloco }}
            </p>
            <button
              (click)="retry.emit()"
              
            >
              {{ 'dashboard.widgetRetry' | transloco }}
            </button>
          </div>
        </div>
      } @else {
        <canvas baseChart [data]="chartData()"></canvas>
        <div >
          @for (item of statusCounts(); track item.status) {
            <div >
              <span  [style.background]="itemColor(item.status)"></span>
              <span >{{ item.status }}</span>
              <span >{{ item.count }}</span>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class OrderStatusWidgetComponent {
  readonly state = input.required<OrderStatusAsyncState>();
  readonly retry = output<void>();

  private readonly chartTheme = inject(ChartThemeService);

  readonly statusCounts = computed(() => this.state().data ?? []);

  readonly chartData = computed(() => {
    const counts = this.statusCounts();
    const colors = this.chartTheme.getColors();
    const palette = [
      colors.primary,
      colors.success,
      colors.warning,
      colors.danger,
      colors.info,
      colors.surface,
      colors.textMuted,
      colors.border,
    ].filter((c): c is string => Boolean(c));
    return {
      labels: counts.map((c) => c.status),
      datasets: [
        {
          data: counts.map((c) => c.count),
          backgroundColor: counts.map(
            (_, i) => palette[i % palette.length] || 'var(--color-primary)',
          ),
          borderColor: counts.map(() => colors.surfaceLight || 'var(--color-surface-secondary)'),
        },
      ],
    };
  });

  readonly itemColor = (status: string): string => {
    const colors = this.chartTheme.getColors();
    const map: Record<string, string> = {
      pending: colors.warning || 'var(--color-warning)',
      confirmed: colors.primary || 'var(--color-primary)',
      processing: colors.info || 'var(--color-info)',
      shipped: colors.primary || 'var(--color-primary)',
      delivered: colors.success || 'var(--color-success)',
      cancelled: colors.danger || 'var(--color-danger)',
      returned: colors.danger || 'var(--color-danger)',
      partially_delivered: colors.warning || 'var(--color-warning)',
    };
    return map[status] || colors.border || 'var(--color-border)';
  };
}
