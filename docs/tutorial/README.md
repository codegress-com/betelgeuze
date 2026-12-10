[Betelgeuze](../../README.md) · [Česky](cs.md) · [Full English transcript](chat-log-en.md) · [Original Czech exchange](chat-log.md)

# Design the volunteer rota for a school fair

[Read the detailed walkthrough with the actual decisions, failures, and output for every phase](workbook.md)

Follow a live Betelgeuze session from a new project folder. I played a school fair organizer and answered questions one at a time. The dialogue below translates the Czech session. The original conversation is linked above.

**In this tutorial**

[1. Install and open a work folder](#1-install-and-open-a-work-folder) · [2. Explain who needs to do what](#2-explain-who-needs-to-do-what) · [3. Check the proposed layout, then try the result](#3-check-the-proposed-layout-then-try-the-result) · [4. Submit a note and retest the change](#4-submit-a-note-and-retest-the-change) · [5. Accept the tested version and get a handoff](#5-accept-the-tested-version-and-get-a-handoff)

## 1. Install and open a work folder

Open Terminal on macOS or Linux. On Windows, use an Ubuntu terminal in WSL for the preview. Set up Node.js **22.x**, Python 3.9 or newer, Git, and Make in the same environment as the assistant. The [installation reference](../install.md) explains how to set them up.

In the terminal, install Betelgeuze and check its help:

```sh
npm install --global @codegress/betelgeuze@latest
betelgeuze --help
```

Install skills for your own assistant. Run one of these commands, then restart it:

- Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
- Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

Open the folder where you want the new prototype to live. Invoke skills in the chat using the picker, `$bgx-start` in Codex, or `/bgx-start` in Claude Code. The live run installed the skills from the repository into an isolated folder and used the command-line Codex host.

## 2. Explain who needs to do what

> **Me:** We need a simpler way to organize shifts at the stalls at a school fair.
>
> **Assistant:** Should visitors book a specific service or time at a stall, or should the organizer match stall offers with requests?
>
> **Me:** I mean shifts for parents who help at the stalls. A parent should take a free time slot, and the organizer should see where they still need a volunteer. Visitors don't book anything.

The assistant then asked if parents need an account or just a name or contact. I chose a name or nickname only, with fictional names in the prototype. That changed what the assistant put in the brief, the FDD (the written design for the product) and the acceptance scenarios. Check that the people and actions in the summary match your intention before you approve the brief.

![Screenshot reproduced from the original question about who books a slot](images/live-chat.webp)

[See the actual brief and requirement excerpts](live-outputs.md)

## 3. Check the proposed layout, then try the result

The assistant proposed two views: **Pomáhám** (I'm helping) for volunteers and **Organizuji** (I'm organizing) for the coordinator. It suggested a compact list instead of a shrunken timetable at phone width. At this point `DESIGN.md` described the plan and expressly said that the real screens were still to be checked.

I accepted that direction and invoked `$bgx-build`. I asked for the link and a concrete task for each role. Run `make install` once in the prototype folder and `make run` to open a local preview. Follow the URL from your terminal. If the default port is busy, the run I used was:

```sh
make run WEB_PORT=4186 DB_PORT=8206
```

In the browser, choose **Chci pomoct** for **Koláče a limonáda**. Try submitting with the name blank. Then enter the example nickname **Kája**, choose **Přihlásit se na směnu**, and check the confirmation. Reload and verify that the same browser still shows the shift as full. Switch to **Organizuji** and check the remaining capacity.

![Mobile view from the first live run after submitting the sign-up](images/live-first-confirmation.webp)

In a second browser profile the same place was still free. This exposed a limit the initial confirmation did not communicate. A refresh test and a second-browser test answer different questions. The first tells you whether a change survives a reload. The second tells you whether two people can see the same saved data.

## 4. Submit a note and retest the change

I opened `/feedback` on the same local preview. I signed in as the sample reviewer, `reviewer@betelgeuze.dev`, using the local-only demo password `betelgeuze-demo`. I filed this note against the homepage:

> After signing up I see “Done,” but the place is still free on a second device. Say in the confirmation that this is a preview and the change only stays in this browser.

Then I signed out, signed in as `admin@betelgeuze.dev` with the same local password, and used **Export JSON**. I gave the actual export to `$bgx-review` and approved a narrow change. Both views should say that changes only affect the current browser. Shared storage remained outside the scope of the preview.

![Actual review workspace with the exported note about the second browser](images/live-feedback.webp)

The assistant updated both views and the confirmation, linked the note to the functional requirement, and marked it applied. I retried the flow. A page reload still preserved the booking but produced a browser error beginning “Hydration failed.” I sent that exact error back, along with what still worked. After the repair, I restarted the preview and tested two sign-ups, Kája and Iva. Both survived a reload in the original browser, the second browser remained independent, and the browser reported zero page errors in this check.

![Revised mobile confirmation explains that the change is stored only in this browser](images/live-final-confirmation.webp)

This is the difference between reviewing what a screen says and testing what a screen does. Give the assistant the steps you used, a precise observation, and the condition that would make you accept the fix.

## 5. Accept the tested version and get a handoff

I invoked `$bgx-review` again, described the two successful sign-ups and the second-browser result, and explicitly accepted the scope of the preview. I asked how a colleague should run it, where to leave feedback, and what was still open.

Betelgeuze produced `HANDOFF.md` and linked the brief, design, FDD, scenarios, and imported feedback. It did not initially identify a source revision, so I asked it to record an exact local revision. I then checked the instructions on the handoff tag and found that they compared two different revisions. The assistant corrected the instructions and checked both identifiers again.

Review those files together before handing them over. Confirm which version you tested and which commands passed. In this example, the package and browser checks for the feedback workspace passed, and the final two sign-ups were exercised separately in the browser. The production build passed with webpack. Turbopack encountered a local process or port restriction, so the two results are recorded separately.

The accepted prototype still has browser-local sign-ups and simulated product roles. Before real use, the team needs shared storage, actual access control, and a rule for two parents trying to claim the last place at the same time. The handoff records those decisions as open.

[Inspect the actual handoff and requirement excerpts](live-outputs.md) · [See the original Czech exchange](chat-log.md)

The prototype source revision is `ad02acd`. The local tag `prototype-handoff` points to the handoff revision `2f2c7af`. Both came from the live session.

[Earlier worked example: Shift Desk](earlier-example.md)
