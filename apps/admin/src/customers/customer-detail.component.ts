import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize, map, switchMap } from 'rxjs';
import { AdminApiService, type AdminCustomerDetail } from '../core/api/admin-api.service';
import { PageHeaderComponent } from '../shared/ui/page-header/page-header.component';

@Component({
  selector: 'app-customer-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeaderComponent],
  templateUrl: './customer-detail.component.html',
})
export class CustomerDetailComponent {
  private readonly destroyRef = inject(DestroyRef);

  customer = signal<AdminCustomerDetail | null>(null);
  loading = signal(true);
  error = signal<string | null>(null);
  notFound = signal(false);

  constructor(
    private readonly api: AdminApiService,
    private readonly route: ActivatedRoute,
  ) {
    this.route.paramMap.pipe(
      map((params) => params.get('customerId') ?? ''),
      switchMap((customerId) => this.api.getCustomer(customerId)),
      finalize(() => this.loading.set(false)),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: (customer) => {
        this.customer.set(customer);
        this.error.set(null);
        this.notFound.set(false);
      },
      error: (err: unknown) => {
        const status = typeof err === 'object' && err !== null && 'status' in err
          ? (err as { status?: number }).status
          : undefined;
        this.customer.set(null);
        this.notFound.set(status === 404);
        this.error.set(status === 404 ? null : this.errorMessage(err));
      },
    });
  }

  customerName(customer: AdminCustomerDetail): string {
    return [customer.firstName, customer.lastName].filter(Boolean).join(' ') || 'Unnamed customer';
  }

  private errorMessage(err: unknown): string {
    if (typeof err === 'object' && err !== null && 'error' in err) {
      const apiError = (err as { error?: { message?: string } }).error;
      if (apiError?.message) return apiError.message;
    }
    return 'Failed to load customer.';
  }
}
