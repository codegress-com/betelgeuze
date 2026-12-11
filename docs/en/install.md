[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/install.md)

# Install Betelgeuze

## Before you start

Use macOS or Linux, including [WSL](https://learn.microsoft.com/en-us/windows/wsl/install) on Windows, for the prototype. Install [Node.js](https://nodejs.org/en/download) 22.x with npm, [Python](https://www.python.org/downloads/) 3.9 or later, [Git](https://git-scm.com/install/), and Make. Select the 22.x release on the Node.js download page.

Open Terminal on macOS or Linux, PowerShell on Windows, or your Linux terminal if you use WSL. Run each command separately and press **Enter** after it.

## Install with npm

1. Run `npm install --global @codegress/betelgeuze@latest` in your terminal. In a new terminal, run `betelgeuze --help` and look for `init` and `install-skills`.
2. Run one of these commands to install the skills for your assistant:

   - Codex: `betelgeuze install-skills "$HOME/.agents/skills"`
   - Claude Code: `betelgeuze install-skills "$HOME/.claude/skills"`

3. Restart the assistant and check that it recognizes `$bgx-start` in Codex or `/bgx-start` in Claude Code.

## Use a source checkout

With repository access, clone the source. On macOS, Linux or WSL, run `export PATH="$PWD/bin:$PATH"` from the checkout and repeat the help and skills checks. Set the checkout's absolute `bin` path in your assistant's environment when starting it separately. The [local demo](tutorial.md) runs from this checkout.

To update the CLI, repeat the npm install or update the checkout. The skills installer preserves existing customized copies. To try the new skills alongside customized ones, install to a fresh skills directory and configure your assistant to use it. [Detailed installation options](../install.md).

[Prototype a workshop sign-up](tutorial.md)
