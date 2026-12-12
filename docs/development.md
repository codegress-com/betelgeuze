[Betelgeuze](../README.md) / [Documentation](README.md) / Development

# Develop Betelgeuze

Maintainer reference for `@vhrcgcom`. Use the [feedback guide](../CONTRIBUTING.md) to report an issue or suggest a change.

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

The repository root is an npm package containing the Python CLI, skills, policies and starter. Install a release branch directly with `npm install --global github:codegress-com/betelgeuze`. The command still requires Python 3.9 or later. No npm registry release is required for this GitHub installation. Git must be authenticated if the repository is private.

With pnpm, use `pnpm add --global github:codegress-com/betelgeuze`. Yarn Classic can use `yarn global add git+https://github.com/codegress-com/betelgeuze.git`. Ensure the package manager's global executable directory is on your PATH. Bun can install a locally packed npm archive; its direct GitHub archive download did not have access while the repository was private when tested.

Use `npm pack` to inspect and test the distribution. npm omits `.gitignore` from packages, so `starter/gitignore.template` must match `starter/.gitignore`; project initialization restores the file from the template when needed. Test a packed installation with a temporary npm prefix and initialize a project outside the repository. Publishing a registry release additionally requires ownership of the npm scope.

## Verification scope

`make verify` checks repository formatting, CLI behavior, documentation links, TypeScript, lint, a Next.js production build and real Chromium journeys against an isolated PocketBase instance. The browser suite covers sign-in, feedback validation and storage, reload, keyboard dialog behavior, mobile layout, triage, export and collection authorization. Add product-specific journeys as the generated prototype grows.

`make security-check` runs the npm advisory audit. `make license-check` inspects npm lockfile metadata, including optional and development packages, and flags terms outside the allowlist. Add `LICENSE_FLAGS=--all` to see the full inventory. Review flagged npm packages before redistribution. These commands do not inventory the native PocketBase binary or the browser runtime. PocketBase releases and maintenance information are published on its [upstream repository](https://ganigeorgiev.com/pocketbase/pocketbase).

For CI changes, pin GitHub Actions to commits and leave checkout credentials disabled. Document skipped checks or operating limits in the pull request.

## Publish to npm

This process publishes `@codegress/betelgeuze` to npm. Only files included in the npm archive are distributed. The current line is an alpha release: versions use the `-alfa` suffix and are published under the `alfa` dist-tag. During alpha testing, both `alfa` and `latest` point to the current alpha. Install it with `npm install --global @codegress/betelgeuze@alfa`.

1. Update `package.json` to a new, unpublished alpha version through a pull request. The CLI reads its version from that file.
2. Verify the repository, inspect `npm pack --dry-run --ignore-scripts`, and merge the pull request to `main`.
3. Open **Actions → Publish npm package → Run workflow** and select `main`. Leave **publish** unchecked to verify without publishing; select **diagnose** to test the OIDC exchange without publishing. The automatic publishing path is currently blocked by the npm OIDC issue described below.
4. Until OIDC works, check out the verified `main` commit and publish from an authorized npm account with `npm publish --access public --ignore-scripts --tag alfa`. Complete npm's browser-based verification when prompted.
5. After the new version is available, set `latest` explicitly with `npm dist-tag add @codegress/betelgeuze@<version> latest`. Verify that both `alfa` and `latest` point to the new version and that the installed CLI reports that version. Never reuse an already published version.

The workflow uses npm trusted publishing with GitHub OIDC. Its publisher is configured with organization `codegress-com`, repository `betelgeuze`, and workflow filename `publish-npm.yml`; the environment is empty. The OIDC diagnostic currently reports `OIDC token exchange error - package not found` despite the matching configuration. This repository uses GitHub's immutable OIDC subject format, which matches an [open npm issue](https://github.com/npm/cli/issues/9969). Treat that as a possible upstream cause, not a confirmed fix. Re-run the diagnostic before relying on automatic publication. A future stable release must deliberately update the package `publishConfig.tag`, workflow tag, and release instructions.

[Trusted publishing on npm](https://docs.npmjs.com/trusted-publishers/)

[Documentation](README.md) · [Feedback](../CONTRIBUTING.md) · [Engineering policy](../policies/engineering.md)


## Maintain product documentation

Start with the reader's goal. Use the tutorial for a guided first result, how-to guides for tasks, reference for facts people look up, and explanation for concepts and trade-offs. Keep a direct route from the repository README to each language.

Use matching filenames in `docs/en/` and `docs/cs/`, with a direct language link on each page. Update both pages in the same pull request when behavior changes. Verify command examples against the checkout, identify the terminal or assistant where each command runs, and state what the reader should see. Use relative links for repository pages and descriptive alt text for screenshots. Keep transcripts and detailed examples linked from the relevant page.

See [Diátaxis](https://diataxis.fr/), [GitHub Docs writing practices](https://docs.github.com/en/contributing/writing-for-github-docs/best-practices-for-github-docs), and [GitHub Markdown syntax](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax).
