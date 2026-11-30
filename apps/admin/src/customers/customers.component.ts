import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminApiService, type AdminCustomer } from '../core/api/admin-api.service';
import { PageHeaderComponent } from '../shared/ui/page-header/page-header.component';
import { ListToolbarComponent } from '../shared/ui/list-toolbar/list-toolbar.component';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, PageHeaderComponent, ListToolbarComponent],
  templateUrl: './customers.component.html',
})
export class CustomersComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  customers = signal<AdminCustomer[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  search = '';
  submittedSearch = '';
  page = 1;
  pageSize = 20;
  total = 0;

  constructor(private readonly api: AdminApiService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  submitSearch(): void {
    const query = this.search.trim();
    if (query.length > 0 && query.length < 2) {
      this.error.set('Enter at least two characters to search.');
      return;
    }

    this.submittedSearch = query;
    this.page = 1;
    this.loadCustomers();
  }

  clearSearch(): void {
    this.search = '';
    this.submittedSearch = '';
    this.page = 1;
    this.loadCustomers();
  }

  changePage(page: number): void {
    if (page < 1 || page === this.page) return;
    this.page = page;
    this.loadCustomers();
  }

  customerName(customer: AdminCustomer): string {
    return [customer.firstName, customer.lastName].filter(Boolean).join(' ') || 'Unnamed customer';
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.total / this.pageSize));
  }

  private loadCustomers(): void {
    this.loading.set(true);
    this.error.set(null);

    this.api.getCustomers({
      page: this.page,
      pageSize: this.pageSize,
      ...(this.submittedSearch ? { q: this.submittedSearch } : {}),
    }).pipe(
      finalize(() => this.loading.set(false)),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: (response) => {
        this.customers.set(response.items ?? []);
        this.total = response.total ?? 0;
        this.page = response.page ?? this.page;
        this.pageSize = response.pageSize ?? this.pageSize;
      },
      error: (err: unknown) => {
        this.customers.set([]);
        this.error.set(this.errorMessage(err));
      },
    });
  }

  private errorMessage(err: unknown): string {
    if (typeof err === 'object' && err !== null && 'error' in err) {
      const apiError = (err as { error?: { message?: string } }).error;
      if (apiError?.message) return apiError.message;
    }
    return 'Failed to load customers.';
  }
}
