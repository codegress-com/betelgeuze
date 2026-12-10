[Betelgeuze](../../README.md) · [English](earlier-example.md)

# Navrhněte přihlašování na dobrovolnické směny

Z nápadu pro potravinovou výdejnu vznikne prototyp, který si lze proklikat, a zadání pro tým, který podle něj může aplikaci postavit. Vyzkoušíte dvě role. Dobrovolník si vezme směnu a koordinátor jej uvidí v rozpisu. Pak podle jedné připomínky upravíte prototyp i specifikaci.

**Kam dál:** [Instalace a otevření projektu](#1-instalace-a-otevření-projektu) · [Ujasnění zadání](#2-ujasnění-zadání) · [Návrh a první zkouška](#3-návrh-a-první-zkouška) · [Připomínka a revize](#4-připomínka-a-revize) · [Předání](#5-předání) · [Praktické tipy](#6-praktické-tipy)

Zprávy v chatu si můžete zkopírovat. Snímky, připomínka a výsledky pocházejí z místního pilotu **Shift Desk**. Dvě role v produktu jsou simulované. Pro sběr připomínek v místním náhledu se přihlašujete skutečným účtem recenzenta nebo správce.

## 1. Instalace a otevření projektu

Na macOS a Linuxu otevřete Terminál. Ve Windows použijte terminál Ubuntu v [prostředí WSL](https://learn.microsoft.com/cs-cz/windows/wsl/install). Asistenta, nástroje i projekt mějte v tomtéž prostředí. Nainstalujte [Node.js řady 22](https://nodejs.org/en/download), [Python 3.9 nebo novější](https://www.python.org/downloads/), Git a Make. Pokud `node --version` ukáže jinou hlavní verzi, před spuštěním náhledu přepněte na 22.

**V terminálu** spusťte instalaci a ověřte, že příkaz funguje.

```sh
npm install --global @codegress/betelgeuze@latest
betelgeuze --help
```

V nápovědě hledejte `init`, `install-skills` a `check`. Podle svého asistenta spusťte jeden instalační příkaz:

- Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
- Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

Asistenta restartujte. Otevřete v něm složku, kam chcete své projekty ukládat. Dovednosti `bgx-*` spouštějte **v chatu asistenta**. Použijte nabídku dovedností, v Codexu napište `$bgx-start` nebo v Claude Code `/bgx-start`. Stejným způsobem se spouštějí další dovednosti.

[Všechny možnosti instalace](../install.md) · [Řešení problémů s instalací](../troubleshooting.md)

## 2. Ujasnění zadání

Spusťte `bgx-start` a popište problém, ze kterého vycházíte.

> V potravinové výdejně obsazujeme dobrovolnické směny přes zprávy. Lidé se pořád ptají, kde ještě chybí pomoc. Chci zkusit jednoduché přihlašování a umožnit koordinátorovi vidět, kdo se přihlásil.

Až přijde otázka, co přesně mají lidé při zkoušce udělat, použijte příklad:

> Alex se má přihlásit na poslední místo na směně balení. Příjem zeleniny už je plný. Koordinátor uvidí, že Alex přibyl v rozpisu balení. Použij vymyšlená jména a směny, vše na mém počítači. Obě role i rozpis můžeme v prototypu simulovat.

Asistent může založit složku `shift-desk` a napsat `docs/BRIEF.md` i začátek `docs/FDD.md`, tedy popisu požadovaného chování. Než zadání potvrdíte, najděte v něm obě činnosti a domluvu o datech a simulacích. Složku můžete vytvořit také sami příkazem `betelgeuze init shift-desk --name "Shift Desk"` z nadřazené složky. Pak ji otevřete v asistentovi a spusťte dovednost.

## 3. Návrh a první zkouška

Ve složce projektu spusťte `bgx-design`. Pokud máte logo nebo barvy, předejte je a popište, jak má hlavní úkol fungovat.

> Dobrovolník prohlíží směny na telefonu. Datum, čas, počet míst a akce ať jsou vedle sebe. Použij střídmou lesní zelenou. Potřebuju odlišit plnou směnu od té, na kterou už jsem přihlášený. Koordinátor má mít vlastní rozpis.

Porovnejte návrhy na stejném příkladu směny. Na šířce telefonu najděte volné místo i stav po přihlášení. Vybraný návrh a jeho omezení nechte zapsat do `docs/DESIGN.md`.

Spusťte `bgx-build`. Pro první spuštění zadejte ve složce projektu `make install` a pak `make run`. Asistent to může spustit za vás. Otevřete místní adresu, kterou vypíše terminál. Po dobu zkoušení jej nechte otevřený. Až skončíte, stiskněte **Ctrl+C**.

**Zkuste sami.** U směny **Receive produce delivery** ověřte, že tlačítko **Shift full** je neaktivní. U **Pack pantry orders** stiskněte **Claim shift**. Očekávejte **You’re booked**. Přepněte na **Coordinator** a najděte Alexe. Obnovte stránku. Ukázkový rozpis se vrátí do počátečního stavu. Zeptejte se, která data přežijí obnovení stránky, které účty jsou simulované a co bude skutečná aplikace ukládat.

## 4. Připomínka a revize

Běžící náhled nabízí odkaz **Feedback**. Přihlaste se jako `reviewer@betelgeuze.dev` s místním heslem `betelgeuze-demo`. Zvolte **Add feedback**, nastavte cestu `/` a popište problém:

> Napište, jestli Alexovo potvrzení přežije obnovení stránky. Ukázkový rozpis jsme považovali za uložený.

Odhlaste se a přihlaste jako `admin@betelgeuze.dev` se stejným místním heslem. Stáhněte soubor přes **Export JSON**. Snímek ukazuje anglické znění této připomínky použité v pilotu, její cestu a revizi.

![Fronta připomínek s poznámkou k rozpisu a akcí Export JSON](images/shift-feedback.webp)

Spusťte `bgx-review` a předejte asistentovi export. V pilotu chceme v prototypu vysvětlit dočasný stav, ale do specifikace zapsat trvalé uložení pro skutečný produkt.

> Zapracuj připomínku. Rozpis koordinátora má ukázat „Confirmed for this session“. Dobrovolníkovi po přihlášení na směnu napiš, že obnovení stránky resetuje náhled. Uprav FDD a scénář. Produkční přihlášení a dobu uchování zatím nech otevřené.

Ze složky projektu lze export také importovat a vypsat v terminálu.

```sh
betelgeuze feedback import "$HOME/Downloads/betelgeuze-feedback.json"
betelgeuze feedback list
```

Pokud má stažený soubor jiný název, použijte skutečný název. V pilotu skončila připomínka jako `applied` s odkazem na požadavek `FR-002`. Nechte si ukázat rozhodnutí, dotčený požadavek a výsledek opakované zkoušky. Stav **Reviewed** v prohlížeči znamená, že se někdo poznámkou zabýval. O tom, co se skutečně změnilo nebo odložilo, rozhoduje záznam v projektu.

![Mobilní náhled s obsazenou směnou a upozorněním, že obnovení stránky vrátí ukázku na začátek](images/shift-claim-mobile.webp)

Než pozvete někoho mimo svůj počítač, připravte [soukromý náhled a účty recenzentů](../../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview).

## 5. Předání

Požádejte asistenta, aby spustil `betelgeuze check`. V pilotu kontrola upozornila na chybějící sekci **Traceability**, kde se propojují požadavky a testovací scénáře. Po doplnění nadpisu kontrola prošla. Zda jsou pravidla dost přesná pro skutečnou implementaci, posuďte se zadavatelem.

Nechte si ukázat jeden úplný příklad. Pod `REQ-002` je potřeba koordinátora, `FR-002` ji rozepisuje jako chování rozpisu, `BR-001` určuje pravidlo kapacity, `AC-001` pozorovatelný výsledek a `SC-001` postup zkoušky v prohlížeči. Znovu vyzkoušejte plnou směnu i přihlášení a kontrolu rozpisu. Poznámky a výsledky zkoušek spojte s verzí, kterou tým skutečně viděl.

Spolu s verzí zdrojového kódu, návodem ke spuštění a otevřenými otázkami předejte:

- `docs/BRIEF.md` s problémem, uživateli a rozsahem.
- `docs/DESIGN.md` s vybraným rozvržením a chováním na různých šířkách.
- `docs/FDD.md` s chováním skutečné aplikace a způsobem, jak je předvádí prototyp.
- `qa/SCENARIOS.md` s kroky a očekávanými výsledky pro zkoušení.

V příkladu zůstávají otevřené přístupy do skutečné aplikace, trvalé ukládání, doba uchování a souběžná přihlášení. Než zadání označíte za připravené k realizaci, rozhodněte o nich se zadavatelem.

## 6. Praktické tipy

- **Začněte činností uživatele.** „Potřebuju rozeznat plnou směnu od té, na kterou už jsem zapsaný“ říká, jak výsledek ověřit.
- **Zkoušejte i nepohodlné situace.** Zkuste plnou směnu, obnovu stránky nebo přepnutí role. Ptejte se, co se mění na obrazovce a co v datech.
- **Připomínku pište tak, aby šla zopakovat.** Uveďte obrazovku, krok, výsledek a co jste očekávali. Rozsah měňte po dohodě se zadavatelem.
- **Vracejte se do stejné složky.** `betelgeuze status` ukáže fázi a počet otevřených připomínek. Nechte asistenta nejdřív přečíst zadání, návrh a poslední rozhodnutí.
- **Dočasné chování přiznejte přímo u akce.** Recenzent má předem vědět, co se resetuje. Skutečné požadavky pak patří do FDD.

[Prohlédněte si výstupy ze skutečného pilotu](pilot-outputs.md)

[Sběr zpětné vazby](../review.md) · [Podrobnosti k předání](../handoff.md) · [Řešení problémů](../troubleshooting.md)
