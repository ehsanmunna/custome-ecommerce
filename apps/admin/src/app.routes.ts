import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { LogoutComponent } from './auth/logout.component';
import { ForbiddenComponent } from './auth/forbidden.component';
import { authGuard } from './auth/auth.guard';
import {
  ADMIN_PERMISSIONS,
  permissionRequirementAll,
  permissionRequirementAny,
} from './core/auth/admin-permissions';
import { permissionGuard } from './core/auth/permission.guard';
import { ProductListComponent } from './catalog/product-list.component';
import { CategoryListComponent } from './catalog/category-list.component';
import { BrandListComponent } from './catalog/brand-list.component';
import { AttributeListComponent } from './catalog/attribute-list.component';
import { VariantListComponent } from './catalog/variant-list.component';
import { MediaListComponent } from './catalog/media-list.component';
import { InventoryListComponent } from './inventory/inventory-list.component';
import { InventoryAdjustmentComponent } from './inventory/inventory-adjustment.component';
import { InventoryReservationComponent } from './inventory/inventory-reservation.component';
import { StockMovementsComponent } from './inventory/stock-movements.component';
import { OrderListComponent } from './orders/order-list.component';
import { OrderDetailComponent } from './orders/order-detail.component';
import { OrderStatusComponent } from './orders/order-status.component';
import { ReturnListComponent } from './returns/return-list.component';
import { ReturnStatusComponent } from './returns/return-status.component';
import { ShippingZoneListComponent } from './settings/shipping-zone-list.component';
import { CouponListComponent } from './settings/coupon-list.component';
import { AdminUsersListComponent } from './users/admin-users-list.component';
import { AdminRolesListComponent } from './roles/admin-roles-list.component';
import { PageListComponent } from './cms/page-list.component';
import { BannerListComponent } from './cms/banner-list.component';
import { SalesMetricsComponent } from './reporting/sales-metrics.component';
import { LowStockIndicatorsComponent } from './reporting/low-stock-indicators.component';
import { AdminShellComponent } from './layout/shell/admin-shell.component';
import { withCrumbs } from './core/breadcrumb/route-crumbs';

const P = ADMIN_PERMISSIONS;

const DASHBOARD_ACCESS = permissionRequirementAny(
  P.analytics.read,
  P.orders.read,
  P.inventory.read,
  P.customers.read,
);

const SETTINGS_ACCESS = permissionRequirementAny(
  P.settings.read,
  P.shipping.zones.read,
  P.promotions.coupons.read,
  P.users.read,
  P.roles.read,
  P.cms.pages.read,
  P.cms.banners.read,
  P.analytics.read,
  P.inventory.read,
);

// Navigation labels, icons, and ordering live in
// `layout/menu/admin-menu.config.ts`. Every protected route declares the same
// permission requirement that `permissionGuard` enforces at navigation time.
export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'logout', component: LogoutComponent },
  { path: 'forbidden', component: ForbiddenComponent },
  {
    path: '',
    component: AdminShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        data: DASHBOARD_ACCESS,
        canActivate: [permissionGuard],
        loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
      },
      {
        path: 'customers',
        data: withCrumbs(permissionRequirementAll(P.customers.read), { label: 'Customers' }),
        canActivate: [permissionGuard],
        loadComponent: () => import('./customers/customers.component').then(m => m.CustomersComponent),
      },
      {
        path: 'customers/:customerId',
        data: withCrumbs(permissionRequirementAll(P.customers.read), { label: 'Customers', link: '/customers' }),
        canActivate: [permissionGuard],
        loadComponent: () => import('./customers/customer-detail.component').then(m => m.CustomerDetailComponent),
      },
      // catalog
      { path: 'products', component: ProductListComponent, data: withCrumbs(permissionRequirementAll(P.catalog.products.read), { label: 'Products' }), canActivate: [permissionGuard] },
      { path: 'categories', component: CategoryListComponent, data: withCrumbs(permissionRequirementAll(P.catalog.categories.read), { label: 'Categories' }), canActivate: [permissionGuard] },
      { path: 'brands', component: BrandListComponent, data: withCrumbs(permissionRequirementAll(P.catalog.brands.read), { label: 'Brands' }), canActivate: [permissionGuard] },
      { path: 'attributes', component: AttributeListComponent, data: withCrumbs(permissionRequirementAll(P.catalog.categories.read), { label: 'Attributes' }), canActivate: [permissionGuard] },
      {
        path: 'products/:productId/variants', component: VariantListComponent, data: withCrumbs(permissionRequirementAll(P.catalog.products.read),
          { label: 'Products', link: '/products' }, { label: 'Variants' }), canActivate: [permissionGuard]
      },
      { path: 'media', component: MediaListComponent, data: withCrumbs(permissionRequirementAll(P.imageStorage.read), { label: 'Media' }), canActivate: [permissionGuard] },

      { path: 'inventory', component: InventoryListComponent, data: withCrumbs(permissionRequirementAll(P.inventory.read), { label: 'Inventory' }), canActivate: [permissionGuard] },
      {
        path: 'inventory/adjust', component: InventoryAdjustmentComponent, data: withCrumbs(permissionRequirementAll(P.inventory.adjust),
          { label: 'Inventory', link: '/inventory' }, { label: 'Adjustment' }), canActivate: [permissionGuard]
      },
      {
        path: 'inventory/reservations', component: InventoryReservationComponent, data: withCrumbs(permissionRequirementAll(P.inventory.read),
          { label: 'Inventory', link: '/inventory' }, { label: 'Reservations' }), canActivate: [permissionGuard]
      },
      {
        path: 'inventory/movements', component: StockMovementsComponent, data: withCrumbs(permissionRequirementAll(P.inventory.read),
          { label: 'Inventory', link: '/inventory' }, { label: 'Stock movements' }), canActivate: [permissionGuard]
      },

      // orders & returns
      { path: 'orders', component: OrderListComponent, data: withCrumbs(permissionRequirementAll(P.orders.read), { label: 'Orders' }), canActivate: [permissionGuard] },
      {
        path: 'orders/:orderId', component: OrderDetailComponent, data: withCrumbs(permissionRequirementAll(P.orders.read),
          { label: 'Orders', link: '/orders' }, { label: 'Order :orderId' }), canActivate: [permissionGuard]
      },
      {
        path: 'orders/:orderId/status', component: OrderStatusComponent, data: withCrumbs(permissionRequirementAll(P.orders.statusUpdate),
          { label: 'Orders', link: '/orders' }, { label: 'Order :orderId', link: '/orders/:orderId' }, { label: 'Update status' }), canActivate: [permissionGuard]
      },
      { path: 'returns', component: ReturnListComponent, data: withCrumbs(permissionRequirementAll(P.orders.returnsRead), { label: 'Returns' }), canActivate: [permissionGuard] },
      {
        path: 'returns/:returnId/status', component: ReturnStatusComponent, data: withCrumbs(permissionRequirementAll(P.orders.returnsUpdate),
          { label: 'Returns', link: '/returns' }, { label: 'Update status' }), canActivate: [permissionGuard]
      },
      {
        path: 'settings',
        data: withCrumbs(SETTINGS_ACCESS, { label: 'Settings' }),
        canActivate: [permissionGuard],
        loadComponent: () => import('./settings/settings-home.component').then(m => m.SettingsHomeComponent),
      },
      {
        path: 'settings/shipping-zones', component: ShippingZoneListComponent, data: withCrumbs(permissionRequirementAll(P.shipping.zones.read),
          { label: 'Settings', link: '/settings' }, { label: 'Shipping zones' }), canActivate: [permissionGuard]
      },
      {
        path: 'settings/coupons', component: CouponListComponent, data: withCrumbs(permissionRequirementAll(P.promotions.coupons.read),
          { label: 'Settings', link: '/settings' }, { label: 'Coupons' }), canActivate: [permissionGuard]
      },
      {
        path: 'settings/users', component: AdminUsersListComponent, data: withCrumbs(permissionRequirementAll(P.users.read),
          { label: 'Settings', link: '/settings' }, { label: 'Admin users' }), canActivate: [permissionGuard]
      },
      {
        path: 'settings/roles', component: AdminRolesListComponent, data: withCrumbs(permissionRequirementAll(P.roles.read),
          { label: 'Settings', link: '/settings' }, { label: 'Roles' }), canActivate: [permissionGuard]
      },

      { path: 'cms/pages', component: PageListComponent, data: withCrumbs(permissionRequirementAll(P.cms.pages.read), { label: 'CMS' }, { label: 'Pages' }), canActivate: [permissionGuard] },
      { path: 'cms/banners', component: BannerListComponent, data: withCrumbs(permissionRequirementAll(P.cms.banners.read), { label: 'CMS' }, { label: 'Banners' }), canActivate: [permissionGuard] },

      { path: 'reports/sales', component: SalesMetricsComponent, data: withCrumbs(permissionRequirementAll(P.analytics.read), { label: 'Reports' }, { label: 'Sales metrics' }), canActivate: [permissionGuard] },
      { path: 'reports/low-stock', component: LowStockIndicatorsComponent, data: withCrumbs(permissionRequirementAll(P.inventory.read), { label: 'Reports' }, { label: 'Low stock' }), canActivate: [permissionGuard] },
      {
        path: 'profile',
        data: withCrumbs(permissionRequirementAll(P.auth.read), { label: 'Profile' }),
        canActivate: [permissionGuard],
        loadComponent: () => import('./profile/profile.component').then(m => m.ProfileComponent),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
