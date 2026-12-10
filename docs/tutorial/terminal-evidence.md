# Recorded terminal checks · Skutečné kontroly z terminálu

[English walkthrough](workbook.md) · [Český průchod](workbook-cs.md) · [Conversation](chat-log.md) · [Outputs](live-outputs.md)

These are selected excerpts from the actual commands used during the pilot. Commands are shortened in some excerpts. Angle brackets indicate placeholders and [pilot] replaces the local root. Multi-command entries show the exit code of the whole call.

Jde o výřezy skutečných příkazů z pilotu. Některé příkazy jsou zkrácené. Hodnoty ve špičatých závorkách fungují jako zástupné údaje, [pilot] označuje místní složku. U více příkazů uvádíme návratový kód celého volání.

## Existing folder rejected · Odmítnutá existující složka

[Turn 1](chat-log.md#1) / exit 1

```text
$ betelgeuze init <existing-folder> --name <name>
betelgeuze: [pilot]/betel-run already exists. Choose a new directory.
```

## Scaffold into a child folder · Založení ve vnitřní složce

[Turn 1](chat-log.md#1) / exit 0

```text
$ betelgeuze init betel-run/prototype --name <name>
Prototype created in betel-run/prototype.
```

## Missing acceptance scenario · Chybějící scénář

[Turn 1](chat-log.md#1) / exit 1

```text
$ betelgeuze status
qa/SCENARIOS.md needs at least one SC heading.
Invalid or undefined SC reference: SC-001
Invalid or undefined SC reference: SC-001
```

## Brief repaired · Opravené zadání

[Turn 2](chat-log.md#2) / exit 0

```text
$ betelgeuze check && betelgeuze status
FDD traceability passed.
Jarmark služby | brief | 0 open feedback item(s)
```

## Default build restricted · Omezené výchozí sestavení

[Turn 4](chat-log.md#4) / exit 2

```text
$ npm run typecheck && npm run lint && betelgeuze check && make verify
Creating an optimized production build ...
TurbopackInternalError: [project]/app/globals.css [app-client] (css)
- binding to a port
- Operation not permitted (os error 1)
```

## Alternate production build · Alternativní produkční sestavení

[Turn 4](chat-log.md#4) / exit 0

```text
$ npx next build --webpack
▲ Next.js 16.5.0 (webpack)
✓ Compiled successfully in 4.9s
  Generating static pages using 5 workers (0/4) ...
  Generating static pages using 5 workers (1/4)
  Generating static pages using 5 workers (2/4)
  Generating static pages using 5 workers (3/4)
✓ Generating static pages using 5 workers (4/4) in 188ms
```

## Import the note · Import připomínky

[Turn 5](chat-log.md#5) / exit 0

```text
$ betelgeuze feedback import jarmark-feedback-export.json
Imported 1. Preserved 0 existing.
```

## Record the feedback decision · Zápis rozhodnutí

[Turn 5](chat-log.md#5) / exit 1 (the following lint command failed / následující kontrola lintu selhala)

```text
$ betelgeuze feedback resolve <id> applied --reference FR-002 --reason <reason>
pb-pnyw0hixb789en7 marked applied.
```

## Check after fixing browser reload · Kontrola po opravě načítání

[Turn 6](chat-log.md#6) / exit 0

```text
$ betelgeuze check && betelgeuze status
FDD traceability passed.
Jarmark služby | review | 0 open feedback item(s)
```

## Final handoff and source revisions · Konečná identita předání a zdroje

[Turn 9](chat-log.md#9) / exit 0

```text
$ git rev-parse --short prototype-handoff
2f2c7af
$ git rev-parse --short prototype-handoff^
ad02acd
```

## Final browser check · Konečná kontrola v prohlížeči

```text
The confirmed place survives reload in the original browser, but another browser still sees a free place.
Browser errors after reload: 0
```
