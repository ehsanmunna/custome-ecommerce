import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

import { AuthService, type AdminUser } from '../auth/auth.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [],
  template: `
    @if (user(); as user) {
      <div class="page card profile">
        <h1>Profile</h1>
        <p><strong>Email:</strong> {{ user.email }}</p>
        <p><strong>Display name:</strong> {{ user.displayName }}</p>
        <p><strong>Status:</strong> {{ user.status }}</p>
        <p><strong>Role:</strong> {{ user.role.name }}</p>
        <p><strong>Permissions:</strong> {{ (user.permissions || []).join(', ') }}</p>
        <button type="button" class="btn btn-danger" (click)="logout()">Sign out</button>
      </div>
    } @else {
      <p>Loading profile...</p>
    }
  `,
})
export class ProfileComponent implements OnInit {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  user = signal<AdminUser | null>(null);

  ngOnInit(): void {
    this.auth.me().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (user) => this.user.set(user),
      error: () => this.user.set(null),
    });
  }

  logout(): void {
    this.auth.logout().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => void this.router.navigate(['/login']),
      error: () => void this.router.navigate(['/login']),
    });
  }
}
