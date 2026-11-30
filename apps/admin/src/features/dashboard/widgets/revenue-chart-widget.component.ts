import { Component, input, output, computed, inject } from '@angular/core';

import { ChartThemeService } from '../chart-theme.service';
import { TranslocoPipe } from '@jsverse/transloco';

export interface SalesAsyncState {
  status: 'loading' | 'ready' | 'empty' | 'error';
  data?: {
    points: { periodStart: string; orderCount: number; revenue: number }[];
    range: '7' | '30' | '90';
  };
  error?: string;
  isSample?: boolean;
}

@Component({
  selector: 'app-revenue-chart-widget',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div
      
    >
      <div >
        <h3 >
          {{ 'dashboard.revenueChart' | transloco }}
        </h3>
        <div >
          @for (range of ranges; track range) {
            <button
              (click)="setRange(range)"
              class="btn"
              [class.btn-primary]="range === selectedRange()"
            >
              {{ rangeLabel(range) | transloco }}
            </button>
          }
        </div>
      </div>

      @if (state().status === 'loading') {
        <div >
          <div ></div>
        </div>
      } @else if (state().status === 'empty') {
        <div >
          <p >
            {{ 'dashboard.revenueEmpty' | transloco }}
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
      }

      @if (isSample()) {
        <div >
          <span ></span>
          {{ 'dashboard.sampleData' | transloco }}
        </div>
      }
    </div>
  `,
})
export class RevenueChartWidgetComponent {
  readonly state = input.required<SalesAsyncState>();
  readonly retry = output<void>();

  readonly ranges = ['7', '30', '90'] as const;

  private readonly chartTheme = inject(ChartThemeService);

  readonly selectedRange = computed(() => this.state().data?.range ?? '7');

  readonly chartData = computed(() => {
    const s = this.state();
    if (s.status !== 'ready' || !s.data) return { labels: [], datasets: [] };
    const colors = this.chartTheme.getColors();
    return {
      labels: s.data.points.map((p) => p.periodStart),
      datasets: [
        {
          data: s.data.points.map((p: { revenue: number }) => p.revenue),
          borderColor: colors.primary || 'var(--color-primary)',
          backgroundColor: colors.primaryLight || 'var(--color-primary-light)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  });

  readonly isSample = computed(() => this.state().isSample === true);

  rangeLabel(range: '7' | '30' | '90'): string {
    const map: Record<'7' | '30' | '90', string> = {
      '7': 'dashboard.range7',
      '30': 'dashboard.range30',
      '90': 'dashboard.range90',
    };
    return map[range];
  }

  setRange(range: '7' | '30' | '90'): void {
    console.log(`Set range to ${range}`);
  }
}
