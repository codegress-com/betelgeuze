[Betelgeuze](../../README.md) · [Dokumentace](README.md) · [English](../en/reference.md)

# Reference Betelgeuze

## Dovednosti v chatu

V Codexu zadejte před název dovednosti `$`, v Claude Code použijte `/`. Ostatní kompatibilní asistenti mají vlastní nabídku dovedností nebo zápis příkazů.

| Dovednost | Účel |
| --- | --- |
| `bgx-start` | Připraví a projedná zadání a první funkční specifikaci. |
| `bgx-design` | Porovná vizuální směry a prověří rozvržení hlavního scénáře. |
| `bgx-build` | Vytvoří prototyp a aktualizuje specifikaci i podklady ke scénářům. |
| `bgx-review` | Sesbírá a vyhodnotí připomínky, zkontroluje revizi a předá funkční specifikaci. |

## Příkazy v terminálu

Projektové příkazy spouštějte ze složky vygenerovaného prototypu nebo z její podsložky. Nápovědu zobrazí `betelgeuze COMMAND --help` a `betelgeuze feedback ACTION --help`.

| Příkaz | Účel |
| --- | --- |
| `betelgeuze -h` / `betelgeuze --help`, `betelgeuze --version` | Zobrazí nápovědu nebo verzi. |
| `betelgeuze init DIRECTORY --name "Project name"` | Založí nový projekt ve fázi `brief`. |
| `betelgeuze install-skills DIRECTORY` | Přidá čtyři dovednosti a zachová existující kopie. |
| `betelgeuze status` | Ukáže fázi a počet otevřených připomínek. |
| `betelgeuze phase PHASE` | Nastaví fázi `brief`, `design`, `prototype` nebo `review`. |
| `betelgeuze check` | Prověří strukturu a vazby mezi zadáním, funkční specifikací a scénáři. |
| `betelgeuze feedback add MESSAGE --route PATH --revision REVISION` | Přidá připomínku k cestě, například `/orders`, a uvedené revizi. |
| `betelgeuze feedback import FILE` | Načte JSON export verze 1 z náhledu. |
| `betelgeuze feedback list [--json]` | Vypíše připomínky a rozhodnutí. Pro automatizaci použijte JSON. |
| `betelgeuze feedback resolve ID DECISION --reason REASON [--reference FR-ID]` | Zaznamená zapracování (`applied`), odklad (`deferred`) nebo zamítnutí (`declined`). Pro `applied` uveďte ID existujícího požadavku ve FDD. |

Ve vygenerovaném projektu je zadání v `docs/BRIEF.md`, návrh v `docs/DESIGN.md`, funkční specifikace v `docs/FDD.md`, scénáře v `qa/SCENARIOS.md` a projektové připomínky v `.betelgeuze/feedback/`.

## Make

| Příkaz Make | Účel |
| --- | --- |
| `make help`, `make doctor`, `make docs` | Zobrazí nápovědu, zkontroluje nástroje nebo otestuje dokumentaci. Pouze v repozitáři Betelgeuze. |
| `make install` | Nainstaluje závislosti npm a předepsanou verzi PocketBase. |
| `make run`, `make demo` | Spustí místní náhled s prázdným seznamem připomínek nebo ukázku s fiktivními daty. |
| `make build`, `make lint`, `make test` | Sestaví výchozí aplikaci, zkontroluje kód a typy nebo spustí testy. |
| `make verify` | Spustí lint, build a testy. Ve zdrojovém repozitáři zahrne i kontrolu CLI a dokumentace. |
| `make security-check`, `make license-check` | Zkontroluje bezpečnostní hlášení npm nebo licence závislostí v uzamčeném seznamu npm. |

Pro změnu místního portu použijte `make run WEB_PORT=3100 DB_PORT=8191`. Tytéž proměnné fungují také u `make demo`. Úplný seznam licencí závislostí npm vypíše `make license-check LICENSE_FLAGS=--all`.

Ve složce prototypu lze také spustit `npm run dev`, `npm run build`, `npm run start`, `npm run lint`, `npm run typecheck` a `npm test`. Příkaz `make run` spustí náhled i PocketBase najednou.

[Dokumentace vývoje v angličtině](../development.md)
