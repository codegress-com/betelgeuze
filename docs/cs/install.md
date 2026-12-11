[Betelgeuze](../../README.md) · [Dokumentace](README.md) · [English](../en/install.md)

# Nainstalujte Betelgeuze

## Než začnete

Pro spuštění prototypu použijte macOS nebo Linux, na Windows tedy [WSL](https://learn.microsoft.com/en-us/windows/wsl/install). Nainstalujte [Node.js](https://nodejs.org/en/download) 22.x s npm, [Python](https://www.python.org/downloads/) 3.9 nebo novější, [Git](https://git-scm.com/install/) a Make. Na stránce Node.js vyberte řadu 22.x.

Na macOS a Linuxu otevřete Terminál, ve Windows PowerShell, nebo terminál Linuxu, pokud používáte WSL. Každý příkaz vložte samostatně a potvrďte klávesou **Enter**.

## Instalace přes npm

1. V terminálu spusťte `npm install --global @codegress/betelgeuze@latest`. V novém terminálu spusťte `betelgeuze --help` a hledejte příkazy `init` a `install-skills`.
2. Dovednosti přidejte příkazem pro svého asistenta:

   - Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
   - Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

3. Restartujte asistenta a ověřte, že rozpozná `$bgx-start` v Codexu nebo `/bgx-start` v Claude Code.

## Použijte kopii zdrojového kódu

Máte-li přístup k repozitáři, naklonujte ho. Na macOS, Linuxu nebo ve WSL spusťte ve složce repozitáře `export PATH="$PWD/bin:$PATH"` a ověřte příkaz i dovednosti podle postupu nahoře. Pokud asistenta spouštíte samostatně, zpřístupněte mu úplnou cestu ke složce `bin`. Z kopie repozitáře můžete [spustit ukázku](tutorial.md).

Při aktualizaci zopakujte instalaci přes npm nebo aktualizujte kopii repozitáře. Instalátor dovedností zachová vlastní úpravy. Pro vyzkoušení nových dovedností vedle upravených je nainstalujte do nové složky a nastavte ji v asistentovi. [Podrobné možnosti instalace v angličtině](../install.md).

[Vytvořte prototyp přihlášení na workshop](tutorial.md)
