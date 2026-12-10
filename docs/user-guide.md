# User guide

## Create a project in your coding agent

Once the npm package is published, install it with `npm install --global @codegress/betelgeuze@latest`. If you have GitHub access, you can also [install from source](development.md#package-installation). Run `betelgeuze install-skills <agent-skills-directory>` and start a fresh agent session. The CLI requires Python 3.9 or later. Creating and running a prototype also requires Git, Make and Node.js 22 on macOS or Linux. Use your agent's skill picker or invoke the skill with its mention syntax, such as `$bgx-start`.

The design skill includes a [visual direction library](../skills/bgx-design/references/visual-directions/index.md). Browse the screenshots for navigation and composition ideas, then adapt a direction to your product and brand. They are static references, not accessible or responsive implementations. The installer preserves existing local skill files and reference assets; use a fresh destination to install a new version alongside a customized installation.

| Skill | When to use it | What you get |
| --- | --- | --- |
| `bgx-start` | Describe the need, users, outcome and principal journeys | Confirmed brief, scoped journeys, first FDD |
| `bgx-design` | Provide brand assets, preferences or an approved visual reference | Shared tokens, a selected composition and responsive visual evidence |
| `bgx-build` | Try the principal journey and review meaningful interaction states | Working prototype, detailed FDD and acceptance scenarios |
| `bgx-review` | Gather customer input or refine an existing prototype | Revision-linked notes, decisions, an updated prototype and FDD |

Give the agent logos, brand guidelines, type and color references, and the intended preview audience when available. Start with a brief description of the problem and a concrete example of what the reviewer should be able to do. The agent focuses its questions on missing decisions that materially affect the prototype. Compare layout alternatives when there is a real choice in how the user navigates or completes a task. The design record documents brand provenance, reference sources, shared component patterns, responsive behavior, and visual review evidence across the prototype.

You can also run `betelgeuze init ../my-preview --name "My preview"` directly. Inside the project, `make install` prepares npm dependencies and the pinned PocketBase binary. `make demo` runs the example review workspace at [localhost](http://127.0.0.1:3000). `make run` uses separate project data. Set `WEB_PORT` and `DB_PORT` on the Make command for a different local port pair.

## Collect feedback and iterate

Open the preview's **Feedback** page. Reviewers sign in, submit a note against a relative application path and revision, and browse the queue for their preview. Maintainers can change the review status and export all feedback as JSON. See [the review workspace guide](../starter/docs/REVIEW-WORKSPACE.md) for controlled sharing and account setup.

Import the export from inside the project, or capture a note from a call or other authorized source.

```sh
betelgeuze feedback import ~/Downloads/betelgeuze-feedback.json
betelgeuze feedback add "Keep the order filters on return." --route /orders --revision review-03
betelgeuze feedback list
```

Use the listed feedback ID when making a decision. A note applied to the product references a defined `FR-###` in the FDD.

```sh
betelgeuze feedback resolve <id> applied --reference FR-004 --reason "Preserve filters in the list route."
betelgeuze feedback resolve <id> deferred --reason "The review team will evaluate this in the next round."
betelgeuze status
```

The preview's **Reviewed** status shows the note has been seen. The project feedback record captures its implementation disposition. Importing the same export again preserves project decisions. Notes can contain customer context. Review the files for confidential or personal information before committing them or sharing an export.

## Hand off a specification

Keep `docs/BRIEF.md`, `docs/DESIGN.md`, `docs/FDD.md`, and `qa/SCENARIOS.md` together. The FDD describes the desired system in enough detail for a team to implement it independently. Document roles and access, view entry points and actions, field definitions and validation, business rules and states, data lifecycle, integrations, errors, and observable acceptance outcomes. Explicitly describe the intended product behavior for anything simulated in the preview.

Use `betelgeuze check` to verify defined requirement and scenario IDs and their mapping. Review semantic completeness with the decision owner, verify the agreed primary and negative paths, and include the reviewed revision, evidence and open decisions in the handoff.
