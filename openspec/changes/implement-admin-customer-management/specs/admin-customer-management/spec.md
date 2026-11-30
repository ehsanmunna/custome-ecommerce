# Spec Delta

## Purpose

Provides authorized store operators with read-only customer lookup and support context for resolving customer or order questions through the admin dashboard.

## ADDED Requirements

### Requirement: Customer list search
The dashboard SHALL let an operator with `customers.read` search and page through store customer records using the existing customer support API.

#### Scenario: List customer block order
- **WHEN** an authorized operator opens the customer management page
- **THEN** the page displays a breadcrumb, header row, search toolbar, and customer table in that order

#### Scenario: Search for a customer
- **WHEN** the operator submits a name, email, or phone query containing at least two characters
- **THEN** the dashboard sends the query to the customer API and displays only matching records from the returned page

#### Scenario: Change result page
- **WHEN** the operator requests another result page
- **THEN** the dashboard loads the selected page and preserves the active search query

#### Scenario: No matching customer
- **WHEN** the customer API returns an empty result set
- **THEN** the dashboard displays an explicit empty state without unrelated customer records

#### Scenario: Customer data fails to load
- **WHEN** the customer API reports a validation, authorization, network, or server error
- **THEN** the dashboard displays an error state and does not show stale or fabricated customer data

### Requirement: Customer support detail
The dashboard SHALL provide a read-only detail route for permitted customer profile, address, and recent-order context.

#### Scenario: Open customer detail
- **WHEN** an authorized operator selects a customer
- **THEN** the dashboard loads and shows that customer's permitted profile, addresses, and recent order summaries

#### Scenario: Customer is missing
- **WHEN** the detail API reports that the customer does not exist
- **THEN** the dashboard displays a not-found state and remains in the authorized admin shell

#### Scenario: Customer detail fails
- **WHEN** the detail request is denied or fails
- **THEN** the dashboard displays an error state without partial or credential-related data

### Requirement: Customer permission enforcement
Customer routes and data SHALL require `customers.read`.

#### Scenario: Authorized operator
- **WHEN** an operator has `customers.read`
- **THEN** the customer list and detail routes are available

#### Scenario: Unauthorized operator
- **WHEN** an operator lacks `customers.read`
- **THEN** navigation hides customer management and route activation redirects to the forbidden state

### Requirement: Customer data privacy
The customer support workflow SHALL remain read-only and SHALL exclude authentication secrets.

#### Scenario: View support data
- **WHEN** a customer record is rendered
- **THEN** the dashboard shows only profile, address, status, and permitted order summary fields

#### Scenario: Credential mutation attempt
- **WHEN** an operator views the customer support workflow
- **THEN** no password, OTP, token, reset, edit, block, or delete action is offered
