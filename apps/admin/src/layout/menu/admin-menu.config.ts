import {
  ADMIN_PERMISSIONS,
  permissionRequirementAll,
  permissionRequirementAny,
  type PermissionRequirement,
} from '../../core/auth/admin-permissions';

export interface AdminMenuItem extends PermissionRequirement {
  id: string;
  labelKey: string;
  icon: string;
  routerLink: string;
  children?: readonly AdminMenuItem[];
}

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

export const ADMIN_MENU: readonly AdminMenuItem[] = [
  {
    id: 'dashboard',
    labelKey: 'menu.dashboard',
    icon: '',
    routerLink: '/dashboard',
    ...DASHBOARD_ACCESS,
  },
  {
    id: 'products',
    labelKey: 'menu.products',
    icon: '',
    routerLink: '/products',
    ...permissionRequirementAll(P.catalog.products.read),
    children: [
      {
        id: 'categories',
        labelKey: 'menu.categories',
        icon: '',
        routerLink: '/categories',
        ...permissionRequirementAll(P.catalog.categories.read),
      },
      {
        id: 'brands',
        labelKey: 'menu.brands',
        icon: '',
        routerLink: '/brands',
        ...permissionRequirementAll(P.catalog.brands.read),
      },
      {
        id: 'attributes',
        labelKey: 'menu.attributes',
        icon: '',
        routerLink: '/attributes',
        ...permissionRequirementAll(P.catalog.categories.read),
      },
      {
        id: 'media',
        labelKey: 'menu.media',
        icon: '',
        routerLink: '/media',
        ...permissionRequirementAll(P.imageStorage.read),
      },
    ],
  },
  {
    id: 'orders',
    labelKey: 'menu.orders',
    icon: '',
    routerLink: '/orders',
    ...permissionRequirementAll(P.orders.read),
    children: [
      {
        id: 'returns',
        labelKey: 'menu.returns',
        icon: '',
        routerLink: '/returns',
        ...permissionRequirementAll(P.orders.returnsRead),
      },
    ],
  },
  {
    id: 'customers',
    labelKey: 'menu.customers',
    icon: '',
    routerLink: '/customers',
    ...permissionRequirementAll(P.customers.read),
  },
  {
    id: 'inventory',
    labelKey: 'menu.inventory',
    icon: '',
    routerLink: '/inventory',
    ...permissionRequirementAll(P.inventory.read),
    children: [
      {
        id: 'adjust-stock',
        labelKey: 'menu.adjustStock',
        icon: '',
        routerLink: '/inventory/adjust',
        ...permissionRequirementAll(P.inventory.adjust),
      },
      {
        id: 'reservations',
        labelKey: 'menu.reservations',
        icon: '',
        routerLink: '/inventory/reservations',
        ...permissionRequirementAll(P.inventory.read),
      },
      {
        id: 'stock-movements',
        labelKey: 'menu.stockMovements',
        icon: '',
        routerLink: '/inventory/movements',
        ...permissionRequirementAll(P.inventory.read),
      },
    ],
  },
  {
    id: 'settings',
    labelKey: 'menu.settings',
    icon: '',
    routerLink: '/settings',
    ...SETTINGS_ACCESS,
    children: [
      {
        id: 'shipping-zones',
        labelKey: 'menu.shippingZones',
        icon: '',
        routerLink: '/settings/shipping-zones',
        ...permissionRequirementAll(P.shipping.zones.read),
      },
      {
        id: 'coupons',
        labelKey: 'menu.coupons',
        icon: '',
        routerLink: '/settings/coupons',
        ...permissionRequirementAll(P.promotions.coupons.read),
      },
      {
        id: 'users',
        labelKey: 'menu.users',
        icon: '',
        routerLink: '/settings/users',
        ...permissionRequirementAll(P.users.read),
      },
      {
        id: 'roles',
        labelKey: 'menu.roles',
        icon: '',
        routerLink: '/settings/roles',
        ...permissionRequirementAll(P.roles.read),
      },
      {
        id: 'cms-pages',
        labelKey: 'menu.cmsPages',
        icon: '',
        routerLink: '/cms/pages',
        ...permissionRequirementAll(P.cms.pages.read),
      },
      {
        id: 'cms-banners',
        labelKey: 'menu.cmsBanners',
        icon: '',
        routerLink: '/cms/banners',
        ...permissionRequirementAll(P.cms.banners.read),
      },
      {
        id: 'sales-report',
        labelKey: 'menu.salesReport',
        icon: '',
        routerLink: '/reports/sales',
        ...permissionRequirementAll(P.analytics.read),
      },
      {
        id: 'low-stock-report',
        labelKey: 'menu.lowStockReport',
        icon: '',
        routerLink: '/reports/low-stock',
        ...permissionRequirementAll(P.inventory.read),
      },
    ],
  },
];
