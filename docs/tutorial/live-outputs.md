# Outputs from the live session · Výstupy ze skutečného běhu

[Detailed walkthrough](workbook.md)

[English tutorial](README.md) · [Česká minikniha](cs.md) · [Czech transcript](chat-log.md)

The excerpts below were produced in the new workspace.

Následující ukázky vznikly v novém projektu.

## `docs/BRIEF.md`

``````text
## Purpose

Navrhnout jednodušší způsob, jak na školním jarmarku obsadit služby rodičů u stánků.

Primární uživatelé jsou rodiče, kteří pomáhají u stánků, a organizátor jarmarku. Organizátor potřebuje vidět, kde ještě chybí pomoc; rodič si vybírá volný čas, kdy může pomoci.


### REQ-001 Rodič si vybere volný čas u stánku

- **Zdroj:** přímé zadání uživatele v chatu, 10. 12. 2026.
- **Upřesnění uživatele:** služby zajišťují rodiče, kteří u stánků pomáhají. Rodič si má vzít volný čas.
- **Prototyp:** rodič uvidí stánky a volné směny, vybere čas a potvrdí svou pomoc.


### REQ-002 Organizátor najde neobsazená místa

- **Upřesnění uživatele:** organizátor se má podívat, kde ještě někoho shání.
- **Prototyp:** organizátor uvidí přehled směn podle stánků a zvýrazněné mezery v obsazení.


### DEC-002 Potvrzení briefu

Potvrzeno uživatelem v chatu: pro prototyp rodič zadává jen jméno nebo přezdívku, bez účtu a bez kontaktu; používají se smyšlená jména. Uživatel schválil tento rozsah a požádal o pokračování k návrhu.
``````

## `docs/DESIGN.md`

``````text
## Layout decision

Zvolený směr: **Tandem upravený pro školní jarmark** — z knihovny vizuálních směrů přebírám jasné oddělení pracovních stavů a přehledné skupiny, nikoli fiktivní branding. Hlavní navigace má dvě role:

1. **Pomáhám** — rodič si prohlíží volné směny a přihlásí se jménem/přezdívkou.
2. **Organizuji** — organizátor vidí, kde jsou mezery.

Na desktopu je vlevo úzká navigace a vpravo pracovní plocha. Na mobilu se navigace změní na horní přepínač; směny se zobrazí jako prioritizovaný seznam, nikoli jako zmenšená tabulka.

Toto rozhodnutí podporuje dvě jasně oddělené úlohy a zabraňuje tomu, aby rodič omylem viděl organizační data. Trade-off: role-switcher je jednodušší než autentizace, ale prototyp záměrně neřeší skutečné řízení přístupu.
``````

## `docs/FDD.md`

``````text
## Traceability

| Requirement | Function | Business rule | Acceptance | Scenario |
| --- | --- | --- | --- | --- |
| REQ-001 | FR-001, FR-002 | BR-001 | AC-001, AC-002 | SC-001 |
| REQ-002 | FR-003 | BR-001 | AC-003 | SC-002 |
``````

## `qa/SCENARIOS.md`

``````text
### SC-001 Rodič se přihlásí na volnou směnu

- **Scope / acceptance:** REQ-001; AC-001, AC-002.
- **Počáteční stav:** rodič, syntetické stánky a alespoň jedna volná směna.
- **Akce:** otevře přehled, vybere volnou směnu, zadá smyšlené jméno nebo přezdívku a potvrdí pomoc.
- **Očekávaný výsledek:** vidí stánek, datum a čas potvrzené směny.
- **Rozsah dat:** potvrzení jasně říká, že změna platí jen v tomto prohlížeči; trvalé upozornění je viditelné i v organizačním pohledu.
- **Negativní stav:** při chybě odeslání zůstane v kontextu služby a může akci opakovat.
- **Poznámka:** návštěvníci nic nerezervují; jde o přihlášení rodiče na dobrovolnickou směnu.
- **Provedení:** přijato uživatelem v aktuální revizi. Ověřeno: prázdné jméno je odmítnuto, jméno `Kája` se uloží, potvrzení obsahuje lokální rozsah a přihlášení přežije obnovení bez hydration chyby.


### SC-002 Organizátor najde neobsazenou směnu

- **Scope / acceptance:** REQ-002; AC-003.
- **Počáteční stav:** organizátor, několik stánků a směny s různým stavem obsazení.
- **Akce:** otevře organizační přehled a vyfiltruje nebo vyhledá neobsazené směny.
- **Očekávaný výsledek:** mezery jsou zřetelné podle stánku a času.
- **Provedení:** přijato uživatelem v aktuální revizi. Ověřeno: druhá přihláška `Iva` se promítne v organizátorském pohledu; jiný prohlížeč zůstane oddělený a upozornění o lokálním náhledu je viditelné.
``````

## `HANDOFF.md`

``````text
# Předání prototypu — Jarmark spolu

## Přijatá verze

Projekt: `Jarmark služby`
Fáze: `review`
Rozsah: přijat uživatelem v aktuální revizi.

Předávací značka: `prototype-handoff`. Tato značka označuje celý předávací balík včetně tohoto dokumentu. Zdrojová revize prototypu je její rodič `ad02acd` (`Accept Jarmark spolu prototype handoff`). Obě revize jsou pouze místní a nebyly publikovány do vzdáleného repozitáře.

### Jak ověřit identitu

Po přepnutí na předání:

```sh
git checkout prototype-handoff
git rev-parse --short HEAD
# výsledek je identifikátor celého předávacího balíku
```

Zdrojovou revizi prototypu ověříte zvlášť:

```sh
git rev-parse --short prototype-handoff^
# očekává se ad02acd — identifikátor zdrojové revize prototypu
```

Je tedy v pořádku, že první příkaz vrátí `2c4c558`, nikoli `ad02acd`. Pro spuštění a kontrolu celého předání používejte značku `prototype-handoff`.

Toto je funkční preview pro ověření toku dobrovolnických směn rodičů. Není to produkční aplikace.

## Spuštění

Požadavky: Node.js 22, Python 3.9+, Make.

```sh
cd [pilot]/betel-run/prototype
make install
make demo
```

Otevřete http://127.0.0.1:3000.

`make demo` spouští lokální preview s PocketBase review workspace. Pro běžný start bez demo dat použijte `make run`. Pokud je port 3000 obsazený:

```sh
make demo WEB_PORT=3001
```

Pak otevřete http://127.0.0.1:3001.

## Co vyzkoušet

### Rodič — `/`

1. V pohledu **Pomáhám** klikněte na volnou směnu.
2. Odešlete prázdné jméno — formulář ho odmítne.
3. Zadejte například `Kája` a přihlášení potvrďte.
4. Ověřte potvrzení `Hotovo` i upozornění, že změna platí jen v tomto prohlížeči.
5. Obnovte stránku. Směna zůstane obsazená.

### Organizátor — `/`

1. Přepněte na **Organizuji**.
2. Ověřte počet obsazených míst a řádky `Chybí N`.
3. Přihlaste další směnu jako `Iva` v pohledu **Pomáhám**.
4. Vraťte se na **Organizuji** a ověřte změnu přehledu.
5. Otevřete stejnou adresu v jiném prohlížeči. Uvidíte samostatná syntetická data; trvalé upozornění tento rozdíl vysvětluje.

### Připomínky — `/feedback`

1. Otevřete http://127.0.0.1:3000/feedback.
2. Přihlaste se pomocí `admin@betelgeuze.dev` nebo `reviewer@betelgeuze.dev`.
3. Heslo: `betelgeuze-demo`.
4. Klikněte na **Add feedback**, ponechte cestu `/`, napište připomínku a odešlete ji.
5. Připomínky lze v review workspace filtrovat, označit jako reviewed a exportovat jako JSON.

## Odkazy na podklady

- [Zadání a brief](docs/BRIEF.md)
- [Vizuální návrh](docs/DESIGN.md)
- [Funkční specifikace](docs/FDD.md)
- [Akceptační scénáře](qa/SCENARIOS.md)
- [Review workspace guide](docs/REVIEW-WORKSPACE.md)
- [Importovaný feedback](jarmark-feedback-export.json)

## Ověření přijaté verze

Prošly:

- `npm run typecheck`
- `npx eslint app/page.tsx`
- `npx next build --webpack`
- `betelgeuze check`
- ruční scénáře rodiče a organizátora podle `SC-001` a `SC-002`

Byla opravena hydration chyba: lokální data se načítají až po prvním stejném serverovém/klientském renderu. Přihlášení po obnovení zůstává zachované.

## Otevřené věci pro skutečné použití

1. Nahradit `localStorage` serverovou datovou vrstvou (PocketBase nebo jiný schválený backend), aby rodiče a organizátor sdíleli jeden stav.
2. Navrhnout skutečné přístupové role organizátora a pravidla pro zápis, změnu a rušení přihlášek.
3. Rozhodnout, zda bude rodič po přihlášení potřebovat možnost své směny upravit nebo zrušit.
4. Vyřešit ochranu proti současnému obsazení posledního místa dvěma rodiči.
5. Zvolit produkční identitu rodiče a případný kontakt/notifikace; tyto údaje jsou nyní záměrně mimo rozsah.
6. Doplnit skutečné scénáře s ostrým backendem, přístupovými pravidly, zálohováním, monitoringem a testy na podporovaných zařízeních.

## Omezení prototypu

- Všechna jména a data jsou smyšlená.
- Jiný prohlížeč nebo zařízení nesdílí změny; je to záměrně a je to viditelně označeno.
- Nejsou zapojené platby, notifikace, účty rodičů ani školní systémy.
``````

![Transcript view of the handoff reply identifying the local tag and prototype source revision](images/live-handoff-chat.webp)

## Feedback decision · Rozhodnutí o připomínce

```json
{
  "message": "Po přihlášení vidím Hotovo, ale na druhém zařízení je místo stále volné. Napište u potvrzení, že jde o náhled a změna zůstává jen v tomto prohlížeči.",
  "route": "/",
  "revision": "local",
  "status": "applied",
  "reference": "FR-002",
  "reason": "Přidáno trvalé upozornění v obou rolích a stejná informace v potvrzení po přihlášení; lokální persistence zůstává záměrná."
}
```

## Final browser check · Závěrečná zkouška v prohlížeči

```text
The confirmed place survives reload in the original browser, but another browser still sees a free place.
Browser errors after reload: 0
```
