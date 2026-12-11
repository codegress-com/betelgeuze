[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/how-to.md)

# Work on a prototype

## Start your own prototype

After [installing the CLI and skills](install.md), run `betelgeuze init field-work-orders --name "Field work orders"` from the parent folder where you want the new project. Open the created folder in your assistant. Start `$bgx-start` in Codex or `/bgx-start` in Claude Code. Agree on a user journey, then invoke `bgx-design`, `bgx-build`, and `bgx-review` separately. Use `make install` and `make run` from the generated project to open the local preview.

## Collect and reconcile feedback

For customer access, [set up a private preview](../../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) and assign verified accounts. Give each reviewer a task and the revision to try. Export the queue in the browser, then run `betelgeuze feedback import FILE` and `betelgeuze feedback list` in the project. Replace `FILE` with the download path. Record each decision with a reason; link applied feedback to a real FDD requirement. [Detailed review guide](../review.md).

## Hand off a revision

Run `betelgeuze check` and the relevant Make checks. Share the agreed revision, the working prototype, the FDD and its acceptance scenarios. Document any simulated integration. [Handoff example](../handoff.md).

If the default ports are busy, stop the demo or choose free ports with `make run WEB_PORT=3100 DB_PORT=8191`. Open the web port you set. [More troubleshooting](../troubleshooting.md).
