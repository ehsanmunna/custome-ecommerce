import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { MenuItem } from 'primeng/api';
import { filter, map, startWith } from 'rxjs';
import { Crumb, CRUMBS_KEY } from '../../core/breadcrumb/route-crumbs';

@Component({
  selector: 'app-page-breadcrumb',
  standalone: true,
  imports: [BreadcrumbModule],
  template: `@if (items().length) { <p-breadcrumb [model]="items()" [home]="home" /> }`,
})
export class PageBreadcrumbComponent {
  private router = inject(Router);

  home: MenuItem = { icon: 'pi pi-home', routerLink: '/dashboard' };

  items = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      startWith(null),
      map(() => this.build()),
    ),
    { initialValue: [] as MenuItem[] },
  );

  private build(): MenuItem[] {
    let route = this.router.routerState.snapshot.root;
    while (route.firstChild) route = route.firstChild;

    const crumbs: Crumb[] = route.data[CRUMBS_KEY] ?? [];
    const fill = (s: string) => s.replace(/:(\w+)/g, (_, k) => route.params[k] ?? '');

    return crumbs.map((c, i) => ({
      label: fill(c.label),
      // last crumb = current page, so no link
      ...(c.link && i < crumbs.length - 1 ? { routerLink: fill(c.link) } : {}),
    }));
  }
}