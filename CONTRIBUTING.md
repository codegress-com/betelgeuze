# Contributing to Betelgeuze

Use the GitHub issue forms to report defects and propose ideas. Discuss a material change in an issue before implementing it.

1. Start from the latest `main` on a topic branch, for example `codex/update-feedback-export`.
2. Write commits, pull request titles and descriptions, and repository documentation in English.
3. Run `make verify` and describe the coverage for affected platforms and product journeys. Update the user guide when behavior changes.
4. Open a pull request into `main`. Wait for review, resolve review conversations, and require the **verify** check to pass before squash-merging.

The intended server policy requires pull requests, passing CI and resolved review conversations, and blocks direct updates and force pushes to `main`. Repository administrators manage GitHub enforcement.
