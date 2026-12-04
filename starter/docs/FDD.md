# Functional design document

## Scope and terminology

Define the product goals, actors, product boundaries, key terms, assumptions and sources. Link the brief and the selected visual design. Identify unresolved decisions that would change implementation.

## Roles and permissions

Use a role-by-action matrix with conditions, ownership and record scope. Describe allowed and denied behavior at entry, route, action and data boundaries. Define evidence and recovery for denied access and session expiry.

## Workflows and view specifications

Create functional requirements under headings such as `### FR-001 Describe the system behavior`. Give each route, screen, dialog and meaningful variant a purpose, entry conditions, roles, data sources and dependencies. For each field state its label, type, allowed values, format, default, required/read-only status and validation. Describe every action with its trigger, state transition, observable response, stored effect, navigation, focus and error/recovery behavior. Cover loading, empty, partial, denied, error and success states, responsive layouts, keyboard use and locales as applicable.

## Data and business rules

Describe entities and identifiers, field constraints, units, timezones, relationships and cardinality, ownership, retention and lifecycle. For each business rule use a heading such as `### BR-001 Describe the invariant`. Explain trigger, prerequisites, inputs, formula or decision table, resulting changes, retries, exceptions and examples. State concurrency and ordering rules where they affect behavior.

## Integrations and operating requirements

Define data directions and field mappings, triggers, required access, timeouts, retries, failure handling and audit or notification effects. Describe the required accessibility, privacy, localization, performance and availability behavior where it affects the product. Record constraints on migration and existing data if applicable.

## Prototype treatment and product behavior

For each simulated or excluded behavior, describe the preview behavior and how reviewers recognize it, then specify the intended product behavior and any pending implementation decision.

## Acceptance criteria

Use headings such as `### AC-001 Describe the observable outcome`. Specify the preconditions, action and expected state/UI/data/result. Include important negative cases, boundaries and persistence. Reference scenarios in [the scenario log](../qa/SCENARIOS.md).

## Traceability

Replace the commented example with actual rows. Use comma-separated IDs in a cell and an em dash where a business rule is inapplicable. Define every ID in its document.

| Requirement | Function | Business rule | Acceptance | Scenario |
| --- | --- | --- | --- | --- |
<!-- | REQ-001 | FR-001 | BR-001 | AC-001 | SC-001 | -->

## Implementation decisions and open issues

List implementation-significant decisions, their authority, and dependency order where useful. Record who decides unresolved questions and their impact on readiness. Add numbered downstream work packages if the receiving team wants them.
