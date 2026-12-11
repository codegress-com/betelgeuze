[Betelgeuze](../../README.md) · [Dokumentace](README.md) · [English](../en/how-to.md)

# Pracujte s prototypem

## Založte vlastní prototyp

Po [instalaci příkazu a dovedností](install.md) spusťte v nadřazené složce `betelgeuze init field-work-orders --name "Field work orders"`. Vytvořenou složku otevřete v asistentovi. V Codexu použijte `$bgx-start`, v Claude Code `/bgx-start`. Dohodněte se, který pracovní postup má prototyp ukázat. Potom samostatně spusťte `bgx-design`, `bgx-build` a `bgx-review`. Místní náhled z vygenerovaného projektu otevřete pomocí `make install` a `make run`.

## Sesbírejte a vyhodnoťte připomínky

Pro zákazníky [připravte soukromý náhled](../../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) podle anglického návodu a přidělte ověřené účty. Každému popište úkol a uveďte revizi, kterou má zkusit. V prohlížeči seznam připomínek exportujte a v projektu spusťte `betelgeuze feedback import FILE` a `betelgeuze feedback list`. Místo `FILE` vložte cestu ke staženému souboru. Zaznamenejte každé rozhodnutí s důvodem. Zapracovanou připomínku spojte s existujícím požadavkem ve FDD. [Podrobný postup připomínkování v angličtině](../review.md).

## Předejte dohodnutou revizi

Spusťte `betelgeuze check` a příslušné kontroly přes Make. Předejte dohodnutou revizi, funkční náhled, FDD a scénáře převzetí. Popište případné simulované integrace. [Ukázka předání v angličtině](../handoff.md).

Pokud jsou výchozí porty obsazené, zastavte ukázku nebo nastavte volné porty pomocí `make run WEB_PORT=3100 DB_PORT=8191`. V prohlížeči otevřete nastavený webový port. [Další řešení potíží v angličtině](../troubleshooting.md).
