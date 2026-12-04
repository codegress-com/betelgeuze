[Betelgeuze](../README.md) / [Documentation](README.md) / Implementation handoff

# Hand off an implementation-ready specification

Deliver the reviewed prototype, FDD, and acceptance evidence at the same revision. The receiving team should be able to identify who does what, under which rules, what data changes, and how to verify the result.

## Assemble the handoff

| Artifact | What the receiving team needs |
| --- | --- |
| `docs/BRIEF.md` | The agreed business outcome, audience, scope, and stable `REQ` IDs. |
| `docs/DESIGN.md` | The selected design, brand sources, screen references, and responsive decisions. |
| `docs/FDD.md` | Roles and permissions, routes and screens, field definitions, data lifecycle, integrations, business rules, error and recovery behavior, and observable acceptance criteria. |
| `qa/SCENARIOS.md` | Preconditions, actors, steps, expected outcomes, revision, execution result, and evidence for the agreed journeys. |
| Reviewed build and open decisions | The preview link and revision, simulated behaviors, outstanding decisions and their owners, and known gaps in evidence. |

The [FDD template](../starter/docs/FDD.md) provides the document structure. For any behavior simulated in the preview, specify both what a reviewer can do now and how the implementation should behave. Separate unresolved choices from approved decisions so the receiving team knows what still needs agreement.

## Worked example — keep a review note after reload

The examples below model one behavior from the shipped review workspace. Each heading belongs in the indicated file. This is one slice of an FDD.

**In `docs/BRIEF.md`**

### REQ-001 Report a problem on the screen where it happened

An invited reviewer needs to point the maintainer to a specific screen and preview revision. The note must be available when the reviewer returns to the feedback queue.

**In `docs/FDD.md`**

### FR-001 Submit a route-specific review note

On `/feedback`, a signed-in reviewer selects **Add feedback**. The dialog requires a note of 1–2,000 characters containing non-whitespace text and a relative path of up to 200 characters. The path starts with a single slash. The optional `path` query parameter can prefill the field. The preview supplies the revision from its build configuration.

On success PocketBase stores the note as **New**, the dialog closes, and the queue shows the newly submitted note and its revision. If the path is invalid, the dialog remains open, displays an error, and lets the reviewer correct and resubmit it.

### BR-001 Preserve the original context

Once saved, a note's message, path, and revision remain fixed for review workspace users. The maintainer can mark it reviewed and reopen it. Signed-in verified members of the same workspace can view it.

### AC-001 Persist a valid note and recover from an invalid path

Given an invited reviewer on a preview with revision `local`, submitting a full URL shows a validation error. After correcting the route to `/orders`, the reviewer sees a success message. After reloading, the queue shows the note with `/orders`, **Revision local**, and **New**.

**In `qa/SCENARIOS.md`**

### SC-001 Submit, correct, and reload a note

Start at `/feedback?path=%2Forders` with a verified reviewer in the demo. Sign in, open **Add feedback**, and confirm the path is prefilled. Enter a note, set the path to `https://example.test/orders`, and submit. Confirm the validation error. Change the path to `/orders`, submit, reload, and confirm the note's path, revision, and status. See the [Playwright scenario](../starter/tests/review.spec.ts) for the automated coverage.

**Under `## Traceability` in `docs/FDD.md`**

| Requirement | Function | Business rule | Acceptance | Scenario |
| --- | --- | --- | --- | --- |
| REQ-001 | FR-001 | BR-001 | AC-001 | SC-001 |

## Verify the handoff

Run `betelgeuze check` inside the project. It checks defined IDs and their coverage in the traceability table. Run the linked scenarios on the agreed preview revision and review the FDD with the person who owns the product decisions. Record the actual results, unresolved questions, and any behavior that still needs a decision or test.

[← Customer reviews](review.md) · [CLI reference →](cli.md)
