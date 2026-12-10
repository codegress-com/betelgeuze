# Build and review a prototype with Betelgeuze

[Home](../README.md) · [Install](install.md) · [Troubleshooting](troubleshooting.md)

A prototype lets someone try an idea before a team builds the full app. In this guide, you'll open a local sample, try leaving feedback, and learn how to design and hand off a meeting room booking prototype of your own.

## Try the sample preview

1. [Install Betelgeuze](install.md). Open a terminal in a folder where you want to keep the practice project.
2. Run these commands in order. The first creates a folder named `room-preview`. The install command in that folder downloads the tools the preview needs.

   ~~~sh
   betelgeuze init room-preview --name "Room booking preview"
   cd room-preview
   make install
   make demo
   ~~~

3. Keep the terminal open. When you see **Ready**, open [the local preview](http://127.0.0.1:3000) in your browser. The terminal prints the URL you should open.
4. Choose **Feedback**, then sign in as `reviewer@betelgeuze.dev` with the password `betelgeuze-demo`. Choose **Add feedback**, fill in the form, and choose **Submit feedback**. For example, try “Show the room capacity before I choose a time.”
5. To try the maintainer's view, sign out and sign back in as `admin@betelgeuze.dev` with the same password. Choose **Export JSON** to download the feedback. These accounts are for the local demo.
6. When you're done, press **Control+C** in the terminal running the preview.

![Terminal excerpt showing make demo, the local preview URL, and Ready](images/betelgeuze-terminal.webp)

The terminal example uses a different port. Follow the URL from your own terminal.

For your own project use `make run` from inside the project folder. It uses separate project data and starts with an empty feedback queue. See the [review workspace guide](../starter/docs/REVIEW-WORKSPACE.md) to set up accounts and controlled sharing.

## Create your own prototype

Open the folder where you want to keep your work using your local AI coding assistant. The assistant will create a new prototype folder, or continue in a Betelgeuze project you already opened. Start each skill in the chat using its picker, `$bgx-start` in Codex, or `/bgx-start` in Claude Code. Use the same syntax for the other skill names.

```mermaid
flowchart LR
  A["Agree on the brief"] --> B["Choose a design"]
  B --> C["Try the prototype"]
  C --> D["Review feedback"]
  D -->|"Refine"| C
  D -->|"Approved"| E["Hand off"]
  classDef brand fill:#08021A,stroke:#FF9F3F,color:#fff
  class A,B,C,D,E brand
```

### 1. Describe the idea with bgx-start

Say something like “Our office needs a simple way to find and book an available meeting room.” Answer questions about who books a room, what makes a room suitable, and what happens if two people want the same slot. Confirm which journeys the prototype should demonstrate. The assistant prepares a short brief and a first functional design document, or FDD. The FDD explains what the eventual application should do.

### 2. Choose a visual direction with bgx-design

Share a logo, colors, fonts, or examples if you have them. If you have none, tell the assistant about the people using the preview and where they will use it. Review the proposed layouts and choose a direction. Check whether finding a room and scanning available times are clear on both a wide and narrow screen.

### 3. Build and try the prototype with bgx-build

Ask the assistant to build the agreed journeys and launch the prototype. If you're opening it yourself, run `make install` once, then `make run` from the prototype folder. Open the URL printed in the terminal.

Try finding a room by capacity, choosing a free time, and booking it. Also try a time that is already taken. Ask what uses sample data or simulated behavior, and check that the FDD explains what the eventual application should do in each case.

### 4. Collect feedback and review it with bgx-review

Open **Feedback** in the preview and ask invited reviewers to sign in, try an agreed journey, and leave notes. Each note records the page and prototype revision being reviewed. A maintainer can export the notes as JSON. [Set up accounts and controlled sharing](../starter/docs/REVIEW-WORKSPACE.md).

Start `bgx-review` with the assistant and give it the export. For each note, decide whether to apply it, defer it, or decline it. If you apply a note, ask the assistant to update the prototype, its written requirements, and the relevant acceptance scenarios. Try the updated behavior before approving the next revision.

If you prefer the terminal, run these from the prototype folder. Replace the filename if your download has a different name.

```sh
betelgeuze feedback import "$HOME/Downloads/betelgeuze-feedback.json"
betelgeuze feedback list
```

You can also record a note from a call. Replace the example revision with the one reviewers actually saw.

```sh
betelgeuze feedback add "Show room capacity in the results." --route / --revision review-03
```

The preview's **Reviewed** status shows a note has been seen. The project feedback record stores the action you decided on. Reimporting the same export preserves those decisions. Review the notes for private information before committing or sharing an export.

## Hand off a specification

1. Ask the assistant to run `betelgeuze check` in the project folder. It checks that requirement IDs and acceptance scenarios are defined and linked. Run `betelgeuze status` to see the project's current state.
2. Try the agreed journeys one last time, including important errors, and confirm the reviewed revision with the person who can approve the design.
3. Share the approved revision, how to open the preview, limits of simulated features, any open decisions, and the following files with the team building the app.

| File in your project | What it tells the team |
| --- | --- |
| `docs/BRIEF.md` | Who needs the app, why, and which work is in scope |
| `docs/DESIGN.md` | The chosen layout, brand, and behavior on different screens |
| `docs/FDD.md` | The requirements, access rules, interactions, data, and error states |
| `qa/SCENARIOS.md` | What to try to see if the app works as agreed |

[Get help with a stopped preview or a missing skill](troubleshooting.md)
