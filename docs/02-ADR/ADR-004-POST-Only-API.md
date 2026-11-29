# ADR-004: POST-Only API Convention

## Status

Accepted

## Date

2026-09-18

## Context

Service Hub requires a consistent API contract across its backend modules and frontend clients.

The project will use a POST-only API convention rather than relying on different HTTP methods to represent different CRUD operations.

Under this convention, the HTTP method does not determine the business operation. The endpoint path identifies the operation, while request data is supplied through the request body.

For example:

POST /roles/list
POST /roles/detail
POST /roles/create
POST /roles/update
POST /roles/delete

An operation requiring an identifier receives that identifier through the request payload.

Example:

{
  "id": "role-uuid"
}

## Decision

All Service Hub application API endpoints will use HTTP `POST`.

The following methods will not be used for application API routes:

* GET
* PUT
* PATCH
* DELETE

Resource identifiers and other operation parameters must be supplied through request DTOs and request bodies rather than URL path parameters.

### Standard Endpoint Naming

CRUD-style operations should follow this pattern:

POST /resource/list
POST /resource/detail
POST /resource/create
POST /resource/update
POST /resource/delete

Domain-specific operations should use descriptive action names.

Examples:

POST /users/assign-role
POST /roles/assign-permission
POST /complaints/assign
POST /complaints/close
POST /reports/export

## Consequences

### Positive

* Consistent HTTP method across application APIs.
* Consistent request handling through DTOs.
* Operation parameters have a common request-body structure.
* Frontend API clients can follow a predictable calling convention.
* Business operations can be represented explicitly in endpoint names.
* Complex operations can accept structured request payloads without relying on path parameters.

### Negative

* The API does not follow conventional REST HTTP method semantics.
* HTTP caching behavior associated with GET requests is not used for application APIs.
* API consumers must understand the project's POST-only convention.
* Standard REST tooling may require additional documentation because CRUD operations are represented through POST endpoints.

## Alternatives Considered

### Conventional REST

GET    /roles
GET    /roles/:id
POST   /roles
PATCH  /roles/:id
DELETE /roles/:id

Rejected in favor of a single HTTP method convention.

### POST for mutations and GET for queries

GET  /roles
POST /roles/create
POST /roles/update
POST /roles/delete

Rejected because the project requires all application API operations to use POST.

## Scope

This ADR applies to all Service Hub application APIs, including:

* Authentication
* Users
* Roles
* Permissions
* Complaints
* Reports
* Future application modules

Infrastructure-specific endpoints or third-party integrations may follow their own protocols when required.