# Install Betelgeuze

[Home](../README.md) · [First preview](getting-started.md#try-the-sample-preview) · [Troubleshooting](troubleshooting.md)

Betelgeuze installs a `betelgeuze` command for your terminal and four `bgx-*` skills for a local AI coding assistant. The skills guide the assistant through your brief, design, build, and review.

## 1. Open a terminal and get the prerequisites

Use Terminal from Spotlight on macOS, or open a terminal from the application menu on Linux. On Windows, use the [Windows Subsystem for Linux (WSL)](https://learn.microsoft.com/en-us/windows/wsl/install) and open your Linux distribution from the Start menu. Keep the tools, local assistant, and prototype in that same Linux environment. The prototype runtime supports macOS and Linux.

Install [Node.js 22.x](https://nodejs.org/en/download), including npm, [Python 3.9 or newer](https://www.python.org/downloads/), [Git](https://git-scm.com/install/), and Make. If you already have Node.js, run `node --version`. The output should start with `v22.`. If `make --version` reports a missing command, ask your assistant to help install Make for your operating system.

You can also paste this into a local coding assistant, such as Codex or Claude Code:

> Help me install Betelgeuze and connect it to this assistant. Follow the [Betelgeuze installation guide](https://github.com/codegress-com/betelgeuze/blob/main/docs/install.md). Check my computer first and explain any missing prerequisites one step at a time. Once the skills are visible, help me open the local sample preview.

If your assistant lacks access to the private repository, follow this page directly or ask it to open a local copy of `docs/install.md`.

## 2. Install Betelgeuze

In the terminal, paste this command and press **Enter**.

```sh
npm install --global @codegress/betelgeuze@latest
```

Open a new terminal and run `betelgeuze --help`. Expect a list of commands, including `init`, `install-skills`, and `status`. If it fails, see [installation troubleshooting](troubleshooting.md#installation).

If you have a copy of the source and want to install that version, see [install from source](development.md#package-installation).

## 3. Connect your coding assistant

Run **one** of the commands below, matching the assistant you use.

**Codex or another assistant that uses the shared skills directory**

```sh
betelgeuze install-skills "$HOME/.agents/skills"
```

**Claude Code**

```sh
betelgeuze install-skills "$HOME/.claude/skills"
```

If another agent supports `SKILL.md` files, ask it which directory it reads and give that directory to `betelgeuze install-skills`.

Restart the assistant and open a fresh local session. Look for `bgx-start` in the skill picker, type `$bgx-start` in Codex, or type `/bgx-start` in Claude Code. If the skill appears, your assistant can start the workflow.

## Update Betelgeuze

Repeat the npm install command to update the CLI. The `install-skills` command preserves existing files, including locally customized skills, instead of replacing them. To use updated skills, install to a fresh skill directory and configure your assistant to use it, or compare the installed files with the new package and update them deliberately. Restart the assistant after updating skills.

[Open the sample preview](getting-started.md#try-the-sample-preview) · [Create your own prototype](getting-started.md#create-your-own-prototype)
