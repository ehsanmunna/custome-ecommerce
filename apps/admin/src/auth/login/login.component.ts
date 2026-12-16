import { Component, DestroyRef, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { AuthService } from '../auth.service';
import { CardModule } from 'primeng/card';
import { finalize } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NotificationService } from '../../core/notifications/notification.service';
import { isGlobalHttpError, extractErrorMessage } from '../../core/notifications/notification-messages';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, TranslocoPipe, CardModule],
  template: `
    <div class="p-page">
      <p-card>
        <ng-template p-header>
          <h2>{{ 'auth.loginTitle' | transloco }}</h2>
        </ng-template>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="email" class="form-label">
              {{ 'auth.email' | transloco }}
            </label>
            <input
              id="email"
              type="email"
              formControlName="email"
              autocomplete="email"
              [placeholder]="'auth.emailPlaceholder' | transloco"
            />
            @if (form.get('email')?.invalid && form.get('email')?.touched) {
              <p class="error-text">
                {{ 'auth.required' | transloco }}
              </p>
            }
          </div>

          <div class="form-group">
            <label for="password" class="form-label">
              {{ 'auth.password' | transloco }}
            </label>
            <input
              id="password"
              type="password"
              formControlName="password"
              autocomplete="current-password"
              [placeholder]="'auth.passwordPlaceholder' | transloco"
            />
            @if (form.get('password')?.invalid && form.get('password')?.touched) {
              <p class="error-text">
                {{ 'auth.required' | transloco }}
              </p>
            }
          </div>

          <button
            type="submit"
            class="login-button"
            [disabled]="loading()"
          >
            {{ loading() ? 'auth.signingIn' : 'auth.signIn' | transloco }}
          </button>
        </form>

        <ng-template p-footer>
          <p>{{ 'auth.forgotPassword' | transloco }}</p>
        </ng-template>
      </p-card>
    </div>
  `,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly transloco = inject(TranslocoService);
  private readonly notification = inject(NotificationService);
  private readonly destroyRef = inject(DestroyRef);

  form: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  loading = signal(false);
  error = signal<string | null>(null);

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const value = this.form.value;
    const email = value.email ?? '';
    const password = value.password ?? '';
    this.auth.login(email, password).pipe(
      finalize(() => this.loading.set(false)),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe({
      next: () => {
        const url = this.safeReturnUrl(this.route.snapshot.queryParamMap.get('returnUrl'));
        void this.router.navigateByUrl(url);
      },
      error: (err) => {
        const generic = this.transloco.translate('auth.invalidCredentials') ?? 'Invalid credentials';
        this.error.set(extractErrorMessage(err, generic));
        if (!isGlobalHttpError(err?.status)) {
          this.notification.error(this.error()!);
        }
      },
    });
  }

  private safeReturnUrl(value: string | null): string {
    return value && value.startsWith('/') && !value.startsWith('//')
      ? value
      : '/dashboard';
  }
}