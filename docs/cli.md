[Betelgeuze](../README.md) / [Documentation](README.md) / CLI reference

# CLI reference

[English product reference](en/reference.md) · [Česká reference](cs/reference.md)

Run `betelgeuze --help` or `betelgeuze COMMAND --help` for the installed version's options. The CLI uses the starter and skills in the checkout that supplied its `bin/` directory.

## Set up a workspace

| Command | Behavior |
| --- | --- |
| `betelgeuze --version` | Shows the CLI version. |
| `betelgeuze install-skills DIRECTORY` | Installs the four agent skills. Identical copies are reported as already installed. Customized copies are preserved. |
| `betelgeuze init DIRECTORY --name "Project name"` | Creates a project in a new directory with phase `brief`. The recipient gets the source, specification templates, and review workspace. |

## Work in a prototype

Run these commands from the generated project or one of its subdirectories. Betelgeuze locates `.betelgeuze/project.json` in the nearest parent project.

| Command | Behavior |
| --- | --- |
| `betelgeuze status` | Shows the project name, phase, and number of open feedback records. |
| `betelgeuze phase PHASE` | Sets the phase marker. Choose `brief`, `design`, `prototype`, or `review`. Use the artifacts and evidence to assess whether a phase is complete. |
| `betelgeuze check` | Verifies defined requirement, rule, acceptance, and scenario IDs and their coverage in the FDD traceability table. Returns exit code 1 when structural checks fail. |
| `betelgeuze feedback add MESSAGE --route PATH --revision REVISION` | Adds a note and prints its ID. Quote the message if it contains spaces. Use a path starting with one slash, such as `/orders`. |
| `betelgeuze feedback import FILE` | Imports a version 1 JSON export from the preview and reports imported and preserved records. |
| `betelgeuze feedback list [--json]` | Shows notes and any recorded decisions. Pass `--json` for structured output. |
| `betelgeuze feedback resolve ID DECISION --reason REASON [--reference FR-ID]` | Records `applied`, `deferred`, or `declined`. A defined FDD functional requirement is required for `applied`. |

Project feedback is stored under `.betelgeuze/feedback/`. See the [review walkthrough](review.md#reconcile-a-review-round) for concrete commands and [handoff](handoff.md#worked-example--keep-a-review-note-after-reload) for a traceability example.

## Make targets

| Target | Where to run it | Purpose |
| --- | --- | --- |
| `make doctor` | Betelgeuze checkout | Checks the local toolchain. |
| `make install` | Checkout or generated project | Installs npm dependencies and the pinned PocketBase binary. |
| `make demo` | Checkout or generated project | Runs the loopback example with synthetic feedback. |
| `make run` | Checkout or generated project | Runs a loopback preview with separate, initially empty feedback data. |
| `make verify` | Checkout or generated project | Runs the applicable lint, build, and browser checks. The checkout also runs CLI and documentation tests. |

[Documentation](README.md) · [Troubleshooting](quickstart.md#troubleshooting)
