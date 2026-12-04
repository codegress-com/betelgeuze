[Betelgeuze](../README.md) / [Documentation](README.md) / Customer reviews

# Run a customer review

Give reviewers one journey to try, the preview URL, and the revision you want feedback on. Use the same revision in the invitation, preview build, and evidence log.

<picture>
  <source media="(max-width: 600px)" srcset="images/feedback-flow-mobile.svg">
  <img src="images/feedback-flow.svg" alt="Reviewers submit a note to the preview. The maintainer exports it and reconciles it in the project against the FDD and acceptance scenarios." width="100%">
</picture>

## Invite a reviewer

1. Set up a [private preview](../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) and assign verified accounts. Use a separate preview and feedback database for each group that may see the same notes.
2. Share a short task such as “Open an unassigned work order and assign a technician. Tell us where you got stuck.” Include the screen link and how to get access.
3. Link important product screens to the feedback form with an encoded relative path. For example, `/feedback?path=%2Fwork-orders` prefills `/work-orders`.

## Capture and triage notes

A reviewer opens **Feedback**, selects **Add feedback**, enters what they would change and the affected path, then selects **Submit feedback**. The build supplies the revision automatically. Signed-in members of that preview can read the queue, so include only details that the whole review group can see.

A maintainer can filter by text or status, select **Mark as reviewed** or **Reopen**, and export the complete queue with **Export JSON**.

<details>
<summary>See the feedback workspace on desktop and mobile</summary>

[Desktop queue](images/review-desktop.png) · [Mobile feedback form](images/review-mobile.png)

<picture>
  <source media="(max-width: 600px)" srcset="images/review-mobile.png">
  <img src="images/review-desktop.png" alt="The feedback workspace shows the path and revision associated with a note." width="100%">
</picture>

</details>

## Reconcile a review round

From the generated project root, import the download. You can also add notes from a call, with the same route and revision metadata.

```sh
betelgeuze feedback import ~/Downloads/betelgeuze-feedback.json
betelgeuze feedback add "Keep the work order filters on return." \
  --route /work-orders --revision review-03
betelgeuze feedback list
```

Record what happens to each note. Replace `FEEDBACK_ID` with the ID from the list. For `applied`, use an `FR-###` heading that already exists in your project's FDD.

```sh
betelgeuze feedback resolve FEEDBACK_ID applied --reference FR-004 \
  --reason "Preserve the filters when returning to the work order queue."
```

| Decision | When to use it |
| --- | --- |
| `applied` | The prototype, FDD requirement, and relevant scenario reflect the agreed change. |
| `deferred` | The team will decide or implement it in a later round. Record the reason. |
| `declined` | The team decided to retain the current behavior. Record the reason. |

**Reviewed** in the browser records that a maintainer saw the note. The CLI records the project's product decision. An import brings in the note, path, and revision as open project feedback. Re-importing the same export preserves an existing project disposition.

Run `betelgeuze status` to see the number of open notes, rerun affected scenarios, and record which revision the customer reviewed. Before sharing exports or committing feedback files, review them for confidential and personal information.

[← Prototype workflow](user-guide.md) · [Implementation handoff →](handoff.md)
