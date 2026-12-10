---
name: bgx-build
description: Build the selected Betelgeuze journeys with Next.js, shadcn/ui, and PocketBase while synchronizing the functional specification and scenario evidence.
---

1. Read the project's `AGENTS.md`, brief, selected design, FDD, and scenario log. Apply the visual and responsive rules in `bgx-design` to each implemented view. Use the existing Next.js App Router, shadcn/ui primitive layer, and PocketBase migrations and access rules. Keep feature rules above shared UI boundaries and give repeated patterns one reusable composition.
2. Record `betelgeuze phase prototype`. Implement the main journey before filling out secondary states. Use deterministic synthetic records. Label meaningful simulations in context, give them observable outcomes, and document the intended production behavior. Build real navigation, feedback, validation, state changes and persistence where needed to test the hypothesis. Enforce access constraints at the data boundary.
3. Update the FDD as each slice changes. Specify each role, field, transition, rule, validation, responsive and accessibility behavior, persistence, integration and failure path needed for independent implementation. Tie source requirements to functional requirements, applicable business rules, acceptance criteria, and scenarios with stable IDs.
4. Run relevant journeys and regressions at desktop and mobile widths. Check invalid actions, reload, keyboard, errors and recovery. Update scenarios and evidence with the actual results and revision. Run `betelgeuze check` to validate traceability and `make verify` for the starter checks. Record gaps explicitly.
5. Present the running preview and affected specification links. Continue with `bgx-review` for review and iteration.
