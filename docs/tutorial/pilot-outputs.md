# Shift Desk pilot outputs

[English tutorial](README.md) · [Český návod](cs.md)

Excerpts from the local tutorial prototype. The preview simulates product roles and sign-up persistence. The feedback note was submitted, exported, and resolved using the review workspace and CLI.

Ukázky z místního prototypu. Role a ukládání registrací jsou simulované. Připomínka prošla skutečným formulářem, exportem a vyřízením.

## Feedback decision · Vyřízení připomínky

A subset of the project feedback record. The local runner used the revision label `local` for the preview.

```json
{
  "message": "Show whether Alex’s confirmation survives a reload. We mistook the preview for a saved roster.",
  "route": "/",
  "revision": "local",
  "status": "applied",
  "reference": "FR-002",
  "reason": "Label the roster confirmation as session-only; persistent sign-ups remain an implementation requirement."
}
```

## Requirement mapping · Propojení požadavku

`docs/FDD.md`

| Requirement | Function | Business rule | Acceptance | Scenario |
| --- | --- | --- | --- | --- |
| REQ-002 | FR-002 | BR-001 | AC-001 | SC-001 |

## Scenario · Scénář

`qa/SCENARIOS.md`

```text
SC-001 Claim the packing shift and inspect the roster
Open the preview as a volunteer, then claim the open packing shift (AC-001). Check the confirmation, switch to coordinator, look for Alex Morgan, and reload. The result is session-only.
```

The revised prototype at `f929b1f` passed the traceability check and the browser exercise. It retained session-only state and explained the reset. A production identity provider, storage and concurrency rules still require decisions.

Upravený prototyp ve verzi `f929b1f` prošel kontrolou vazeb požadavků i zkouškou v prohlížeči. Skutečné přihlašování, ukládání a souběžné přihlášky na směnu zůstaly k rozhodnutí.
