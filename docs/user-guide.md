[Betelgeuze](../README.md) / [Documentation](README.md) / Prototype workflow

# Prototype workflow

[Start a project](quickstart.md#start-your-own-prototype), then invoke these skills in your coding agent. The examples use Codex syntax.

The design skill includes a [visual direction library](../skills/bgx-design/references/visual-directions/index.md). Browse the screenshots for navigation and composition ideas, then adapt a direction to your product and brand. They are static references, not accessible or responsive implementations. The installer preserves existing local skill files and reference assets; use a fresh destination to install a new version alongside a customized installation.

![Brief leads to Design, Prototype, and Review. Review feedback can reopen the brief or design.](images/workflow.svg)

## Brief

Use `$bgx-start` to agree on the problem, who has it, and which journey the prototype should prove. In the work-order example, a dispatcher assigns an unassigned job to an available technician. Share existing terminology, rules, and source material. Confirm the scope in `docs/BRIEF.md` and check that the first `docs/FDD.md` reflects it.

Provide available logos, brand guidelines, type and color references, and the intended preview audience. The agent focuses its questions on missing decisions that materially affect the prototype.

## Design

Use `$bgx-design` to turn brand assets and approved references into representative screens. Compare directions when they change how a person finds information or completes the journey. Check narrow screens, keyboard operation, and states such as an empty queue. Record brand provenance, reference sources, shared components, responsive behavior, decisions, and visual evidence in `docs/DESIGN.md`.

## Prototype

Use `$bgx-build` to create the preview, update the FDD, and add acceptance scenarios in `qa/SCENARIOS.md`. Try the assignment flow, reload to check the saved result, and recover when a technician is unavailable. Use synthetic data. For simulated integrations, record what reviewers see and how the finished product should behave.

Run `make verify` for the starter's checks and add tests for the agreed journeys. Use `betelgeuze check` to validate traceability in the FDD.

## Review

Use `$bgx-review` to reconcile notes and update the preview, FDD, and affected scenarios together. Give reviewers the build revision and the journey to try. If a note changes the goal or design direction, return to that decision with the owner. Prepare the [implementation handoff](handoff.md) for the agreed revision.

[Customer reviews](review.md) · [Workflow specification](../.betelgeuze/specs/workflow.md)
