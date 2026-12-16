import { Component, DestroyRef, Inject, OnInit, inject, signal } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { ADMIN_AUTH_CONFIG } from '../auth/auth.config';
import { ADMIN_PERMISSIONS } from '../core/auth/admin-permissions';
import { catchError, EMPTY, finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

export interface InventoryItem {
  variantId: string;
  onHand: number;
  reserved: number;
  available: number;
  lowStockThreshold: number;
  lowStock: boolean;
}

export interface InventoryPage {
  items: InventoryItem[];
  total: number;
  page: number;
  pageSize: number;
}

@Component({
  selector: 'app-low-stock-indicators',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page">
      <nav >
        <a routerLink="/" >Dashboard</a> &gt; Low Stock
      </nav>

      <h1 >Low Stock Indicators</h1>

      @if (!auth.hasPermission(permissions.inventory.read)) {
        <div >
          You do not have permission to view low-stock indicators.
        </div>
      }

      @if (auth.hasPermission(permissions.inventory.read)) {
        <div >
          <button
            (click)="loadLowStock()"
            
          >
            Refresh
          </button>
        </div>
      }

      @if (error()) {
        <div >{{ error() }}</div>
      }

      @if (lowStockItems().length) {
        <table >
          <thead>
            <tr>
              <th
                
              >
                Variant ID
              </th>
              <th
                
              >
                On Hand
              </th>
              <th
                
              >
                Reserved
              </th>
              <th
                
              >
                Available
              </th>
              <th
                
              >
                Low Stock Threshold
              </th>
            </tr>
          </thead>
          <tbody>
            @for (item of lowStockItems(); track item) {
              <tr>
                <td >
                  {{ item.variantId }}
                </td>
                <td >{{ item.onHand }}</td>
                <td >
                  {{ item.reserved }}
                </td>
                <td >
                  {{ item.available }}
                </td>
                <td >
                  {{ item.lowStockThreshold }}
                </td>
              </tr>
            }
          </tbody>
        </table>
      } @else {
        <p >No low-stock variants found.</p>
      }

      @if (loading()) {
        <div >Loading...</div>
      }
    </div>
  `,
})
export class LowStockIndicatorsComponent implements OnInit {
  lowStockItems = signal<InventoryItem[]>([]);

  loading = signal(false);
  error = signal<string | null>(null);

  private readonly destroyRef = inject(DestroyRef);
  protected readonly permissions = ADMIN_PERMISSIONS;

  constructor(
    @Inject(HttpClient) private readonly http: HttpClient,
    @Inject(AuthService) readonly auth: AuthService,
    @Inject(ADMIN_AUTH_CONFIG) private readonly config: { apiBaseUrl: string },
  ) {}

  ngOnInit(): void {
    this.loadLowStock();
  }

  loadLowStock(): void {
    this.loading.set(true);
    this.error.set(null);
    const token = this.auth.token;
    const url = new URL(`${this.config.apiBaseUrl}/v1/admin/inventory`);
    url.searchParams.set('lowStock', 'true');
    this.http
      .get<InventoryPage>(url.toString(), {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        catchError((err: any) => {
          this.error.set(err?.message ?? 'Failed to load low-stock indicators');
          return EMPTY;
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.lowStockItems.set(res?.items ?? []);
        },
      });
  }
}
