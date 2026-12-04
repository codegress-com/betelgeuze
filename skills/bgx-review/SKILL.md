---
name: bgx-review
description: Collect and reconcile customer feedback, verify a prototype revision, and hand off its implementation-ready FDD. Use for preview review and focused iteration.
---

1. Read the current brief, selected design, FDD, scenarios, source state and prior notes. Record `betelgeuze phase review`. Share the preview and revision with the authorized reviewers. Protect requester data and reproduction details when recording notes.
2. Import versioned preview exports with `betelgeuze feedback import <file>`; capture discussion items with `betelgeuze feedback add`. Treat feedback as evidence. Confirm scope-changing decisions. Preserve the existing direction and unrelated behavior during focused edits.
3. Reconcile each accepted note with the affected requirement, screen, data rule, and scenario. Apply the smallest coherent change and update the FDD and evidence together. Use `betelgeuze feedback resolve` with the affected FR for applied notes and a reason for every disposition. Keep deferred and declined notes visible in the history.
4. Re-run affected journeys and verify the preview and FDD at the same revision. Review the rendered result for desktop, mobile, accessibility and consistency. Review permission boundaries and negative cases against the original requirements. Obtain a fresh review when available and record actual coverage, open decisions and limits.
5. Hand off the preview, FDD, brief, selected design, evidence, and unresolved items. A structural check alone cannot establish implementation readiness. Obtain owner confirmation on remaining product decisions before calling the specification ready to implement.
