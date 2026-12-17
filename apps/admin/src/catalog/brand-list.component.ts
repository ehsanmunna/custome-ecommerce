import { Component, DestroyRef, Inject, OnInit, inject, signal } from '@angular/core';

import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth/auth.service';
import { ADMIN_AUTH_CONFIG, AdminAuthConfig } from '../auth/auth.config';
import { ADMIN_PERMISSIONS } from '../core/auth/admin-permissions';
import { catchError, EMPTY, finalize, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';
import { NotificationService } from '../core/notifications/notification.service';
import {
  NOTIFICATION_MESSAGES,
  isGlobalHttpError,
  extractErrorMessage,
} from '../core/notifications/notification-messages';

export interface Brand {
  id: string;
  status: string;
  content: Record<
    string,
    {
      name: string;
      slug: string;
      description?: string;
      metaTitle?: string;
      metaDescription?: string;
    }
  >;
  image?: { id: string; url: string; type: string };
}

export interface BrandPage {
  items: Brand[];
  total: number;
  page: number;
  pageSize: number;
}

@Component({
  selector: 'app-brand-list',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, RouterLink, BreadcrumbModule],
  templateUrl: './brand-list.component.html',
})
export class BrandListComponent implements OnInit {
  brands = signal<Brand[]>([]);

  loading = signal(false);
  error = signal<string | null>(null);

  createModal = false;
  editModal = false;
  creating = signal(false);
  updating = signal(false);
  editingBrand: Brand | null = null;

  items: MenuItem[] = [];
  home: MenuItem = { icon: 'pi pi-home', routerLink: '/' };

  private readonly destroyRef = inject(DestroyRef);

  createForm: FormGroup;
  editForm: FormGroup;

  protected readonly permissions = ADMIN_PERMISSIONS;

  constructor(
    @Inject(HttpClient) private readonly http: HttpClient,
    @Inject(AuthService) readonly auth: AuthService,
    @Inject(FormBuilder) private readonly fb: FormBuilder,
    @Inject(ADMIN_AUTH_CONFIG) private readonly config: AdminAuthConfig,
    private readonly notification: NotificationService,
  ) {
    this.createForm = this.fb.group({
      status: ['active'],
      nameEn: ['', Validators.required],
      slugEn: ['', Validators.required],
      nameBn: [''],
      slugBn: [''],
    });
    this.editForm = this.fb.group({
      status: ['active', Validators.required],
      nameEn: ['', Validators.required],
      slugEn: ['', Validators.required],
      nameBn: [''],
      slugBn: [''],
    });
  }

  ngOnInit(): void {
    this.loadBrands();
    this.items = [{ label: 'Brands' }];
  }

  loadBrands(): void {
    this.loading.set(true);
    this.error.set(null);
    const token = this.auth.token;
    this.http
      .get<BrandPage>(`${this.config.apiBaseUrl}/v1/admin/brands`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        catchError((err: any) => {
          this.error.set(err?.message ?? 'Failed to load brands');
          return EMPTY;
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.brands.set(res?.items ?? []);
        },
        error: (err) => {
          this.loading.set(false);
          this.error.set(extractErrorMessage(err, 'Failed to load brands'));
          if (!isGlobalHttpError(err?.status)) {
            this.notification.error(this.error()!);
          }
        },
      });
  }

  openCreateModal(): void {
    this.createForm.reset({ status: 'active', nameEn: '', slugEn: '', nameBn: '', slugBn: '' });
    this.createModal = true;
  }

  closeCreateModal(): void {
    this.createModal = false;
  }

  createBrand(): void {
    if (this.createForm.invalid) return;
    this.creating.set(true);
    this.error.set(null);
    const token = this.auth.token;
    const value = this.createForm.value;
    const body: any = {
      status: value.status,
      content: {
        en: { name: value.nameEn, slug: value.slugEn },
      },
    };
    if (value.nameBn || value.slugBn) {
      body.content.bn = { name: value.nameBn, slug: value.slugBn };
    }
    this.http
      .post(`${this.config.apiBaseUrl}/v1/admin/brands`, body, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        switchMap(() =>
          this.http.get<BrandPage>(`${this.config.apiBaseUrl}/v1/admin/brands`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ),
        finalize(() => this.creating.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.closeCreateModal();
          this.brands.set(res?.items ?? []);
          this.notification.success(NOTIFICATION_MESSAGES.brand.create);
        },
        error: (err) => {
          this.creating.set(false);
          this.error.set(extractErrorMessage(err, NOTIFICATION_MESSAGES.brand.createFailed));
          if (!isGlobalHttpError(err?.status)) {
            this.notification.error(this.error()!);
          }
        },
      });
  }

  openEditModal(brand: Brand): void {
    this.editingBrand = brand;
    this.editForm.reset({
      status: brand.status,
      nameEn: brand.content?.['en']?.name || '',
      slugEn: brand.content?.['en']?.slug || '',
      nameBn: brand.content?.['bn']?.name || '',
      slugBn: brand.content?.['bn']?.slug || '',
    });
    this.editModal = true;
  }

  closeEditModal(): void {
    this.editModal = false;
    this.editingBrand = null;
  }

  updateBrand(): void {
    if (!this.editingBrand || this.editForm.invalid) return;
    this.updating.set(true);
    this.error.set(null);
    const token = this.auth.token;
    const value = this.editForm.value;
    const body: any = {
      status: value.status,
      content: {
        en: { name: value.nameEn, slug: value.slugEn },
      },
    };
    if (value.nameBn || value.slugBn) {
      body.content.bn = { name: value.nameBn, slug: value.slugBn };
    }
    this.http
      .patch(`${this.config.apiBaseUrl}/v1/admin/brands/${this.editingBrand.id}`, body, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        switchMap(() =>
          this.http.get<BrandPage>(`${this.config.apiBaseUrl}/v1/admin/brands`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ),
        finalize(() => this.updating.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.closeEditModal();
          this.brands.set(res?.items ?? []);
          this.notification.success(NOTIFICATION_MESSAGES.brand.update);
        },
        error: (err) => {
          this.updating.set(false);
          this.error.set(extractErrorMessage(err, NOTIFICATION_MESSAGES.brand.updateFailed));
          if (!isGlobalHttpError(err?.status)) {
            this.notification.error(this.error()!);
          }
        },
      });
  }

  deleteBrand(id: string): void {
    if (!confirm('Delete this brand?')) return;
    this.error.set(null);
    const token = this.auth.token;
    this.http
      .delete(`${this.config.apiBaseUrl}/v1/admin/brands/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .pipe(
        switchMap(() =>
          this.http.get<BrandPage>(`${this.config.apiBaseUrl}/v1/admin/brands`, {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (res) => {
          this.brands.set(res?.items ?? []);
          this.notification.success(NOTIFICATION_MESSAGES.brand.delete);
        },
        error: (err) => {
          this.error.set(extractErrorMessage(err, NOTIFICATION_MESSAGES.brand.deleteFailed));
          if (!isGlobalHttpError(err?.status)) {
            this.notification.error(this.error()!);
          }
        },
      });
  }
}
