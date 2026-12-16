# Proposal

## Why

The admin API already exposes store-scoped customer search and support-context operations, but the Angular `/customers` route remains a placeholder. This prevents support staff from resolving order questions from customer profiles, addresses, and recent order context.

## What Changes

- Replace the customer placeholder with a read-only customer list and detail workflow.
- Add name, email, or phone search and paginated customer results using `GET /v1/admin/customers`.
- Add a customer detail route that loads `GET /v1/admin/customers/{customerId}` and presents permitted profile, address, and recent-order context.
- Enforce `customers.read` on navigation and all customer data requests.
- Reuse the shared admin list layout components and add focused UI/API tests for search, pagination, empty results, denied access, missing customers, loading, and API failures.

## Capabilities

### New Capabilities

- `admin-customer-management`: Read-only customer lookup and support context for authorized administrators.

### Modified Capabilities

None.

## Impact

- Admin: `customers.component.ts`, the Angular customers route, shared `PageHeader`/`ListToolbar` usage, the typed `AdminApiService`, and customer UI tests.
- API: Existing customer list/detail endpoints and OpenAPI contracts are reused; implementation verification may mark both operations implemented and may add integration tests.
- Security: No credential, password, OTP, or account-mutation behavior will be added.
- UX: The customer list SHALL follow the admin list page layout rule: breadcrumb, header row, search/filter bar, table.

## Non-goals

- Creating, editing, blocking, deleting, or otherwise mutating customer accounts.
- Resetting passwords or managing OTP credentials.
- Exposing customer authentication secrets or refresh tokens.
- Storefront account changes.
