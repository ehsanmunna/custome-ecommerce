import { Component, input, output, computed } from '@angular/core';

import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

export interface LowStockAlert {
  variantId: string;
  productName: string;
  sku: string;
  available: number;
  threshold: number;
}

export interface LowStockAsyncState {
  status: 'loading' | 'ready' | 'empty' | 'error';
  data?: LowStockAlert[];
  error?: string;
}

@Component({
  selector: 'app-low-stock-widget',
  standalone: true,
  imports: [RouterLink, TranslocoPipe],
  template: `
    <div
      
    >
      <div >
        <h3 >
          {{ 'dashboard.lowStockAlerts' | transloco }}
        </h3>
        <a
          routerLink="/inventory"
          
        >
          {{ 'dashboard.viewInventory' | transloco }}
        </a>
      </div>

      @if (state().status === 'loading') {
        <div >
          <div ></div>
        </div>
      } @else if (state().status === 'empty') {
        <div >
          <p >
            {{ 'dashboard.noLowStock' | transloco }}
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
        <ul >
          @for (alert of alerts(); track alert.variantId) {
            <li >
              <div>
                <p >{{ alert.productName }}</p>
                <p >{{ alert.sku }}</p>
              </div>
              <div >
                <p >
                  {{ alert.available }} / {{ alert.threshold }}
                </p>
                <p >Available / Threshold</p>
              </div>
            </li>
          }
        </ul>
      }
    </div>
  `,
})
export class LowStockWidgetComponent {
  readonly state = input.required<LowStockAsyncState>();
  readonly retry = output<void>();

  readonly alerts = computed(() => this.state().data ?? []);
}
