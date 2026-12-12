[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/install.md)

# Install Betelgeuze

## Install with a coding assistant

Open a local chat in Codex, Claude Code, or another coding assistant that can run commands on your computer. Copy the whole block and paste it into the assistant’s chat.

```text
Install Betelgeuze on this computer and connect it to this coding assistant. Check the
operating system, Node.js 22.x, npm, Python 3.9+, Git, and Make. Use macOS, Linux, or
WSL for the prototype. Tell me if I need to complete a prerequisite step myself.

Run npm install --global @codegress/betelgeuze@latest. If npm is unavailable and I have
the official checkout, use its bin/betelgeuze launcher. Install the skills with
betelgeuze install-skills in the directory this assistant reads: ~/.agents/skills for
Codex or ~/.claude/skills for Claude Code. For another assistant, first check whether it
reads SKILL.md and use its configured skills directory if it does.

Check betelgeuze --version and betelgeuze --help. Report the installed version and skill
directory, and tell me how to restart the assistant and find bgx-start. Stop after
setup. Leave my projects as they are.
```

If the assistant cannot run commands locally or cannot complete setup, follow the terminal steps below.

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
