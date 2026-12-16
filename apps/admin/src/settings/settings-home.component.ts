import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

@Component({
  selector: 'app-settings-home',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, TranslocoPipe],
  template: `
    <div class="page">
      <h1 >
        {{ 'menu.settings' | transloco }}
      </h1>
      <p >
        {{ 'dashboard.subtitle' | transloco }}
      </p>
      <div >
        <a
          routerLink="/settings/shipping-zones"
          routerLinkActive="settings-active"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.shippingZones' | transloco }}
          </h3>
          <p >
            Manage shipping zones and rates.
          </p>
        </a>
        <a
          routerLink="/settings/coupons"
          routerLinkActive="settings-active"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.coupons' | transloco }}
          </h3>
          <p >
            Create and manage discount coupons.
          </p>
        </a>
        <a
          routerLink="/cms/pages"
          routerLinkActive="settings-active"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.cmsPages' | transloco }}
          </h3>
          <p >
            Manage CMS pages and content.
          </p>
        </a>
        <a
          routerLink="/cms/banners"
          routerLinkActive="settings-active"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.cmsBanners' | transloco }}
          </h3>
          <p >
            Manage homepage banners and promos.
          </p>
        </a>
        <a
          routerLink="/reports/sales"
          routerLinkActive="settings-active"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.salesReport' | transloco }}
          </h3>
          <p >
            View sales metrics and reports.
          </p>
        </a>
        <a
          routerLink="/reports/low-stock"
          routerLinkActive="bg-[var(--color-primary)]/10"
          
        >
          <div >
            <span ></span>
          </div>
          <h3 >
            {{ 'menu.lowStockReport' | transloco }}
          </h3>
          <p >
            Monitor low-stock inventory items.
          </p>
        </a>
      </div>
    </div>
  `,
})
export class SettingsHomeComponent {}
