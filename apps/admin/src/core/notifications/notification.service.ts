import { Injectable, signal } from '@angular/core';

export interface AdminNotification {
  id: number;
  severity: 'success' | 'error' | 'warn' | 'info';
  detail: string;
  life: number;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly messages = signal<readonly AdminNotification[]>([]);
  private nextId = 1;

  success(detail: string): void {
    this.add('success', detail, 3000);
  }

  error(detail: string): void {
    this.add('error', detail, 5000);
  }

  warn(detail: string): void {
    this.add('warn', detail, 5000);
  }

  info(detail: string): void {
    this.add('info', detail, 5000);
  }

  dismiss(id: number): void {
    this.messages.update((items) => items.filter((item) => item.id !== id));
  }

  private add(severity: AdminNotification['severity'], detail: string, life: number): void {
    const notification: AdminNotification = { id: this.nextId++, severity, detail, life };
    this.messages.update((items) => [...items, notification]);
    setTimeout(() => this.dismiss(notification.id), life);
  }
}
