# Jarmark spolu · záznam konverzace

[Podrobný průchod v češtině](workbook-cs.md)

[Česká minikniha](cs.md) · [English tutorial](README.md)

Záznam vstupů a odpovědí ze skutečné relace. Přechodná hlášení a surové výstupy nástrojů jsou vynechané. Absolutní lokální cesty jsou zkrácené.

This is the original Czech exchange. It omits intermediate tool progress and abbreviates absolute local paths. The English tutorial translates the exchanges it discusses.

## 1

**Uživatel · User**

> $bgx-start Potřebujeme jednodušší způsob, jak na školním jarmarku domluvit služby u stánků.

**Asistent · Assistant**

> Založil jsem prototyp v `prototype` a připravil:
>
> - `BRIEF.md`
> - `FDD.md`
> - scénář `SC-001`
>
> Kontrola traceability prošla.
>
> Nejdůležitější otázka: má návštěvník rezervovat konkrétní službu/čas u stánku, nebo poslat poptávku, kterou následně propojí organizátor? Po potvrzení můžeme pokračovat přes `bgx-design`.

## 2

**Uživatel · User**

> Myslím tím služby rodičů, kteří u stánku pomáhají. Rodič si má vzít volný čas a organizátor se má podívat, kde ještě někoho shání. Návštěvníci nic nerezervují.

**Asistent · Assistant**

> Doplnil jsem brief a FDD podle upřesnění:
>
> - návštěvníci nic nerezervují,
> - rodiče se přihlašují na volné dobrovolnické směny,
> - organizátor vidí obsazené a neobsazené směny podle stánků a časů,
> - přidány scénáře `SC-001` a `SC-002`.
>
> `betelgeuze check` nyní prochází. Další otevřená otázka je, zda rodič potřebuje účet, nebo se přihlásí jen jménem/kontaktem.

## 3

**Uživatel · User**

> Pro prototyp ať rodič zadá jen jméno nebo přezdívku, bez účtu a bez kontaktu. Používej smyšlená jména. Pokud to stačí k uzavření zadání, s tímhle rozsahem souhlasím a chci pokračovat k návrhu.

**Asistent · Assistant**

> Rozsah je uzavřený a návrhový směr je připraven v `DESIGN.md`.
>
> Návrh počítá s:
>
> - rodičovským pohledem „Pomáhám“,
> - organizačním pohledem „Organizuji“,
> - přihlášením pouze jménem/přezdívkou,
> - přehledem volných směn,
> - zvýrazněním míst, kde chybí pomoc,
> - responzivním seznamem místo zmenšené tabulky na mobilu.
>
> `betelgeuze check` prošel a projekt je ve fázi `design`. Dalším krokem je `bgx-build` — implementace hlavních toků.

## 4

**Uživatel · User**

> $bgx-build Tenhle návrh mi vyhovuje. Postav prosím prototyp. Až ho budu moct zkusit, ukaž mi, co mám otevřít a co vyzkoušet jako rodič i jako organizátor.

**Asistent · Assistant**

> Prototyp je postavený v `prototype`.
>
> Ověření:
>
> - `typecheck`, lint a `betelgeuze check` prošly.
> - Produkční webpack build prošel.
> - Automatický Turbopack build a spuštění serveru byly v sandboxu zablokované omezením `EPERM`.
>
> Pro spuštění lokálně:
>
> ```bash
> cd [pilot]/betel-run/prototype
> npm run dev
> ```
>
> Otevřete http://localhost:3000.
>
> Vyzkoušejte jako rodič:
>
> 1. Zůstaňte v pohledu **Pomáhám**.
> 2. U směny klikněte na **Chci pomoct**.
> 3. Zadejte například `Kája`.
> 4. Potvrďte **Přihlásit se na směnu**.
> 5. Obnovte stránku a ověřte, že změna zůstala uložená.
>
> Vyzkoušejte jako organizátor:
>
> 1. Přepněte na **Organizuji**.
> 2. Zkontrolujte celkové procento obsazení.
> 3. Najděte řádky označené **Chybí pomoc**.
> 4. Vraťte se do **Pomáhám**, přihlaste další směnu a ověřte, že se organizační přehled aktualizuje.

## 5

**Uživatel · User**

> $bgx-review Jako rodič jsem zkusil prázdné jméno a pak jsem se jako Kája přihlásil ke koláčům. Vidím Hotovo a v mém prohlížeči se místo obsadilo i po obnovení. V druhém prohlížeči ale zůstalo volné. V projektu máte jarmark-feedback-export.json z formuláře. Prosím zapracuj poznámku: náhled nemusí sdílet data, ale rodiče i organizátor musí na obrazovce vidět, že se změna týká jen tohoto prohlížeče. Jakmile to bude hotové, zkusím to znovu.

**Asistent · Assistant**

> Feedback je zapracovaný a označený jako vyřešený.
>
> Nyní obě role vidí trvalé upozornění:
>
> > Náhled prototypu: změny se ukládají jen v tomto prohlížeči.
>
> Po přihlášení rodič navíc uvidí stejnou informaci v potvrzení. Druhý prohlížeč zůstává samostatný podle očekávání.
>
> Ověření prošlo:
>
> - typecheck,
> - lint změněného souboru,
> - `betelgeuze check`,
> - traceability FDD.
>
> Můžete prototyp zkusit znovu stejným postupem.

## 6

**Uživatel · User**

> Upozornění jsem našel v obou pohledech a po novém přihlášení i v potvrzení. Místo zůstalo obsazené po obnovení. Při načtení ale prohlížeč zahlásil „Hydration failed because the server rendered text didn’t match the client.“ Můžeš opravit tuhle chybu před předáním, zachovat přihlášení po obnovení a dát mi vědět, co mám znovu zkusit?

**Asistent · Assistant**

> Hydration chyba je opravená.
>
> Zachoval jsem:
>
> - přihlášení po obnovení stránky,
> - lokální data v daném prohlížeči,
> - upozornění o lokálním rozsahu prototypu.
>
> Opravu ověřil typecheck, lint změněného souboru, webpack build a `betelgeuze check`.
>
> Zkuste prosím znovu:
>
> 1. Otevřít prototyp.
> 2. Obnovit stránku, kde už je Kája přihlášený ke koláčům.
> 3. Ověřit, že směna zůstane obsazená.
> 4. Přihlásit se na další volnou směnu.
> 5. Obnovit stránku a ověřit, že i druhé přihlášení zůstane zachované.
>
> Při načtení by se už hláška „Hydration failed…“ neměla objevit.

## 7

**Uživatel · User**

> $bgx-review Zkusil jsem aktuální náhled znovu: jméno Kája i druhá přihláška Iva zůstaly po obnovení, v jiném prohlížeči se neobjevily a prohlížeč už nehlásí chybu. Upozornění je vidět. Přijímám prototyp v tomto rozsahu. Předej mi prosím přesnou verzi, jak ho spustit včetně formuláře připomínek, odkazy na zadání, návrh, specifikaci a scénáře a otevřené věci pro skutečné použití. Připrav i soubor s předáním.

**Asistent · Assistant**

> Předání je připravené v `HANDOFF.md`.
>
> Obsahuje:
>
> - přesné příkazy ke spuštění,
> - adresy prototypu a formuláře připomínek,
> - přihlašovací údaje review workspace,
> - postup testu pro rodiče i organizátora,
> - odkazy na `zadání`, `návrh`, `specifikaci` a `scénáře`,
> - omezení prototypu a otevřené věci pro produkční použití.
>
> `betelgeuze check` prošel a projekt je ve fázi `review`.

## 8

**Uživatel · User**

> Díky, našel jsem soubor s předáním. Jak ale poznám, že kolega spouští přesně stejnou verzi? Zatím tam není identifikátor zdrojové verze. Prosím vytvoř čistou místní revizi prototypu a uveď její identifikátor v předávacím záznamu. Stačí místně, nic nezveřejňuj.

**Asistent · Assistant**

> Vytvořil jsem čistou místní git revizi bez publikování:
>
> - Zdrojová revize prototypu: `ad02acd`
> - Předávací revize: `2c4c558`
> - Lokální tag: `prototype-handoff`
> - Pracovní strom je čistý.
> - `betelgeuze check` prošel.
>
> Identifikátor zdrojové revize je uveden v `HANDOFF.md`. Kolega ho ověří:
>
> ```bash
> git rev-parse --short HEAD
> ```
>
> Pro přesný předávací bod:
>
> ```bash
> git checkout prototype-handoff
> ```

## 9

**Uživatel · User**

> Zkusil jsem ověření z HANDOFF.md na předávací značce. git rev-parse --short HEAD ukazuje předávací revizi, ne ad02acd, takže podle návodu bych si myslel, že je něco špatně. Uprav prosím návod tak, aby rozlišil kontrolu předávací značky od identifikace zdrojové verze, a ověř ho na aktuálním předání.

**Asistent · Assistant**

> Návod jsem opravil v `HANDOFF.md`.
>
> Nyní rozlišuje:
>
> - `prototype-handoff` → celý předávací balík, aktuálně `2f2c7af`
> - `prototype-handoff^` → zdrojová revize prototypu, `ad02acd`
>
> Ověření:
>
> ```bash
> git checkout prototype-handoff
> git rev-parse --short HEAD
> # 2f2c7af — celý předávací balík
>
> git rev-parse --short prototype-handoff^
> # ad02acd — zdrojová revize prototypu
> ```
>
> Pracovní strom je čistý a `betelgeuze check` prošel.
