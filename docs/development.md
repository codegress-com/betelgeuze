[Betelgeuze](../README.md) / [Documentation](README.md) / Development

# Develop Betelgeuze

Betelgeuze has three entry points. The CLI creates and tracks projects. The coding-agent skills guide work inside them. The generated starter serves the product preview and stores review notes in PocketBase.

<picture>
  <source media="(max-width: 600px)" srcset="images/architecture-mobile.svg">
  <img src="images/architecture.svg" alt="The source repository supplies the CLI, skills, and starter. The generated workspace brings together Next.js, PocketBase, the product specification, and acceptance scenarios." width="100%">
</picture>

## Repository layout

| Path | Responsibility |
| --- | --- |
| `bin/betelgeuze`, `betelgeuze/` | Portable Python CLI and project data contracts |
| `skills/bgx-*/SKILL.md` | Manually invoked coding-agent phases |
| `starter/` | The single generated Next.js, shadcn/ui and PocketBase template |
| `starter/pb_migrations/` | Versioned schema, field validation and collection access rules |
| `starter/pb_hooks/` | Local synthetic account and fixture provisioning |
| `tests/`, `starter/tests/` | CLI, documentation, browser and backend behavior checks |
| `docs/`, `policies/` | User instructions and repository governance |

Run `make doctor`, `make install` and `make verify` from the repository root. `make demo` serves the bundled starter. To verify the actual scaffold, run `bin/betelgeuze init ../starter-check --name "Starter check"`, then run its `make install` and `make verify`.

The CLI uses Python's standard library. The template pins npm dependencies and the PocketBase binary with platform-specific release checksums. The installer targets macOS and Linux on arm64 and amd64. CI runs on Ubuntu with Chromium. The portable workflow requires no API key or agent-specific integration. Skills are plain Markdown and control a project through its CLI, files, browser and development commands.

## Verification scope

`make verify` checks repository formatting, CLI behavior, documentation links, TypeScript, lint, a Next.js production build and real Chromium journeys against an isolated PocketBase instance. The browser suite covers sign-in, feedback validation and storage, reload, keyboard dialog behavior, mobile layout, triage, export and collection authorization. Add product-specific journeys as the generated prototype grows.

`make security-check` runs the npm advisory audit. `make license-check` inspects npm lockfile metadata, including optional and development packages, and flags terms outside the allowlist. Add `LICENSE_FLAGS=--all` to see the full inventory. Review flagged npm packages before redistribution. These commands do not inventory the native PocketBase binary or the browser runtime. PocketBase releases and maintenance information are published on its [upstream repository](https://ganigeorgiev.com/pocketbase/pocketbase).

For CI changes, pin GitHub Actions to commits and leave checkout credentials disabled. Follow the [contribution workflow](../CONTRIBUTING.md) and document skipped checks or operating limits in the PR.

[Documentation](README.md) · [Contributing](../CONTRIBUTING.md) · [Engineering policy](../policies/engineering.md)
