# Tasks

## 1. Typed customer API access

- [x] 1.1 Add `AdminCustomerDetail` and `getCustomer(customerId)` typings/methods to `AdminApiService`, then verify `pnpm --filter admin typecheck` accepts the SDK-derived responses.
- [x] 1.2 Add API integration coverage for customer list and detail success, empty, 404, and `customers.read` denial cases, and verify the focused API tests pass.
- [x] 1.3 Update the contract implementation marker only after both customer operations are verified, then run `pnpm contract:check` and `pnpm --filter api-sdk generate:check`.

## 2. Customer list implementation

- [x] 2.1 Replace `customers.component.ts` placeholder markup with a searchable paginated customer table using `PageHeader` and `ListToolbar`; verify the block order breadcrumb, header, search toolbar, table.
- [x] 2.2 Load customer pages through `AdminApiService.getCustomers`, enforce the two-character search minimum, and use `takeUntilDestroyed`; verify search and pagination unit tests.
- [x] 2.3 Render loading, empty, stale-free error, and returned-result states; verify component tests cover success, no matches, and API failures.
- [x] 2.4 Link each customer row to `/customers/:customerId` and verify the route opens from the list and remains protected by `customers.read`.

## 3. Customer detail implementation

- [x] 3.1 Add a dedicated customer detail component and `/customers/:customerId` route with `customers.read` guarding; verify route and permission tests.
- [x] 3.2 Load detail data with `AdminApiService.getCustomer`, using `takeUntilDestroyed` and explicit loading/error/not-found signals; verify success, 404, denied, and network-failure tests.
- [x] 3.3 Render permitted profile fields, address cards, and up to ten recent order summaries with empty states; verify no password, OTP, token, credential, or mutation controls appear.
- [x] 3.4 Add a back link to `/customers` and verify the shell menu remains active on the customer area for list and detail routes.

## 4. Verification

- [x] 4.1 Run `pnpm --filter admin test src/customers src/app.routes.spec.ts src/permission-matrix.spec.ts` and verify the customer UI and permission suites pass.
- [ ] 4.2 Run `pnpm --filter api test` and the focused customer integration/contract tests; verify all pass without exposing authentication secrets.
- [x] 4.3 Run `pnpm --filter admin typecheck`, `pnpm --filter admin lint`, and `pnpm --filter admin build:app`; verify all commands pass and the build has no new error.
- [ ] 4.4 Smoke-test `/customers` and `/customers/:customerId` with authorized and denied operators, including search, pagination, empty results, 404, and API failure states.

## Workflow follow-up

- Archive the change after the project's review requirements are satisfied.
- Verify the archived result.
