[Betelgeuze](../README.md) / [Documentation](README.md) / Development

# Develop Betelgeuze

Betelgeuze has three entry points. The CLI creates and tracks projects. The coding-agent skills guide work inside them. The generated starter serves the product preview and stores review notes in PocketBase.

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

## Package installation

The repository root is an npm package containing the Python CLI, skills, policies and starter. Install a release branch directly with `npm install --global github:codegress-com/betelgeuze`. The command still requires Python 3.9 or later. No npm registry release is required for this GitHub installation. Git must be authenticated for access to the private repository.

With pnpm, use `pnpm add --global github:codegress-com/betelgeuze`. Yarn Classic can use `yarn global add git+https://github.com/codegress-com/betelgeuze.git`. Ensure the package manager's global executable directory is on your PATH. Bun can install a locally packed npm archive; its direct GitHub archive download did not have access to the private repository when tested.

Use `npm pack` to inspect and test the distribution. npm omits `.gitignore` from packages, so `starter/gitignore.template` must match `starter/.gitignore`; project initialization restores the file from the template when needed. Test a packed installation with a temporary npm prefix and initialize a project outside the repository. Publishing a registry release additionally requires ownership of the npm scope.

## Verification scope

`make verify` checks repository formatting, CLI behavior, documentation links, TypeScript, lint, a Next.js production build and real Chromium journeys against an isolated PocketBase instance. The browser suite covers sign-in, feedback validation and storage, reload, keyboard dialog behavior, mobile layout, triage, export and collection authorization. Add product-specific journeys as the generated prototype grows.

`make security-check` runs the npm advisory audit. `make license-check` inspects npm lockfile metadata, including optional and development packages, and flags terms outside the allowlist. Add `LICENSE_FLAGS=--all` to see the full inventory. Review flagged npm packages before redistribution. These commands do not inventory the native PocketBase binary or the browser runtime. PocketBase releases and maintenance information are published on its [upstream repository](https://ganigeorgiev.com/pocketbase/pocketbase).

For CI changes, pin GitHub Actions to commits and leave checkout credentials disabled. Follow the [contribution workflow](../CONTRIBUTING.md) and document skipped checks or operating limits in the PR.

## Publish to npm

This process publishes `@codegress/betelgeuze` to the public npm registry. The GitHub repository is private. Only files included in the npm archive are distributed.

### First release

1. Sign in with an npm account that can publish under `@codegress` and has two-factor authentication enabled. Run `npm login --registry https://registry.npmjs.org/` from the workstation.
2. Check out the exact version on `main`. Run the repository checks and `npm pack --dry-run --ignore-scripts`. Review the archive contents before the first publication.
3. Publish the initial version with `npm publish --access public --ignore-scripts`. This creates the package settings where you can configure a trusted publisher.
4. In the npm package settings under **Trusted publishing**, add GitHub Actions. Use organization `codegress-com`, repository `betelgeuze`, and workflow filename `publish-npm.yml`. Leave the environment field empty and allow direct publishing with `npm publish`.

### Later releases

Bump the version in the repository through a PR. Merge to `main`, then open **Actions → Publish npm package → Run workflow** and select `main`. With **publish** unchecked the workflow only runs verification and previews the publication. Check **publish** to publish the version after those checks pass. The workflow authenticates with npm through GitHub OIDC. Provenance attestations require a public source repository.

[Trusted publishing on npm](https://docs.npmjs.com/trusted-publishers/)

[Documentation](README.md) · [Contributing](../CONTRIBUTING.md) · [Engineering policy](../policies/engineering.md)


## Maintain product documentation

Start with the reader's goal. Use the tutorial for a guided first result, how-to guides for tasks, reference for facts people look up, and explanation for concepts and trade-offs. Keep a direct route from the repository README to each language.

Use matching filenames in `docs/en/` and `docs/cs/`, with a direct language link on each page. Update both pages in the same pull request when behavior changes. Verify command examples against the checkout, identify the terminal or assistant where each command runs, and state what the reader should see. Use relative links for repository pages and descriptive alt text for screenshots. Keep transcripts and detailed examples linked from the relevant page.

See [Diátaxis](https://diataxis.fr/), [GitHub Docs writing practices](https://docs.github.com/en/contributing/writing-for-github-docs/best-practices-for-github-docs), and [GitHub Markdown syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
