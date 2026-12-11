[Betelgeuze](../../README.md) · [Dokumentace](README.md) · [English](../en/reference.md)

# Reference Betelgeuze

| Příkaz nebo dovednost | Účel |
| --- | --- |
| `betelgeuze init DIRECTORY --name "Project name"` | Vytvoří projekt v nové složce |
| `betelgeuze status` | Ukáže fázi a počet otevřených připomínek |
| `betelgeuze check` | Prověří ID požadavků a jejich vazby na scénáře ve FDD |
| `betelgeuze feedback import FILE` | Načte export připomínek |
| `betelgeuze feedback list` | Vypíše připomínky a uložená rozhodnutí |
| `bgx-start`, `bgx-design`, `bgx-build`, `bgx-review` | Vedou zadáním, návrhem, tvorbou a review |

Ve vygenerovaném projektu je zadání v `docs/BRIEF.md`, návrh v `docs/DESIGN.md`, funkční specifikace v `docs/FDD.md`, scénáře v `qa/SCENARIOS.md` a projektové připomínky v `.betelgeuze/feedback/`.

[Úplný přehled příkazů, rozhodnutí a cílů Make](../cli.md) a [dokumentace vývoje](../development.md) jsou anglicky.

Rozhodnutí uložte příkazem `betelgeuze feedback resolve ID DECISION --reason "Důvod"`. Místo `DECISION` zadejte `applied` pro zapracování, `deferred` pro odložení nebo `declined` pro zamítnutí. U `applied` přidejte `--reference FR-ID` s ID existujícího požadavku ve FDD.
