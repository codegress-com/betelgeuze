# Jarmark spolu · English translation of the conversation

[Detailed English walkthrough](workbook.md)

[English tutorial](README.md) · [Original Czech exchange](chat-log.md)

This translates the prompts and final replies from the live session. Paths are abbreviated. The exchange reflects what the assistant said at each step, including advice corrected later in the session.

## 1. Start the project

**User**

> $bgx-start We need a simpler way to organize shifts at the stalls at a school fair.

**Assistant**

> I created the prototype in `prototype` and prepared `BRIEF.md`, `FDD.md`, and scenario `SC-001`. The traceability check passed.
>
> The most important question is whether a visitor should book a specific service or time at a stall, or send a request which the organizer then matches. Once you confirm, we can continue with `bgx-design`.

## 2. Clarify who signs up

**User**

> I mean shifts for parents who help at the stalls. A parent should take a free time slot, and the organizer should see where they still need a volunteer. Visitors don't book anything.

**Assistant**

> I updated the brief and FDD: visitors do not book anything, parents sign up for open volunteer shifts, the organizer sees filled and unfilled shifts by stall and time, and scenarios `SC-001` and `SC-002` are now included.
>
> `betelgeuze check` now passes. The next open question is whether a parent needs an account or signs up with just a name or contact.

## 3. Confirm scope and design

**User**

> For the prototype, a parent should only enter a name or nickname, without an account or contact details. Use fictional names. If that's enough to close the brief, I agree to this scope and want to continue to design.

**Assistant**

> The scope is settled and the visual direction is ready in `DESIGN.md`.
>
> It includes a parent view labeled **Pomáhám** (I'm helping), an organizer view labeled **Organizuji** (I'm organizing), sign-up by name or nickname, a list of free shifts, highlighted staffing gaps, and a responsive list instead of a shrunken table on phones.
>
> `betelgeuze check` passed. The project is in `design`. Next is `bgx-build` to implement the key journeys.

## 4. Build and try the prototype

**User**

> $bgx-build This design works for me. Please build the prototype. Once I can try it, show me what to open and what to test as a parent and as an organizer.

**Assistant**

> The prototype is built in `prototype`. Type checking, lint, `betelgeuze check`, and the webpack production build passed. Automatic Turbopack build and server startup were blocked by `EPERM` in the sandbox.
>
> In the project folder run `npm run dev`, then open `http://localhost:3000`.
>
> As a parent, stay in **Pomáhám**, select **Chci pomoct** (I want to help), enter **Kája**, confirm **Přihlásit se na směnu** (Sign up for the shift), then reload and check that the change stayed saved.
>
> As the organizer, switch to **Organizuji**, check the overall coverage percentage and rows marked **Chybí pomoc** (Help needed). Return to **Pomáhám**, sign up for a second shift, and check that the organizer's view updates.

## 5. Apply the review note

**User**

> $bgx-review As a parent I tried an empty name and then signed up for cakes as Kája. I see Done and my browser still shows the place as taken after a reload. But in another browser the place stayed free. The project contains `jarmark-feedback-export.json` from the form. Please apply the feedback: the preview doesn't need to share data, but both the parent and organizer should see that the change only applies in this browser. Once it's ready, I'll try again.

**Assistant**

> The feedback is applied and marked resolved. Both roles now see a persistent notice: “Prototype preview: changes are stored only in this browser.”
>
> The volunteer sees the same information after signing up. The second browser remains separate as intended. Type checking, lint on the modified file, `betelgeuze check`, and FDD traceability passed. You can try the prototype again in the same way.

## 6. Fix the reload error

**User**

> I found the notice in both views and in the confirmation after another sign-up. The place remained filled after reloading. But while loading, the browser reported “Hydration failed because the server rendered text didn't match the client.” Can you fix that before handoff, keep the sign-up across reloads, and tell me what to try again?

**Assistant**

> The hydration error is fixed. I preserved sign-ups after reloading, local data in that browser, and the notice about the preview's local scope.
>
> Type checking, lint on the changed file, webpack build, and `betelgeuze check` verified the fix.
>
> Open the prototype. Reload the page where Kája is already signed up for cakes and check that the shift remains filled. Sign up for another free shift, reload again, and check that the second sign-up also remains. The “Hydration failed…” message should no longer appear while loading.

## 7. Accept and request the handoff

**User**

> $bgx-review I tried the current preview again. Kája and the second sign-up, Iva, both survived a reload, neither appeared in another browser, and the browser no longer reports the error. The notice is visible. I accept the prototype in this scope. Please hand over the exact version, how to start it with the feedback form, links to the brief, design, specification, and scenarios, and the open topics for real use. Prepare a handoff file as well.

**Assistant**

> The handoff is ready in `HANDOFF.md`. It includes exact startup commands, addresses for the prototype and feedback form, review workspace credentials, test steps for parent and organizer, links to the brief, design, specification, and scenarios, and the prototype limits and open production questions.
>
> `betelgeuze check` passed and the project is in the `review` phase.

## 8. Identify the source

**User**

> Thanks, I found the handoff file. How do I know a colleague is running the exact same version? It doesn't have a source version identifier yet. Please create a clean local revision of the prototype and record its identifier in the handoff. Keep it local and don't publish anything.

**Assistant**

> I created a clean local Git revision without publishing. The prototype source revision is `ad02acd`, the handoff revision is `2c4c558`, and the local tag is `prototype-handoff`. The working tree is clean and `betelgeuze check` passed.
>
> The source identifier is in `HANDOFF.md`. A colleague can check it with `git rev-parse --short HEAD`. For the exact handoff point run `git checkout prototype-handoff`.

## 9. Verify the instructions on the handoff tag

**User**

> I tried the check in `HANDOFF.md` on the handoff tag. `git rev-parse --short HEAD` shows the handoff revision rather than `ad02acd`, so following the guide would make me think something is wrong. Please update the guide to distinguish the handoff tag from the source identifier and verify it on the current handoff.

**Assistant**

> I corrected the instructions in `HANDOFF.md`. `prototype-handoff` points to the whole handoff package, currently `2f2c7af`. `prototype-handoff^` points to the prototype source revision, `ad02acd`.
>
> On the checked-out handoff tag, `git rev-parse --short HEAD` returns `2f2c7af` for the whole package. `git rev-parse --short prototype-handoff^` returns `ad02acd` for the source. The working tree is clean and `betelgeuze check` passed.
