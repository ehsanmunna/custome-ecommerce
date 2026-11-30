# Design

## Context

The NestJS API already registers `CustomersController` and `CustomersService`, exposes paginated list and detail operations under `/v1/admin/customers`, and requires `customers.read`. The OpenAPI document and SDK types already contain `AdminCustomer`, `AdminCustomerDetail`, and `AdminCustomerPage`. The Angular route and menu exist, but `CustomersComponent` is a static placeholder.

## Goals / Non-Goals

**Goals:**

- Replace the placeholder with a typed, permission-gated customer support page.
- Add a nested customer detail route without introducing account mutation operations.
- Preserve cancellation and teardown behavior by using Angular Observables and `takeUntilDestroyed`.

**Non-Goals:**

- API endpoint implementation is not the primary work; existing endpoints are reused.
- No customer mutation, credential reset, OTP, or authentication data is surfaced.
- No redesign of global admin navigation or theming.

## Decisions

- **Reuse `AdminApiService` for typed customer reads.** Add `getCustomer(customerId)` to its existing list method while retaining SDK-derived request and response types. This keeps authentication, base URL, and parameter encoding consistent.
- **Use a list/detail route pair.** Keep `/customers` as the list route and add `/customers/:customerId` for support context. The detail route is excluded from menu entries and inherits `customers.read` protection.
- **Compose list layout from shared components.** Use `PageHeader` and `ListToolbar` for the required breadcrumb, header, search, and table block order.
- **Render only support fields.** Use the existing `AdminCustomerDetail` shape for profile, address, and order summaries. Do not extend the UI to fields or operations outside that contract.
- **Use Observable lifecycle patterns.** Search, pagination, and detail loads use subscriptions with `takeUntilDestroyed`; loading and error signals are updated from stream completion/error callbacks.
- **Keep the placeholder as a replacement, not a parallel implementation.** The existing `CustomersComponent` becomes the list implementation and a separate detail component is added only if needed for route composition.

## Risks / Trade-offs

- **Search query validation can produce 400 responses.** The UI will require at least two characters and surface API validation errors without stale results.
- **Detail route IDs may be invalid or missing.** UUID and not-found cases will use explicit error/not-found states.
- **A customer can have no addresses or orders.** The detail view will render explicit empty sections rather than hiding unavailable context.
- **Public API implementation status may lag UI.** Contract verification and integration tests will confirm the existing operations and mark them implemented only after evidence passes.

## Migration Plan

This is an additive UI replacement. Deploy the admin bundle and API together or after confirming both customer operations exist. Rollback consists of restoring the prior placeholder route and menu entry; no database migration or persistent UI state is introduced.
