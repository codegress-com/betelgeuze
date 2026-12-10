[Betelgeuze](../../README.md) · [English](workbook.md) · [Krátký průvodce](cs.md) · [Přepis](chat-log.md) · [Výpisy z terminálu](terminal-evidence.md) · [Výstupy](live-outputs.md)

# Betelgeuze v praxi – od domluvy směn k předání prototypu

Jako organizátor školního jarmarku jsem chtěl zjistit, jestli si rodiče dokážou jednoduše rozebrat směny u stánků a jestli rychle uvidím, kde ještě potřebuji pomoc. V první zprávě jsem uvedl jen problém. Betelgeuze se doptal, ale první otázka vycházela z mylné představy, že něco rezervují návštěvníci. Průchod ukazuje opravu tohoto předpokladu, dvě role v klikacím prototypu, skutečnou připomínku z formuláře i opravený předávací návod.

Všechny kroky vycházejí z jednoho skutečného běhu s fiktivní akcí. Česká slova v ukázkách odpovídají rozhraní prototypu. Názvy dovedností a ovládání formuláře připomínek zůstávají anglicky. Každá kapitola odkazuje na původní zprávy a uložené výstupy.

## Obsah

- **Rozjezd** · [1. Instalace](#1-instalace-a-první-spuštění) · [2. Problém a uživatelé](#2-první-věta-a-oprava-nedorozumění) · [3. Rozsah a návrh](#3-uzavření-rozsahu-a-návrh)
- **Práce s prototypem** · [4. Stavba a první běh](#4-první-spuštění-prototypu) · [5. Cesty rodiče a organizátora](#5-projděte-obě-role) · [6. Připomínka](#6-od-připomínky-k-opravě) · [7. Opakování zkoušek](#7-opakování-zkoušek-a-druhá-oprava)
- **Předání** · [8. Podklady](#8-převzetí-a-předávací-podklady) · [9. Správná verze](#9-ověření-stejné-verze) · [Pomůcky](#pomůcky-pro-vlastní-projekt)

## 1. Instalace a první spuštění

1. Připravte Node.js 22, Python 3.9 nebo novější, Git a Make podle [instalace](../install.md). Ve Windows pro tento postup otevřete terminál Ubuntu ve WSL. Návod uvádí i instalaci bez npm.
2. V terminálu spusťte `npm install --global @codegress/betelgeuze@latest` a pak `betelgeuze --help`. V živém běhu jsme použili místní zdroj repozitáře a izolovanou instalaci dovedností.
3. Pro Codex nainstalujte dovednosti příkazem `betelgeuze install-skills "$HOME/.agents/skills"`. Pro Claude Code použijte `betelgeuze install-skills "$HOME/.claude/skills"`. Pak asistenta znovu otevřete.
4. Vytvořte prázdnou pracovní složku pro nápad a otevřete v ní asistenta. Do chatu zadejte `$bgx-start` (nebo vyberte dovednost). Až nástroj vytvoří adresář `prototype`, místní server a kontroly spouštějte z této vnitřní složky.

Když asistent dovednost nepozná, zkontrolujte, že jste ji nainstalovali pro správný nástroj a po instalaci otevřeli novou relaci. Pokud v terminálu nefunguje ani `betelgeuze --help`, vraťte se k instalaci. Příkazy `$bgx-…` v dalších kapitolách patří do chatu.

## 2. První věta a oprava nedorozumění

> Potřebujeme jednodušší způsob, jak na školním jarmarku domluvit služby u stánků.

Nástroj založil projekt, první brief a kostru funkční specifikace. První kontrola našla chybějící pojmenovaný scénář `SC-001`. Asistent ho doplnil a teprve další ověření vazeb prošlo. Před založením vnitřní složky také nástroj odmítl cílit do existujícího adresáře. [Výpisy chyb](terminal-evidence.md) Přesto se první otázka týkala rezervací návštěvníků. Odpověděl jsem, že rodič pomáhá na směně a organizátor chce najít volné místo. Návštěvníci žádnou rezervaci nedělají. Asistent upravil `docs/BRIEF.md`, `docs/FDD.md` a scénáře. [První otázka](chat-log.md#1) · [Upřesnění role](chat-log.md#2)

![Záznam první otázky, která změnila směr zadání](images/live-chat.webp)

**Vaše kontrola.** Po první sumarizaci požádejte o konkrétní příklad, kdo otevře první obrazovku, co udělá a co uvidí další člověk. V našem případě se zásadně liší „návštěvník rezervuje službu“ a „rodič bere směnu“. Úspěšný strukturální příkaz `betelgeuze check` pomáhá ověřit vazby v dokumentu. Správný význam musí vycházet z vysvětlení uživatele.

## 3. Uzavření rozsahu a návrh

Betelgeuze se zase zeptal, zda rodič potřebuje účet nebo kontakt. Řekl jsem, že prototypu stačí jméno nebo přezdívka, bez účtu a kontaktu, se smyšlenými údaji. Výslovně jsem přijal tento rozsah a požádal o návrh. V této relaci asistent zapsal návrh hned po tomto potvrzení. Při samostatném přechodu použijte `$bgx-design`. [Potvrzení zadání a návrh](chat-log.md#3)

Návrh zavedl dva režimy na stejné stránce. Rodič v **Pomáhám** vidí časy a dostupnost u jednotlivých stánků a může vzít volné místo. Organizátor přepne na **Organizuji** a vidí souhrn obsazenosti a časy, kdy **Chybí pomoc**. Na telefonu je seznam jako uspořádané položky s dostupným tlačítkem. Volné časy a hlavní tlačítko mají v každé položce předvídatelnou polohu. Podklady v `docs/DESIGN.md` určily, že se při změně role má změnit pohled, ale oba pohledy v jednom prohlížeči pracují se stejnou simulací. [Návrh a funkční vazby](live-outputs.md)

| Soubor | K čemu jsem se vrátil |
| --- | --- |
| `docs/BRIEF.md` | Kdo se hlásí, kdo plánuje a co jsme odložili. |
| `docs/DESIGN.md` | Rozdělení **Pomáhám / Organizuji** a chování na telefonu. |
| `docs/FDD.md` | Funkční pravidla a jejich vazby na důvod, ovládání a zkoušku. |
| `qa/SCENARIOS.md` | `SC-001` pro přihlášení rodiče a `SC-002` pro organizační přehled. |

Rozsah a vzhled jsem potvrdil zvlášť. Pokud si podle návrhu nedokážete představit vyplnění formuláře nebo hledání volného času na telefonu, požádejte o jeden reprezentativní průchod před pokynem ke stavbě.

## 4. První spuštění prototypu

Přes `$bgx-build` jsem přijal návrh a požádal o přesný postup zkoušky za obě role. Asistent vytvořil běžící prototyp a první odpověď nabídla `npm run dev` z vnitřní složky. Bohužel v jeho prostředí nešlo otevřít místní port a Turbopack skončil na `EPERM`. Běh jsem ověřil v běžném terminálu. Produkční webpack build, typová kontrola, použitá kontrola lintu a `betelgeuze check` prošly. To jsou oddělené výsledky. [Výstup po sestavení](chat-log.md#4)

Pro opakování celého cvičení včetně připomínek má předávací návod tento start. V terminálu otevřete vnitřní složku `prototype`, pak zadejte:

```sh
make install
make demo
```

Otevřete `http://127.0.0.1:3000`. Na této adrese je i podstránka `/feedback`. Pokud je port obsazený, předávací návod ukazuje `make demo WEB_PORT=3001`. Změňte i adresu v prohlížeči. Terminál nechte běžet během zkoušky. [Předávací příkazy z projektu](live-outputs.md)

## 5. Projděte obě role

| Případ | Kliknutí nebo vstup | Co skutečně zkontrolovat |
| --- | --- | --- |
| Rodič odešle prázdné jméno | **Pomáhám** → u volného místa **Chci pomoct** → **Přihlásit se na směnu**. | Formulář zůstane otevřený a počet míst se nezmění. |
| Rodič se přihlásí | Na směnu ke koláčům napište smyšlené jméno `Kája` a potvrďte. | Zobrazí se **Hotovo** a stav místa se změní. Obnovte stránku a ověřte, že zůstal. |
| Organizátor hledá volný čas | Přepněte na **Organizuji** a najděte řádek **Chybí N** u stánku, kde pomoc chybí. | Přehled v tomtéž prohlížeči reaguje na nové přihlášení. Jiný stánek zůstane nedotčený. |
| Nový profil prohlížeče | Otevřete tutéž adresu jinde. | Přihlášení se nepřeneslo. To je hranice simulace a po opravě ji aplikace výslovně uvádí. |

Na telefonu sledujte, jestli se najednou vejde označení stánku, směna a akce a jestli jde potvrdit jméno i s viditelnou klávesnicí. V běhu jsme zkoušeli šířku telefonu v Chromiu. Při prvním přihlášení správně fungoval místní zápis, ale potvrzení vyvolalo dojem, že obsazení vidí kdokoli. Když jsem stejnou adresu otevřel v druhém profilu, směna zůstala volná. [Zpráva z první zkoušky](chat-log.md#5)

![První potvrzení směny, které ještě nedokázalo vysvětlit rozsah uložení](images/live-first-confirmation.webp)

## 6. Od připomínky k opravě

1. Otevřel jsem `/feedback` v demo spuštění a přihlásil se jako recenzent lokálními demo údaji z návodu. V **Add feedback** jsem nechal cestu `/` a popsal rozdíl mezi prvním a druhým prohlížečem.
2. Přepnul jsem se do role správce review a exportoval připomínky jako JSON. Export ve zkušebním projektu měl název `jarmark-feedback-export.json`. V souboru byla konkrétní věta, cesta a revize označená `local`.
3. V `$bgx-review` jsem odkázal na export, vysvětlil očekávání a požádal o opravu. Chtěl jsem říct rodiči i organizátorovi, kde se přihlášení ukládá. Sdílený backend jsem pro toto kolo nepřidal do rozsahu.
4. Asistent importoval připomínku, připojil ji k pravidlu `FR-002` v FDD a označil ji jako `applied`. Doplnil viditelné upozornění v obou rolích a stejný údaj do potvrzení. [Zadání opravy](chat-log.md#5) · [Import a záznam rozhodnutí](live-outputs.md#feedback-decision--rozhodnutí-o-připomínce) · [Návod k review workspace](../review.md)

![Skutečný formulář připomínek s nahlášeným rozdílem mezi prohlížeči](images/live-feedback.webp)

Záznam `applied` je rozhodnutí o zapracování. Samotné tlačítko **Reviewed** v pracovním prostoru říká, že někdo poznámku viděl. Pro vlastní připomínku je užitečné popsat stejnou akci, skutečné chování a očekávání a uvést přesnou stránku.

## 7. Opakování zkoušek a druhá oprava

Po první opravě už oba pohledy vysvětlovaly místní ukládání a po přihlášení se informace objevila i v potvrzení. Při zkoušce obnovení však Chromium nahlásilo `Hydration failed because the server rendered text didn’t match the client.` V tomto případě se první obsah ze serveru lišil od toho, který web hned vykreslil po přečtení uložených dat. Příkaz na kontrolu dokumentů takovou chybu ověřit nemůže. Asistent upravil načítání uložených dat po prvním shodném zobrazení a znovu ověřil build a kontrolní příkazy. [Zpráva o chybě a oprava](chat-log.md#6)

Ověřil jsem pět věcí, které se při této opravě mohly rozbít:

1. Kája zůstal u koláčů po obnovení.
2. Druhé přihlášení jako Iva se uložilo a zůstalo po dalším obnovení.
3. Organizační pohled ve stejném prohlížeči odrážel nový počet.
4. Druhý profil stále zobrazoval vlastní počáteční data.
5. Prohlížeč po znovunačtení hlásil nula chyb a upozornění bylo pořád na obrazovce.

Produkční webpack build prošel. Původní pokus s Turbopackem v omezeném prostředí je v důkazech vedený zvlášť. Přesný výsledek „0 chyb“ patří opravě z posledního běhu v prohlížeči. [Výsledek z prohlížeče](live-outputs.md#final-browser-check--závěrečná-zkouška-v-prohlížeči)

![Opravené potvrzení výslovně říká, kde přihlášení zůstane uložené](images/live-final-confirmation.webp)

![Organizátor na ověřeném desktopovém snímku vidí obsazenost a neobsazená místa](images/live-organizer-desktop.webp)

## 8. Převzetí a předávací podklady

V dalším `$bgx-review` jsem uvedl, že jsem zopakoval oba zápisy i obnovování, viděl upozornění a zkouška v jiném prohlížeči se chová podle domluvy. Přijal jsem tento rozsah. Požádal jsem o předávací soubor s příkazy, odkazem na připomínky, podklady a otevřené věci. Asistent vytvořil `HANDOFF.md` a potvrdil fázi review. [Žádost a výsledek](chat-log.md#7)

Předávací soubor obsahoval start, role, cesty `/` a `/feedback`, odkazy na brief, návrh, FDD a scénáře a omezení. Otevřené do dalšího projektu zůstaly zejména sdílené úložiště, skutečné přístupové role organizátora, aktualizace nebo rušení přihlášek a ochrana posledního místa před současným obsazením. Pro akci, kde mají rodiče používat vlastní telefony, je sdílené úložiště podstatný navazující požadavek.

## 9. Ověření stejné verze

První předání ještě nemělo jednoznačnou zdrojovou revizi. Vyžádal jsem místní revizi a značku, abych mohl kolegovi předat stejný výsledek. Asistent zapsal zdroj `ad02acd` a značku `prototype-handoff`. První návod ale tvrdil, že po přepnutí na značku má `HEAD` ukazovat přímo na zdroj. Po vyzkoušení to neplatilo, protože značka ukazovala na následný commit s návodem. Vrátil jsem přesný rozpor do chatu a nechal předání opravit. [První revize](chat-log.md#8) · [Oprava ověření](chat-log.md#9)

```sh
git rev-parse --short prototype-handoff
git rev-parse --short prototype-handoff^
git status --porcelain
```

První příkaz po opravě vypíše `2f2c7af` pro celý balík. Druhý vrátí `ad02acd` pro zdroj prototypu. Prázdný třetí výstup označuje čistou pracovní složku. Klidně o kontrolu požádejte asistenta a porovnejte identifikátory s předávacím návodem. Vlastní prototyp jsme předali místně. [Skutečný výsledný návod](live-outputs.md#handoffmd)

## Pomůcky pro vlastní projekt

- „Potřebuji ověřit jednu činnost pro zákazníka a jednu pro obsluhu. Shrň, kdo co na obrazovce vidí a co má zůstat mimo prototyp.“
- „Ukaž mi cestu na telefonu včetně prázdného výsledku, chyby a potvrzení. Použij smyšlené údaje.“
- „Přihlásil jsem se jako Kája. Po obnovení směnu vidím. V druhém profilu je volná. Napiš přímo u potvrzení, kde je přihlášení uložené.“
- „Zopakuj stejný test s druhou přihláškou, zkus obnovit stránku a ukaž, zda se neobjevila chyba.“
- „Kterou místní revizi spouštím, co má kolega zkusit a jak pozná, že jeho verze odpovídá předávacímu návodu?“
