import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';

export interface PageBreadcrumb {
  label: string;
  link?: string;
}

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="page-header">
      <nav
        class="page-header-breadcrumb"
        aria-label="Breadcrumb"
      >
        @for (crumb of breadcrumbs; track $index) {
          @if (crumb.link) {
            <a [routerLink]="crumb.link" >{{
              crumb.label
            }}</a>
          } @else {
            <span>{{ crumb.label }}</span>
          }
          @if (!$last) {
            <span >&gt;</span>
          }
        }
      </nav>

      <div class="page-header-row">
        <h1 >{{ title }}</h1>
        <div class="page-header-actions">
          <ng-content />
        </div>
      </div>
    </div>
  `,
})
export class PageHeaderComponent {
  @Input({ required: true }) title!: string;
  @Input() breadcrumbs: PageBreadcrumb[] = [];
}
