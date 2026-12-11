[Betelgeuze](../../README.md) · [Dokumentace](README.md) · [English](../en/tutorial.md)

# Vytvořte prototyp přihlášení na workshop

## Založte projekt

[Nainstalujte Betelgeuze a připojte asistenta](install.md). V terminálu otevřete složku, kam chcete nový projekt uložit, a spusťte:

```sh
betelgeuze init workshop-signup --name "Workshop sign-up"
```

Složku `workshop-signup` otevřete v asistentovi. Každou dovednost spusťte v chatu samostatně. Příklady používají zápis pro Codex. V Claude Code nahraďte úvodní `$` lomítkem `/`.

1. Spusťte `$bgx-start` a popište úkol: „Účastník potřebuje najít workshop s volnou kapacitou, přihlásit se a vidět potvrzení. Chci si také vyzkoušet, co se stane, když už je obsazeno.“ Podrobnosti doplňujte podle otázek. Použijte fiktivní workshopy a vynechte skutečné platby a e-maily. Ověřte, že dohoda je v souboru `docs/BRIEF.md`.
2. Spusťte `$bgx-design`. Požádejte o náhled seznamu, přihlášky a potvrzení na úzkém displeji. Vyberte návrh, kde jsou volná místa snadno k nalezení. Obsazený workshop by měl mít viditelný stav a jasný další krok.
3. Spusťte `$bgx-build`. V terminálu otevřeném ve složce projektu spusťte `make install` a potom `make run`. Otevřete vypsanou místní adresu. Přihlaste se na workshop s volným místem a potom zkuste obsazený. Potvrzení má účastník dostat jen v prvním případě.
4. Spusťte `$bgx-review` a popište, co se při zkoušce stalo. Pokud nebylo jasné, že je workshop obsazený, popište, kde jste zaváhali a co jste čekali. Ověřte upravený náhled a zkontrolujte, že `docs/FDD.md` a `qa/SCENARIOS.md` odpovídají dohodě.

Výsledkem je klikací prototyp a dva scénáře, které si může přebírající tým prakticky zkusit. [Postup předání](how-to.md#předejte-dohodnutou-revizi) popisuje, co mu připravit.

## Vyzkoušejte připomínkování v místní ukázce

Použijte macOS, Linux nebo WSL a nástroje z [instalační stránky](install.md). Pro tuto zkoušku potřebujete místní kopii repozitáře. Ukázka obsahuje stránku s připomínkami a zkušební účty.

1. V terminálu v hlavní složce repozitáře postupně spusťte `make doctor`, `make install` a `make demo`. Terminál nechte otevřený.
2. Otevřete [stránku s připomínkami](http://127.0.0.1:3000/feedback?path=%2F). Přihlaste se jako `reviewer@betelgeuze.dev` s heslem `betelgeuze-demo`. Tyto údaje patří k místní ukázce.
3. Vyberte **Add feedback**. Napište „Hlavní tlačítko by mělo být na telefonu snadněji k nalezení“, ponechte cestu `/` a vyberte **Submit feedback**.
4. Obnovte stránku. Zkontrolujte, že připomínka zůstala v seznamu a má označení **Revision local**.
5. Odhlaste se. Přihlaste se jako `admin@betelgeuze.dev` se stejným heslem. Označte připomínku jako přečtenou a použijte **Export JSON**.

Ukázku ukončíte stiskem **Ctrl+C** v terminálu. Máte uloženou připomínku a export seznamu. [Založte vlastní prototyp](how-to.md#založte-vlastní-prototyp).
