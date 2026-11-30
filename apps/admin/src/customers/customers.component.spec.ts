// @vitest-environment jsdom
import '@angular/compiler';
import { DestroyRef, Injector, runInInjectionContext } from '@angular/core';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { describe, expect, it } from 'vitest';
import { CustomersComponent } from './customers.component';
import { CustomerDetailComponent } from './customer-detail.component';
import type { AdminApiService } from '../core/api/admin-api.service';

const testInjector = Injector.create({
  providers: [{ provide: DestroyRef, useValue: { onDestroy: () => () => {} } }],
});
const create = <T>(factory: () => T): T => runInInjectionContext(testInjector, factory);

function mockApi(overrides: Partial<AdminApiService> = {}): AdminApiService {
  return {
    getCustomers: () => of({
      items: [],
      total: 0,
      page: 1,
      pageSize: 20,
    }),
    getCustomer: () => of({
      id: 'customer-1',
      status: 'active',
      createdAt: '2026-01-01T00:00:00.000Z',
      addresses: [],
      orders: [],
    }),
    ...overrides,
  } as unknown as AdminApiService;
}

describe('CustomersComponent', () => {
  it('loads a page and displays a returned customer', () => {
    const api = mockApi({
      getCustomers: () => of({
        items: [{
          id: 'customer-1',
          email: 'ada@example.com',
          phone: '+8801700000000',
          firstName: 'Ada',
          lastName: 'Lovelace',
          status: 'active',
          createdAt: '2026-01-01T00:00:00.000Z',
        }],
        total: 21,
        page: 1,
        pageSize: 20,
      }),
    });
    const component = create(() => new CustomersComponent(api));

    component.ngOnInit();

    expect(component.customers()).toHaveLength(1);
    expect(component.customerName(component.customers()[0])).toBe('Ada Lovelace');
    expect(component.totalPages).toBe(2);
  });

  it('shows an empty state and rejects searches shorter than two characters', () => {
    let requested: unknown;
    const api = mockApi({
      getCustomers: (query) => {
        requested = query;
        return of({ items: [], total: 0, page: 1, pageSize: 20 });
      },
    });
    const component = create(() => new CustomersComponent(api));

    component.search = 'a';
    component.submitSearch();
    expect(component.error()).toBe('Enter at least two characters to search.');

    component.search = 'Ada';
    component.submitSearch();
    expect(requested).toEqual({ page: 1, pageSize: 20, q: 'Ada' });
  });

  it('clears stale results when the API fails', () => {
    const api = mockApi({
      getCustomers: () => throwError(() => ({ error: { message: 'Customer service unavailable' } })),
    });
    const component = create(() => new CustomersComponent(api));

    component.customers.set([{
      id: 'stale',
      status: 'active',
      createdAt: '2026-01-01T00:00:00.000Z',
    }]);
    component.ngOnInit();

    expect(component.customers()).toEqual([]);
    expect(component.error()).toBe('Customer service unavailable');
  });
});

describe('CustomerDetailComponent', () => {
  it('loads detail and renders profile, address, and order context', () => {
    const api = mockApi({
      getCustomer: () => of({
        id: 'customer-1',
        email: 'ada@example.com',
        phone: '+8801700000000',
        firstName: 'Ada',
        lastName: 'Lovelace',
        status: 'active',
        createdAt: '2026-01-01T00:00:00.000Z',
        addresses: [{
          id: 'address-1',
          recipientName: 'Ada Lovelace',
          recipientPhone: '+8801700000000',
          addressLine1: '12 Test Road',
          district: 'Dhaka',
          division: 'Dhaka',
          countryCode: 'BD',
          isDefaultShipping: true,
          isDefaultBilling: true,
        }],
        orders: [{
          id: 'order-1',
          number: 'ORD-001',
          status: 'confirmed',
          total: 12500,
          createdAt: '2026-01-02T00:00:00.000Z',
        }],
      }),
    });
    const route = {
      paramMap: of(convertToParamMap({ customerId: 'customer-1' })),
    } as ActivatedRoute;
    const component = create(() => new CustomerDetailComponent(api, route));

    expect(component.loading()).toBe(false);
    expect(component.customer()?.id).toBe('customer-1');
    expect(component.customer()?.addresses).toHaveLength(1);
    expect(component.customer()?.orders).toHaveLength(1);
  });

  it('shows a not-found state for 404 responses', () => {
    const api = mockApi({
      getCustomer: () => throwError(() => ({ status: 404 })),
    });
    const route = {
      paramMap: of(convertToParamMap({ customerId: 'missing' })),
    } as ActivatedRoute;

    const component = create(() => new CustomerDetailComponent(api, route));

    expect(component.loading()).toBe(false);
    expect(component.notFound()).toBe(true);
    expect(component.customer()).toBeNull();
  });
});
