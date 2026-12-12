[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/reference.md)

# Betelgeuze reference

## Chat skills

In Codex, put `$` before the skill name. In Claude Code, put `/` before it. Other compatible assistants use their own skill picker or syntax.

| Skill | Purpose |
| --- | --- |
| `bgx-start` | Agree on the brief and first functional specification. |
| `bgx-design` | Explore visual directions and test the layout for the main journey. |
| `bgx-build` | Build the prototype and update the specification and scenario evidence. |
| `bgx-review` | Collect and resolve feedback, verify a revision, and hand off the FDD. |

## Terminal commands

Run project commands from a generated prototype or one of its subfolders. `betelgeuze COMMAND --help` and `betelgeuze feedback ACTION --help` show options.

| Command | Purpose |
| --- | --- |
| `betelgeuze -h` / `betelgeuze --help`, `betelgeuze --version` | Show help or the installed version. |
| `betelgeuze init DIRECTORY --name "Project name"` | Scaffold a new directory in phase `brief`. |
| `betelgeuze install-skills DIRECTORY` | Install the four skills without overwriting existing copies. |
| `betelgeuze status` | Show the current phase and number of open notes. |
| `betelgeuze phase PHASE` | Record `brief`, `design`, `prototype`, or `review`. |
| `betelgeuze check` | Check the structure and traceability of the brief, FDD, and scenarios. |
| `betelgeuze feedback add MESSAGE --route PATH --revision REVISION` | Add a note. Use a route such as `/orders` and the revision reviewed. |
| `betelgeuze feedback import FILE` | Load a version 1 JSON export from the preview. |
| `betelgeuze feedback list [--json]` | List notes and their decisions. Use JSON for automation. |
| `betelgeuze feedback resolve ID DECISION --reason REASON [--reference FR-ID]` | Record `applied`, `deferred`, or `declined`. For `applied`, supply an existing FDD requirement ID. |

In a generated project, the brief lives in `docs/BRIEF.md`, the design in `docs/DESIGN.md`, the functional specification in `docs/FDD.md`, the scenarios in `qa/SCENARIOS.md` and project feedback under `.betelgeuze/feedback/`.

## Make

| Make target | Purpose |
| --- | --- |
| `make help`, `make doctor`, `make docs` | Display help, check tools, or run the documentation tests. Available in the Betelgeuze source checkout. |
| `make install` | Install npm dependencies and the pinned PocketBase binary. |
| `make run`, `make demo` | Start a local preview with an empty feedback queue or a demo with synthetic data. |
| `make build`, `make lint`, `make test` | Build the starter, check lint and types, or run tests. |
| `make verify` | Run lint, build and tests. The source checkout also runs CLI and documentation checks. |
| `make security-check`, `make license-check` | Check npm advisories or scan licenses from the npm lockfile. |

For a different local port, use `make run WEB_PORT=3100 DB_PORT=8191`. The same variables work with `make demo`. Use `make license-check LICENSE_FLAGS=--all` to print the complete npm license inventory.

From the prototype folder you can also run the package scripts `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck`, and `npm test`. Use `make run` to start the preview and PocketBase together.

[Development documentation](../development.md)
