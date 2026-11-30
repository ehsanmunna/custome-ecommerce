import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { LayoutService } from '../layout.service';
import { MenuComponent } from '../menu/menu.component';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MenuComponent, TranslocoPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="layout-sidebar" data-testid="admin-sidebar">
      <div class="sidebar-mobile-header">
        <button
          type="button"
          class="close-button"
          data-testid="sidebar-close"
          [attr.aria-label]="'shell.closeMenu' | transloco"
          (click)="layout.closeMenu()"
        >
          <span aria-hidden="true">Menu</span>
        </button>
      </div>
      <app-menu />
    </aside>
  `,
  styles: `
    :host {
      display: block;
    }

    .layout-sidebar {
      position: fixed;
      inset-block: 4rem 0;
      inset-inline-start: 0;
      z-index: 30;
      display: flex;
      width: 17rem;
      flex-direction: column;
      overflow-y: auto;
      border-inline-end: 1px solid var(--color-border);
      background: var(--color-surface);
      transition: transform 0.2s ease;
    }

    :host-context(.layout-static-inactive) .layout-sidebar {
      transform: translateX(-100%);
    }

    :host-context(.layout-overlay) .layout-sidebar {
      transform: translateX(-100%);
    }

    :host-context(.layout-overlay.layout-overlay-active) .layout-sidebar {
      transform: translateX(0);
    }

    .sidebar-mobile-header {
      display: none;
      justify-content: flex-end;
      padding: 0.75rem 0.75rem 0;
    }

    .close-button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      border: 0;
      border-radius: 0.5rem;
      background: transparent;
      color: var(--color-text-muted);
      cursor: pointer;
    }

    .close-button:hover {
      background: var(--color-surface-secondary);
      color: var(--color-text);
    }

    @media (max-width: 991px) {
      .layout-sidebar {
        transform: translateX(-100%);
      }

      :host-context(.layout-mobile-active) .layout-sidebar {
        transform: translateX(0);
      }

      .sidebar-mobile-header {
        display: flex;
      }
    }
  `,
})
export class SidebarComponent {
  readonly layout = inject(LayoutService);
}
