[Betelgeuze](../../README.md) · [Česky](earlier-example-cs.md)

# Prototype a volunteer shift desk

Take a food pantry's scheduling idea from a rough request to a clickable preview and a written specification a team can build from. You will try two jobs: a volunteer claims a shift, and a coordinator sees it on the roster. Then you'll use one review note to improve both the prototype and the specification.

**Where to start:** [Install and open the project](#1-install-and-open-the-project) · [Agree on the brief](#2-agree-on-the-brief) · [Choose and try a design](#3-choose-and-try-a-design) · [Review real feedback](#4-review-real-feedback) · [Hand off](#5-hand-off) · [Work more effectively](#6-work-more-effectively)

The chat messages below are prompts to reuse. The screens, review note and results come from the local **Shift Desk** tutorial pilot. The exercise switches between two simulated product roles. The feedback workspace has its own real reviewer and maintainer accounts for the local preview.

## 1. Install and open the project

Open Terminal on macOS or Linux. On Windows, use an Ubuntu terminal in [WSL](https://learn.microsoft.com/en-us/windows/wsl/install) and keep the assistant, tools and project in that environment. Install [Node.js 22.x](https://nodejs.org/en/download), [Python 3.9 or newer](https://www.python.org/downloads/), Git and Make. If you see another major version from `node --version`, switch to 22 before running the preview.

**In the terminal**, run the installer and check that the command works.

```sh
npm install --global @codegress/betelgeuze@latest
betelgeuze --help
```

Expect commands that include `init`, `install-skills`, and `check`. Then use the one skills command that fits your assistant:

- Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
- Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

Restart the assistant. Open a parent folder where you can create projects. Start each `bgx-*` skill **in the assistant's chat**. Use the skill picker, type `$bgx-start` in Codex, or `/bgx-start` in Claude Code. The same convention applies to the later skills.

[See all installation options](../install.md) · [Fix a setup problem](../troubleshooting.md)

## 2. Agree on the brief

Start `bgx-start` and give the assistant the problem, not an entire feature list.

> Our food pantry fills volunteer shifts over text messages. People keep asking which shifts still need help. I want to try a simple sign-up and let a coordinator see who joined.

When the assistant asks what must work in the review, give it a small scenario:

> Alex should be able to claim the one remaining place on the packing shift. The produce intake shift is already full. The coordinator should see Alex appear on the packing roster. Use fictional names and shifts and keep this on my computer. We can simulate both job roles and the roster for this preview.

The assistant can create a `shift-desk` folder and write `docs/BRIEF.md` and the start of `docs/FDD.md`. Look for the two jobs and the decisions about synthetic data and simulation. Confirm the brief. If you prefer to create the folder yourself, run `betelgeuze init shift-desk --name "Shift Desk"` from its parent, open the new project folder and then use the skill.

## 3. Choose and try a design

Start `bgx-design` from inside the project. Mention any branding you have and say how the most important action should fit the task.

> A volunteer checks shifts on a phone. Keep the date, time, remaining places and action together. Use a simple forest green accent. Show the difference between a shift that is full and a shift I already booked. Give the coordinator a separate roster view.

Look at the same example shift in the proposed layouts. Find the available place and the booked state at phone width. Ask the assistant to record the chosen layout and limits in `docs/DESIGN.md`.

Start `bgx-build`. In the project folder run `make install` once and `make run` when you want to open the preview. The assistant can do this for you. Open the local address the terminal prints. Keep that terminal running while you try the preview, and use **Ctrl+C** to stop it later.

**Try it yourself.** First, find **Receive produce delivery** and check that **Shift full** is disabled. Choose **Claim shift** for **Pack pantry orders**. Expect **You’re booked**. Switch to **Coordinator** and check that Alex appears. Reload. The sample roster resets. This is a useful moment to ask what survives a refresh, which accounts are simulated, and what the future app needs to store.

## 4. Review real feedback

Open **Feedback** in the running local preview. Sign in as `reviewer@betelgeuze.dev` with the local password `betelgeuze-demo`. Choose **Add feedback**. Record the prototype path `/` and submit a concrete observation:

> Show whether Alex’s confirmation survives a reload. We mistook the preview for a saved roster.

Sign out and sign in as `admin@betelgeuze.dev` with the same local password. Choose **Export JSON**. The screenshot shows the note and its path and revision after export.

![Feedback queue with the recorded roster note and the Export JSON action](images/shift-feedback.webp)

Start `bgx-review` and give it the export. For this pilot, the preview should explain its session-only behavior, while the specification should require durable claims for the future product.

> Apply this note. Say “Confirmed for this session” in the coordinator view and warn on the volunteer confirmation that reloading resets the preview. Update the FDD and the scenario. Leave production sign-in and retention as open decisions.

The note can also be imported and listed from the project folder:

```sh
betelgeuze feedback import "$HOME/Downloads/betelgeuze-feedback.json"
betelgeuze feedback list
```

Use the downloaded filename if it differs. The pilot recorded the note as `applied` with `FR-002`, the roster requirement. Ask the assistant to show the recorded decision, affected requirement, and proof that it was retested. A note marked **Reviewed** in the browser has been acknowledged. Its project-level disposition records what happened to it. Defer or decline a note with a reason if you decide to keep the scope as it is.

![Mobile preview showing the booked packing shift and a notice that reloading resets the session](images/shift-claim-mobile.webp)

For review outside your computer, use [private preview setup](../../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) and real reviewer accounts before sharing access.

## 5. Hand off

Have the assistant run `betelgeuze check`. In the pilot it flagged a missing **Traceability** section. Adding the expected heading made the structural check pass. A green check still leaves you and the decision owner to judge whether each rule is precise enough to implement.

Ask the assistant to show one complete chain. The pilot linked the coordinator's need `REQ-002` to the roster behavior `FR-002`, capacity rule `BR-001`, expected result `AC-001` and browser scenario `SC-001`. Retest the full-shift state and the claim-to-coordinator sequence before accepting. Keep the review notes and evidence tied to the version the team saw.

Share the source revision, how to start the preview, the open questions and these four files:

- `docs/BRIEF.md` for the problem, users and agreed scope.
- `docs/DESIGN.md` for the chosen layout, language and behavior at different widths.
- `docs/FDD.md` for what the real application should do and how the preview represents it.
- `qa/SCENARIOS.md` for the actions and outcomes the team can check.

In the example, product account access, durable claims, retention and handling of concurrent sign-ups still need implementation decisions. Settle them with the decision owner before handing the specification to a team as implementation-ready.

## 6. Work more effectively

- **Describe the task before prescribing the screen.** “I need to distinguish full from already booked” gives the assistant a testable outcome.
- **Test an awkward case early.** Use a full shift, a reload, or the coordinator view. Ask what changes on screen and what changes in stored data.
- **Make feedback reproducible.** Give the screen, the action, the observed result and the expected result. Change the scope only after the owner has agreed.
- **Resume in the same folder.** `betelgeuze status` reports the phase and the number of open notes. Ask the assistant to read the brief, design and last feedback decision first.
- **Call out simulations at the action.** A reviewer should see what will reset before relying on a confirmation. Write the intended production behavior into the FDD.

[See excerpts from the actual pilot outputs](pilot-outputs.md)

[Feedback reference](../review.md) · [Handoff reference](../handoff.md) · [Troubleshooting](../troubleshooting.md)
