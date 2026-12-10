[Betelgeuze](../../README.md) · [English](README.md) · [Původní přepis chatu](chat-log.md)

# Navrhněte rozpis dobrovolníků na školní jarmark

[Přečtěte si podrobný průchod se skutečnými rozhodnutími, chybami a výstupy každé fáze](workbook-cs.md)

Projdete skutečnou relací Betelgeuze od nové složky. V chatu jsem vystupoval jako organizátor jarmarku a odpovídal postupně na otázky. Celý původní přepis je odkázaný nahoře.

**V tomto návodu**

[1. Instalace a otevření pracovní složky](#1-instalace-a-otevření-pracovní-složky) · [2. Ujasněte, kdo má co udělat](#2-ujasněte-kdo-má-co-udělat) · [3. Posuďte návrh a vyzkoušejte výsledek](#3-posuďte-návrh-a-vyzkoušejte-výsledek) · [4. Odešlete připomínku a změnu znovu vyzkoušejte](#4-odešlete-připomínku-a-změnu-znovu-vyzkoušejte) · [5. Přijměte ověřenou verzi a vyžádejte si předání](#5-přijměte-ověřenou-verzi-a-vyžádejte-si-předání)

## 1. Instalace a otevření pracovní složky

Na macOS nebo Linuxu otevřete Terminál, ve Windows použijte pro náhled terminál Ubuntu ve WSL. V prostředí asistenta potřebujete Node.js **řady 22**, Python 3.9 nebo novější, Git a Make. Jednotlivé kroky popisuje [podrobná instalace](../install.md).

V terminálu spusťte instalaci a ověřte, že se zobrazí nápověda:

```sh
npm install --global @codegress/betelgeuze@latest
betelgeuze --help
```

Nainstalujte dovednosti podle toho, jakého asistenta používáte. Pak ho restartujte.

- Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
- Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

Otevřete složku, kde má vzniknout prototyp. Dovednost se spouští v chatu. Použijte nabídku, `$bgx-start` v Codexu nebo `/bgx-start` v Claude Code. V tomto běhu jsem nainstaloval dovednosti z repozitáře do samostatné místní složky a spustil Codex z terminálu.

## 2. Ujasněte, kdo má co udělat

> **Já:** Potřebujeme jednodušší způsob, jak na školním jarmarku domluvit služby u stánků.
>
> **Asistent:** Má návštěvník rezervovat konkrétní službu/čas u stánku, nebo poslat poptávku, kterou následně propojí organizátor?
>
> **Já:** Myslím tím služby rodičů, kteří u stánku pomáhají. Rodič si má vzít volný čas a organizátor se má podívat, kde ještě někoho shání. Návštěvníci nic nerezervují.

Asistent se dál ptal, jestli rodič potřebuje účet, nebo mu stačí jméno či kontakt. Pro prototyp jsem zvolil jen jméno nebo přezdívku a smyšlené údaje. Asistent podle toho doplnil brief, FDD (popis chování produktu) a ověřovací scénáře. Než zadání potvrdíte, ověřte, že v něm aktéři i jejich činnosti odpovídají vašemu záměru.

![Snímek vykreslený z původní otázky, kdo si rezervuje čas](images/live-chat.webp)

[Ukázky skutečného briefu a požadavků](live-outputs.md)

## 3. Posuďte návrh a vyzkoušejte výsledek

Asistent navrhl dva pohledy, **Pomáhám** pro rodiče a **Organizuji** pro koordinátora. Na telefonu doporučil přehledný seznam místo zmenšené tabulky. V této chvíli `DESIGN.md` popisoval návrh a výslovně uváděl, že skutečné obrazovky se teprve ověří.

S návrhem jsem souhlasil a spustil `$bgx-build`. Požádal jsem o adresu náhledu a konkrétní zkoušku pro každou roli. Ve složce prototypu spusťte jednou `make install` a pro místní náhled `make run`. Otevřete adresu, kterou vypíše terminál. Pokud je výchozí port obsazený, můžete použít stejně jako v tomto běhu:

```sh
make run WEB_PORT=4186 DB_PORT=8206
```

V prohlížeči vyberte **Chci pomoct** u **Koláče a limonáda**. Nejdřív zkuste formulář odeslat bez jména. Pak vyplňte přezdívku **Kája**, stiskněte **Přihlásit se na směnu** a zkontrolujte potvrzení. Obnovte stránku a ověřte, že stejný prohlížeč ukazuje směnu jako obsazenou. Přepněte na **Organizuji** a podívejte se na volnou kapacitu.

![Mobilní pohled ze skutečného běhu po potvrzení směny](images/live-first-confirmation.webp)

V druhém profilu prohlížeče bylo totéž místo stále volné. Tím jsem narazil na omezení, které potvrzení neříkalo. Obnovení stránky ověří, že změna nezmizí po načtení. Zkouška v jiném prohlížeči ověří, jestli stejná uložená data vidí dva lidé.

## 4. Odešlete připomínku a změnu znovu vyzkoušejte

Na stejné místní adrese jsem otevřel `/feedback` a přihlásil se jako ukázkový recenzent `reviewer@betelgeuze.dev` s místním heslem `betelgeuze-demo`. K hlavní stránce jsem vložil připomínku:

> Po přihlášení vidím Hotovo, ale na druhém zařízení je místo stále volné. Napište u potvrzení, že jde o náhled a změna zůstává jen v tomto prohlížeči.

Odhlásil jsem se, přihlásil se jako `admin@betelgeuze.dev` se stejným místním heslem a stáhl soubor přes **Export JSON**. Skutečný export jsem předal dovednosti `$bgx-review` a schválil jen konkrétní změnu. Oba pohledy mají říkat, že se změna týká tohoto prohlížeče. Sdílené ukládání zůstalo mimo rozsah prototypu.

![Skutečný seznam připomínek s exportovanou poznámkou o druhém prohlížeči](images/live-feedback.webp)

Asistent doplnil upozornění do obou pohledů i do potvrzení, propojil připomínku s požadavkem a označil ji za zapracovanou. Zkoušku jsem opakoval. Po obnovení přihláška zůstala, ale prohlížeč vypsal chybu začínající „Hydration failed“. Poslal jsem asistentovi přesnou hlášku i popis toho, co fungovalo. Po opravě jsem náhled restartoval a zkusil dvě přihlášky, Káju a Ivu. Obě přežily obnovení v původním prohlížeči, druhý prohlížeč měl pořád vlastní data a při této zkoušce už prohlížeč nehlásil žádnou chybu stránky.

![Upravené mobilní potvrzení vysvětluje, že změna je uložená jen v tomto prohlížeči](images/live-final-confirmation.webp)

Když hlásíte chybu, popište kroky, konkrétní výsledek a podle čeho poznáte, že oprava funguje.

## 5. Přijměte ověřenou verzi a vyžádejte si předání

Znovu jsem spustil `$bgx-review`, popsal výsledek dvou přihlášek i zkoušku v druhém prohlížeči a výslovně přijal rozsah prototypu. Požádal jsem o postup pro kolegu, adresu formuláře připomínek a přehled otevřených rozhodnutí.

Betelgeuze vytvořilo `HANDOFF.md` s odkazy na zadání, návrh, FDD, scénáře a importovanou připomínku. První verze předání neurčovala revizi zdrojů, proto jsem si vyžádal přesnou místní revizi. Postup jsem následně vyzkoušel na předávací značce a zjistil, že srovnává dvě různé revize. Asistent návod opravil a oba identifikátory znovu ověřil.

Před předáním čtěte tyto výstupy společně. Potvrďte, kterou verzi jste zkoušeli a které příkazy prošly. V této ukázce prošly testy rozhraní pro připomínky a finální dvě přihlášky jsem ověřil samostatnou zkouškou v prohlížeči. Produkční sestavení prošlo s webpackem. U Turbopacku jsme narazili na omezení místního procesu nebo portu, oba výsledky proto zůstávají zaznamenané zvlášť.

Přijatý prototyp stále ukládá přihlášky jen v prohlížeči a simuluje role. Pro skutečné použití potřebuje tým sdílené ukládání, řízení přístupu a pravidlo pro dva rodiče, kteří ve stejnou chvíli chtějí poslední místo. Předávací záznam tyto otázky uvádí jako otevřené.

[Skutečné předání a ukázky požadavků](live-outputs.md) · [Původní přepis chatu](chat-log.md)

Zdrojová revize prototypu je `ad02acd`. Místní značka `prototype-handoff` ukazuje na předávací revizi `2f2c7af`. Obě vznikly přímo v testovací relaci.

[Starší výukový příklad: Shift Desk](earlier-example-cs.md)
