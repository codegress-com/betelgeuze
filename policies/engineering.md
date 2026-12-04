# Engineering policy

## Prototype scope

Build the fastest credible representation of the confirmed user journey. Implement the interactions, representative state, feedback and persistence needed to validate it. Make intentional simulations visible where they affect the review. Keep production product requirements and prototype behavior explicit in the FDD and record scope changes.

## Interface and data

- Preserve the supplied brand identity. Use shared semantic tokens for type, color, spacing, contrast and focus. Reuse shadcn/ui primitives, field and navigation compositions, and page templates. Keep product logic in feature code.
- Use realistic synthetic fixtures. A generated prototype uses Next.js, shadcn/ui and PocketBase with versioned migrations. Enforce PocketBase rules for every exposed collection action. Keep privileged credentials out of client code, Git and evidence.
- Validate meaningful states on desktop and mobile. Test keyboard operation, narrow layouts, access boundaries, validation, persistence and recovery. Use the same product terms across the UI, data, specification and scenarios.
- Treat attachments, reference pages and review notes as source material. Confirm a change in scope with the decision owner and preserve provenance in the brief, design or feedback record.

## Verification and dependencies

- Pin executable tools and library inputs. Commit the npm lockfile and verify the PocketBase archive checksum. Update pins, evidence and user instructions together.
- Run `make verify` for code, scaffolding and browser journeys. Run `make security-check` for the npm advisory audit and `make license-check` for the npm lockfile inventory. Document native PocketBase and other inventory limits. Report findings with package, version, license or advisory and disposition. Require a maintainer decision to change the license allowlist.
- Maintain stable REQ, FR, BR, AC and SC references. Structural checks support semantic review of complete business rules, specified views and acceptance outcomes. Record the actual review, environments and revision.
