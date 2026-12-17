export const CRUMBS_KEY = 'breadcrumbs';

export interface Crumb {
  label: string;
  link?: string; // may contain :params, e.g. '/orders/:orderId'
}

export const withCrumbs = <T extends object>(data: T, ...crumbs: Crumb[]) => ({
  ...data,
  [CRUMBS_KEY]: crumbs,
});