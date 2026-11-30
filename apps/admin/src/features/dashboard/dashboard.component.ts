import { Component, inject, OnInit } from '@angular/core';

import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { DashboardStore } from './dashboard.store';
import { StatCardsWidgetComponent } from './widgets/stat-cards-widget.component';
import { RevenueChartWidgetComponent } from './widgets/revenue-chart-widget.component';
import { RecentOrdersWidgetComponent } from './widgets/recent-orders-widget.component';
import { TopProductsWidgetComponent } from './widgets/top-products-widget.component';
import { OrderStatusWidgetComponent } from './widgets/order-status-widget.component';
import { LowStockWidgetComponent } from './widgets/low-stock-widget.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    TranslocoPipe,
    StatCardsWidgetComponent,
    RevenueChartWidgetComponent,
    RecentOrdersWidgetComponent,
    TopProductsWidgetComponent,
    OrderStatusWidgetComponent,
    LowStockWidgetComponent,
  ],
  template: `
    <div class="page">
      <div >
        <div>
          <h1 >
            {{ 'dashboard.title' | transloco }}
          </h1>
          <p >
            {{ 'dashboard.subtitle' | transloco }}
          </p>
        </div>
        <div >
          <button
            (click)="setRange('7')"
            class="btn"
            [class.btn-primary]="range() === '7'"
          >
            {{ 'dashboard.range7' | transloco }}
          </button>
          <button
            (click)="setRange('30')"
            class="btn"
            [class.btn-primary]="range() === '30'"
          >
            {{ 'dashboard.range30' | transloco }}
          </button>
          <button
            (click)="setRange('90')"
            class="btn"
            [class.btn-primary]="range() === '90'"
          >
            {{ 'dashboard.range90' | transloco }}
          </button>
        </div>
      </div>

      @if (store.loading()) {
        <div >
          <div ></div>
        </div>
      } @else if (store.error()) {
        <div >
          <div >
            <p >{{ store.error() }}</p>
            <button
              (click)="load()"
              
            >
              {{ 'dashboard.widgetRetry' | transloco }}
            </button>
          </div>
        </div>
      } @else {
        @if (
          store.canView('orders') ||
          store.canView('revenue') ||
          store.canView('newCustomers') ||
          store.canView('lowStockCount')
        ) {
          <app-stat-cards-widget
            [orders]="widgetState('orders')"
            [revenue]="widgetState('revenue')"
            [newCustomers]="widgetState('newCustomers')"
            [lowStockCount]="widgetState('lowStockCount')"
            [showOrders]="store.canView('orders')"
            [showRevenue]="store.canView('revenue')"
            [showNewCustomers]="store.canView('newCustomers')"
            [showLowStock]="store.canView('lowStockCount')"
          />
        }

        <div class="dashboard-widgets grid-layout">
          @if (store.canView('revenueChart')) {
            <div >
              <app-revenue-chart-widget [state]="widgetState('revenueChart')" (retry)="load()" />
            </div>
          }
          @if (store.canView('recentOrders')) {
            <div>
              <app-recent-orders-widget [state]="widgetState('recentOrders')" (retry)="load()" />
            </div>
          }
          @if (store.canView('topProducts')) {
            <div>
              <app-top-products-widget [state]="widgetState('topProducts')" (retry)="load()" />
            </div>
          }
          @if (store.canView('orderStatus')) {
            <div>
              <app-order-status-widget [state]="widgetState('orderStatus')" (retry)="load()" />
            </div>
          }
          @if (store.canView('lowStockAlerts')) {
            <div>
              <app-low-stock-widget [state]="widgetState('lowStockAlerts')" (retry)="load()" />
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class DashboardComponent implements OnInit {
  readonly store = inject(DashboardStore);
  private readonly transloco = inject(TranslocoService);

  readonly range = this.store.range;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.store.load();
  }

  setRange(range: '7' | '30' | '90'): void {
    this.store.setRange(range);
    this.load();
  }

  widgetState(key: string) {
    const state = this.store.state();
    if (!state) {
      return { status: 'loading' as const };
    }
    return (state as unknown as Record<string, unknown>)[key] ?? { status: 'loading' as const };
  }
}
