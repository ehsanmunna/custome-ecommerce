import { Component, DestroyRef, Inject, OnInit, inject, signal } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { ADMIN_AUTH_CONFIG } from '../auth/auth.config';
import { ADMIN_PERMISSIONS } from '../core/auth/admin-permissions';
import { catchError, EMPTY, finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface AnalyticsOverview {
  orderCount: number;
  revenue: number;
  averageOrderValue: number;
}

@Component({
  selector: 'app-sales-metrics',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="page">
      <nav >
        <a routerLink="/" >Dashboard</a> &gt; Sales
        Metrics
      </nav>

      <h1 >Sales Metrics</h1>

      @if (!auth.hasPermission(permissions.analytics.read)) {
        <div >
          You do not have permission to view sales metrics.
        </div>
      }

      @if (auth.hasPermission(permissions.analytics.read)) {
        <div >
          <label >
            <span >From</span>
            <input
              type="datetime-local"
              [(ngModel)]="from"
              
            />
          </label>
          <label >
            <span >To</span>
            <input
              type="datetime-local"
              [(ngModel)]="to"
              
            />
          </label>
          <button
            (click)="loadOverview()"
            
          >
            Load
          </button>
        </div>
      }

      @if (error()) {
        <div >{{ error() }}</div>
      }

      @if (overview(); as overview) {
        <div >
          <div
            
          >
            <div >Total Orders</div>
            <div >
              {{ overview.orderCount }}
            </div>
          </div>
          <div
            
          >
            <div >Revenue</div>
            <div >
              {{ (overview.revenue / 100).toFixed(2) }} BDT
            </div>
          </div>
          <div
            
          >
            <div >
              Average Order Value
            </div>
            <div >
              {{ (overview.averageOrderValue / 100).toFixed(2) }} BDT
            </div>
          </div>
        </div>
      }

      @if (loading()) {
        <div >Loading...</div>
      }
    </div>
  `,
})
export class SalesMetricsComponent implements OnInit {
  overview = signal<AnalyticsOverview | null>(null);

  loading = signal(false);
  error = signal<string | null>(null);

  private readonly destroyRef = inject(DestroyRef);
  protected readonly permissions = ADMIN_PERMISSIONS;

  from = '';
  to = '';

  constructor(
    @Inject(HttpClient) private readonly http: HttpClient,
    @Inject(AuthService) readonly auth: AuthService,
    @Inject(ADMIN_AUTH_CONFIG) private readonly config: { apiBaseUrl: string },
  ) {}

  ngOnInit(): void {
    const now = new Date();
    const start = new Date(now);
    start.setDate(start.getDate() - 30);
    this.from = start.toISOString().slice(0, 16);
    this.to = now.toISOString().slice(0, 16);
    this.loadOverview();
  }

  loadOverview(): void {
    this.loading.set(true);
    this.error.set(null);
    const token = this.auth.token;
    const url = `${this.config.apiBaseUrl}/v1/admin/analytics/overview?from=${this.from}&to=${this.to}`;
    this.http
      .get<AnalyticsOverview>(url, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        catchError((err: any) => {
          this.error.set(err?.message ?? 'Failed to load sales metrics');
          return EMPTY;
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.overview.set(res ?? null);
        },
      });
  }
}
