import { Component, input, output, computed } from '@angular/core';

import { TranslocoPipe } from '@jsverse/transloco';

export interface TopProduct {
  rank: number;
  productName: string;
  unitsSold: number;
}

export interface TopProductsAsyncState {
  status: 'loading' | 'ready' | 'empty' | 'error';
  data?: TopProduct[];
  error?: string;
  isSample?: boolean;
}

@Component({
  selector: 'app-top-products-widget',
  standalone: true,
  imports: [TranslocoPipe],
  template: `
    <div
      
    >
      <h3 >
        {{ 'dashboard.topProducts' | transloco }}
      </h3>

      @if (state().status === 'loading') {
        <div >
          <div ></div>
        </div>
      } @else if (state().status === 'empty') {
        <div >
          <p >
            {{ 'dashboard.noTopProducts' | transloco }}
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
        <ol >
          @for (product of products(); track product.rank) {
            <li >
              <div >
                <span >
                  {{ product.rank }}
                </span>
                <span >{{ product.productName }}</span>
              </div>
              <span >{{
                'dashboard.unitsSold' | transloco: { value: product.unitsSold }
              }}</span>
            </li>
          }
        </ol>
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
export class TopProductsWidgetComponent {
  readonly state = input.required<TopProductsAsyncState>();
  readonly retry = output<void>();

  readonly products = computed(() => this.state().data ?? []);
  readonly isSample = computed(() => this.state().isSample === true);
}
