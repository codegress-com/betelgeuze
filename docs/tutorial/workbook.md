[Betelgeuze](../../README.md) · [Česky](workbook-cs.md) · [Quick guide](README.md) · [Original conversation](chat-log.md) · [Terminal evidence](terminal-evidence.md) · [Outputs](live-outputs.md)

# Betelgeuze in practice – from organizing a fair to handing off a prototype

I played a school fair organizer who wanted parents to sign up for volunteer shifts and needed to see where help was still missing. I started by describing that problem in one sentence. Betelgeuze's first question assumed visitors were booking something. Follow how I corrected the assumption, tried both roles in a working prototype, submitted a real feedback note and validated the final handoff.

This is one live exercise for a fictional fair. The interface in the screenshots is in Czech. The chapters give the words to look for as you repeat the steps and link to the original exchange and saved outputs.

## Contents

- **Get started** · [1. Installation](#1-install-and-open-a-work-folder) · [2. Problem and users](#2-start-with-the-problem-and-correct-the-first-assumption) · [3. Scope and design](#3-confirm-scope-and-design)
- **Try the prototype** · [4. Build and start](#4-build-and-open-the-prototype) · [5. Parent and organizer journeys](#5-try-both-roles) · [6. Feedback](#6-turn-a-feedback-note-into-a-change) · [7. Retest and fix](#7-retest-and-fix-the-next-problem)
- **Hand off** · [8. Handoff contents](#8-accept-and-package-the-preview) · [9. Revision check](#9-verify-the-exact-version) · [Prompts to reuse](#prompts-to-reuse)

## 1. Install and open a work folder

1. Set up Node.js 22, Python 3.9 or later, Git, and Make using the [installation guide](../install.md). On Windows follow this walkthrough from the Ubuntu terminal in WSL. The guide also includes an installation without npm.
2. In your terminal run `npm install --global @codegress/betelgeuze@latest` and `betelgeuze --help`. The recorded trial used the repository source and installed its skills to an isolated local location.
3. For Codex run `betelgeuze install-skills "$HOME/.agents/skills"`. For Claude Code run `betelgeuze install-skills "$HOME/.claude/skills"`. Reopen the assistant after installing its skills.
4. Open an empty work folder in the assistant. Enter `$bgx-start` in chat, or use the skill picker. Once it creates a `prototype` subfolder, run shell startup and verification commands from inside that subfolder.

If the skill is missing, check the install location and restart the assistant. If `betelgeuze --help` fails too, check the CLI installation first. The examples below use `$bgx-…` for messages to the assistant.

## 2. Start with the problem and correct the first assumption

> We need a simpler way to organize shifts at the stalls at a school fair.

The assistant created a project, initial brief, and basic functional spec. The initial check found a missing `SC-001` heading. The assistant added it and the next check passed. It had also retried the scaffold in a child folder after an existing destination was rejected. [Original terminal errors](terminal-evidence.md) The first question still asked what visitors would reserve. I clarified that the parent volunteers at a stall, the organizer looks for unfilled shifts, and visitors book nothing. The assistant updated `docs/BRIEF.md`, `docs/FDD.md` and the scenarios. [Original question](chat-log.md#1) · [Correction](chat-log.md#2)

![The first question asked who would book a slot](images/live-chat.webp)

**Your check.** After the first summary, ask who opens the screen, what that person does, and what the next person sees. Compare “a visitor books a service” with “a parent signs up to help”. A successful `betelgeuze check` establishes links inside the functional spec. The correct interpretation comes from confirming what the user meant.

## 3. Confirm scope and design

The follow-up question asked whether a parent would need an account or provide contact details. I chose a name or nickname only, with fictional data, and approved that prototype scope. I asked to move on to design. The assistant recorded the layout in the same conversation turn. You can also start the phase separately with `$bgx-design`. [Confirmed scope and design proposal](chat-log.md#3)

The page offers two modes. A volunteer uses **Pomáhám** (“I'm helping”) to see stalls, times and available places. An organizer uses **Organizuji** (“I'm organizing”) to see occupancy and find shifts marked **Chybí pomoc** (“Help needed”). The list adapts to a phone instead of squeezing the desktop layout. Availability and the primary action follow a predictable position. The design describes separate views over the same simulated state inside one browser. [Saved design and traceability](live-outputs.md)

| File | What to look for |
| --- | --- |
| `docs/BRIEF.md` | Who signs up, who coordinates, and what is out of scope. |
| `docs/DESIGN.md` | How the two modes work and how they fit on a phone. |
| `docs/FDD.md` | Which tasks and checks support each functional rule. |
| `qa/SCENARIOS.md` | `SC-001` for volunteer signup and `SC-002` for the organizer view. |

I confirmed the scope and layout separately. If you cannot picture filling the form or finding a free slot on a phone, ask to see one representative journey before approving the build.

## 4. Build and open the prototype

With `$bgx-build` I approved the design and asked for exact test instructions for both roles. The assistant built the app and suggested `npm run dev` from the generated subfolder. Its environment blocked local port binding and the Turbopack attempt returned `EPERM`. I opened the preview from a regular local terminal. The webpack production build, type check, targeted lint and `betelgeuze check` passed. Those were separate results from the blocked attempt. [Build reply](chat-log.md#4)

For the complete exercise including feedback, the final guide uses the following commands. Open the generated `prototype` subfolder in your terminal, then run:

```sh
make install
make demo
```

Open `http://127.0.0.1:3000`. The same server provides `/feedback`. If port 3000 is taken, the handoff shows `make demo WEB_PORT=3001`. Change the address to match and keep the terminal running while you try the preview. [Startup instructions in the handoff](live-outputs.md)

## 5. Try both roles

| Case | Click or input | What to verify |
| --- | --- | --- |
| A parent submits an empty name | **Pomáhám** → **Chci pomoct** (“I want to help”) → **Přihlásit se na směnu** (“Sign up for the shift”). | The form stays open and available places do not change. |
| A parent signs up | Enter the fictional name `Kája` for the cake stall and submit. | You see **Hotovo** (“Done”) and occupancy changes. Reload and verify the shift stays occupied. |
| The organizer checks open slots | Select **Organizuji** and find a row with **Chybí N** (“N needed”). | The view responds to a new signup in the same browser. An unrelated stall stays the same. |
| A separate browser profile opens the preview | Open the same address elsewhere. | The signup is absent. This is the simulation boundary and the corrected UI explains it. |

On a phone, check whether you can read the stall name and time and reach the signup action. In this trial, we used Chromium at phone width. The first confirmation looked like a shared signup had completed. Opening the same address in a different profile showed the place was still free. [What I reported](chat-log.md#5)

![First confirmation, before it explained where the signup was saved](images/live-first-confirmation.webp)

## 6. Turn a feedback note into a change

1. I opened `/feedback` when running the demo and signed in with the local demo reviewer account described in the handoff. In **Add feedback** I kept the path `/` and described what happened across the two browsers.
2. I switched to the review admin role and exported feedback as JSON. The test project used the filename `jarmark-feedback-export.json`. The file carried the actual message, page path, and a revision value of `local`.
3. With `$bgx-review` I pointed at the export and explained the desired change. Both roles should see where the signup is stored. The prototype would keep local persistence for this exercise.
4. The assistant imported the note, linked it to `FR-002` in the FDD, marked the change `applied`, and updated both modes and the confirmation. [Request and response](chat-log.md#5) · [Feedback decision](live-outputs.md#feedback-decision--rozhodnutí-o-připomínce) · [Feedback workspace guide](../review.md)

![Actual feedback workspace with the note about a second browser](images/live-feedback.webp)

The browser's **Reviewed** status shows somebody saw a note. The project disposition `applied` records the decision and its functional reference. For your own feedback, include the page, the action you took, what you observed, and what you expected.

## 7. Retest and fix the next problem

After the first fix, both roles and the confirmation explained local storage. Reloading still produced a Chromium error: `Hydration failed because the server rendered text didn’t match the client.` The initial server output and the browser's first display had diverged when the browser read existing signups. The assistant changed the app to load local data after the first matching render, then reran the build and checks. [Error report and repair](chat-log.md#6)

I repeated five observations that the change could have broken:

1. Kája stays signed up at the cake stall after reload.
2. A second signup as Iva is saved and survives another reload.
3. The organizer sees the updated counts in the same browser.
4. A separate profile still has its own starting data.
5. The browser reports zero page errors after reload and the storage notice stays visible.

The webpack production build passed. The earlier constrained Turbopack attempt remains a separate recorded result. The zero-error observation comes from the corrected version in the browser. [Final browser output](live-outputs.md#final-browser-check--závěrečná-zkouška-v-prohlížeči)

![Revised confirmation explains that the signup is stored in this browser](images/live-final-confirmation.webp)

![The organizer sees stall coverage and gaps in the verified desktop preview](images/live-organizer-desktop.webp)

## 8. Accept and package the preview

In the next `$bgx-review` I described the two persisted signups, isolation in the second browser, the visible notice, and the absence of the reload error. I accepted that specific scope. I asked for a handoff document with commands, the feedback route, source material and open decisions. The assistant wrote `HANDOFF.md` and confirmed the review phase. [Acceptance and handoff request](chat-log.md#7)

The handoff included startup, the two modes, the feedback route, links to the brief, design, FDD and scenarios, and the limits. The open design work included shared data, real organizer access rules, editing or canceling signups, and preventing two parents from claiming the last place at once. If parents will use their own phones at a real fair, shared state is a separate requirement that needs to be designed and tested.

## 9. Verify the exact version

The first handoff lacked a stable source revision. I asked for a local commit and a tag so a colleague could check the same build. The assistant recorded source revision `ad02acd` and tag `prototype-handoff`. The first instructions claimed that after checking out the tag, `HEAD` would identify the source revision. I tried it and returned the discrepancy. The tag pointed at the later handoff document commit. The assistant corrected the instructions. [Initial source identity](chat-log.md#8) · [Corrected verification](chat-log.md#9)

```sh
git rev-parse --short prototype-handoff
git rev-parse --short prototype-handoff^
git status --porcelain
```

In this run the first command returns `2f2c7af` for the whole handoff package. The second returns `ad02acd` for the prototype source. The third returns an empty result for a clean tree. You can ask the assistant to run these checks and compare them with the handoff instructions. This trial was handed off locally. [Actual handoff document](live-outputs.md#handoffmd)

## Prompts to reuse

- “I need one journey for the person signing up and one for the organizer. Tell me what each sees and what is outside this prototype.”
- “Show me the same journey at phone width with a useful empty state, a form error, and confirmation. Use fictional data.”
- “I signed up as Kája and saw my change after reload. A second profile shows a free place. Explain the scope beside the confirmation.”
- “Retest after a second signup and another reload. Show any errors the browser reported.”
- “Which local revision am I running, what should my colleague try, and how can we confirm we have the same version?”
