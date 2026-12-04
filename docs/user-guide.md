[Betelgeuze](../README.md) / [Documentation](README.md) / Prototype workflow

# Prototype workflow

Use this guide once you have [started a project](quickstart.md#start-your-own-prototype). Each skill prepares an artifact you can review with the agent. Use the same project and update those artifacts when a later decision changes the scope.

<picture>
  <source media="(max-width: 600px)" srcset="images/workflow-mobile.svg">
  <img src="images/workflow.svg" alt="Brief, Design, Prototype, and Review form a loop. Review feedback can reopen an earlier decision." width="100%">
</picture>

| Invoke in Codex | What you decide with the agent | Where to see the result |
| --- | --- | --- |
| `$bgx-start` | What problem to solve and which journey will demonstrate the outcome | `docs/BRIEF.md` and the first `docs/FDD.md` |
| `$bgx-design` | Which identity, layout, and interaction direction to use | `docs/DESIGN.md` and representative renders |
| `$bgx-build` | Which behavior to implement and which to simulate for this review | Interactive preview, detailed FDD, and `qa/SCENARIOS.md` |
| `$bgx-review` | Which notes to apply, defer, or decline | Recorded dispositions, revised preview, specification, and evidence |

## Brief — agree on what the prototype should prove

Describe the user, their current problem, and one concrete action they should be able to complete. For the work-order example, show how a dispatcher takes one unassigned job and assigns an available technician. Decide which actors, outcomes, and exceptions belong in the first review. Give the agent the context it can reuse, such as a sample form, current terminology, or a source for the business rules. Confirm the brief before moving into design.

## Design — choose a direction you can review

Share logos, typography, brand colors, brand guidelines, and the actual audience for the prototype. Ask to see representative screens with realistic content at a reviewable size. Compare alternatives when they change how a person finds information or completes the journey. Record how the chosen direction handles narrow screens, keyboard use, and meaningful states such as an empty queue or unavailable technician. Record the source of the brand and references, the shared page and component patterns, and the visual evidence in `docs/DESIGN.md`. The generated prototype uses your project's brand.

## Prototype — try the agreed journey

Open the preview and complete the journey as a user would. For an assignment flow, check the change in status, the result after reload, and recovery when the technician is unavailable. Use realistic synthetic fixtures. For each simulated integration, check what the reviewer can see and verify that the FDD describes the intended product behavior separately.

Use `make verify` for the starter's checks and add project-specific scenarios for your own journeys. Run `betelgeuze check` to validate the links between requirements and acceptance coverage.

## Review — turn notes into decisions

Give reviewers the revision and the journey to try. Follow [Customer reviews](review.md) to collect and reconcile notes. Ask the agent to update the prototype, FDD, and relevant scenarios together. If a note changes the goal or visual direction, return to that decision with the owner before building the change.

Use [Implementation handoff](handoff.md) when the preview and the specification describe the same agreed revision.

[← Quickstart](quickstart.md) · [Customer reviews →](review.md)
