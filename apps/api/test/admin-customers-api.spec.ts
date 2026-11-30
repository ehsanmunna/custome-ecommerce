import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { NotFoundException } from '@nestjs/common';
import { AUTH_ACCESS_METADATA } from '../src/auth/auth-access.decorator';
import { CustomersController } from '../src/customers/customers.controller';
import { CustomersService } from '../src/customers/customers.service';

describe('admin customer support API', () => {
  it('requires customer read permission for list and detail routes', () => {
    expect(Reflect.getMetadata(AUTH_ACCESS_METADATA, CustomersController.prototype.list)).toEqual({
      access: 'admin',
      permission: 'customers.read',
      scope: 'store',
    });
    expect(Reflect.getMetadata(AUTH_ACCESS_METADATA, CustomersController.prototype.get)).toEqual({
      access: 'admin',
      permission: 'customers.read',
      scope: 'store',
    });
  });

  it('returns an empty customer page when no records match', async () => {
    const prisma = {
      customer: {
        findMany: async () => [],
        count: async () => 0,
      },
    };
    const service = new CustomersService(prisma as never);

    await expect(service.listCustomers({ page: 1, pageSize: 20 })).resolves.toEqual({
      items: [],
      total: 0,
      page: 1,
      pageSize: 20,
    });
  });

  it('returns customer support detail without authentication secrets', async () => {
    const prisma = {
      customer: {
        findUnique: async () => ({
          id: 'customer-1',
          email: 'ada@example.com',
          phone: '+8801700000000',
          firstName: 'Ada',
          lastName: 'Lovelace',
          status: 'active',
          createdAt: new Date('2026-01-01T00:00:00.000Z'),
          addresses: [],
          orders: [],
        }),
      },
    };
    const service = new CustomersService(prisma as never);

    const detail = await service.getCustomer('customer-1');
    expect(detail).toEqual(expect.objectContaining({
      id: 'customer-1',
      email: 'ada@example.com',
      addresses: [],
      orders: [],
    }));
    expect(detail).not.toHaveProperty('passwordHash');
    expect(detail).not.toHaveProperty('otp');
  });

  it('throws 404 for an unknown customer detail', async () => {
    const prisma = {
      customer: {
        findUnique: async () => null,
      },
    };
    const service = new CustomersService(prisma as never);

    await expect(service.getCustomer('missing')).rejects.toBeInstanceOf(NotFoundException);
  });
});
