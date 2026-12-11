[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/reference.md)

# Betelgeuze reference

| Command or skill | Purpose |
| --- | --- |
| `betelgeuze init DIRECTORY --name "Project name"` | Creates a project in a new directory |
| `betelgeuze status` | Shows its phase and open feedback count |
| `betelgeuze check` | Checks requirement IDs and scenario traceability in the FDD |
| `betelgeuze feedback import FILE` | Imports a feedback export |
| `betelgeuze feedback list` | Lists notes and recorded decisions |
| `bgx-start`, `bgx-design`, `bgx-build`, `bgx-review` | Guide the brief, design, prototype and review |

In a generated project, the brief lives in `docs/BRIEF.md`, the design in `docs/DESIGN.md`, the functional specification in `docs/FDD.md`, the scenarios in `qa/SCENARIOS.md` and project feedback under `.betelgeuze/feedback/`.

See the [full CLI syntax, feedback decisions and Make targets](../cli.md) and [repository development](../development.md).

Record a decision with `betelgeuze feedback resolve ID DECISION --reason "Reason"`. Replace `DECISION` with `applied`, `deferred`, or `declined`. For `applied`, add `--reference FR-ID` with an existing FDD requirement ID.
