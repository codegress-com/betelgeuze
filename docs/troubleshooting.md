# Troubleshoot Betelgeuze

[Home](../README.md) · [Install](install.md) · [First preview](getting-started.md#try-the-sample-preview)

## Installation

| What you see | What to do |
| --- | --- |
| `node --version` returns a version that starts with something other than `v22.` | Install [Node.js 22.x](https://nodejs.org/en/download), then open a fresh terminal. |
| `betelgeuze: command not found` | Open a fresh terminal and try `betelgeuze --help`. If it still fails, ask your assistant to check where npm installed the command and whether that directory is on your terminal's command search path. |
| The assistant cannot find `bgx-start` | [Install the skills for your assistant](install.md#3-connect-your-coding-assistant) and restart it. If you work in WSL, check that the assistant and skill installation use the same Linux environment. |
| Make cannot find a rule | Check that your terminal is inside the prototype folder with its `Makefile`. If it is the sample project, run `cd room-preview` from its parent folder. |

## Local preview

- **The browser cannot connect.** Keep the terminal running `make demo` or `make run`. Wait for **Ready**, then open the exact local address printed in the terminal. Check the first error if the process has stopped.
- **A port is already in use.** Stop a preview you already started with **Control+C**, or choose different ports with `make demo WEB_PORT=4178 DB_PORT=8198`. Open the updated web address printed in the terminal.
- **The sample sign-in fails.** Start the preview with `make demo` and use one of the [sample accounts](getting-started.md#try-the-sample-preview). For `make run`, use an account configured for that project. [Manage reviewer access](../starter/docs/REVIEW-WORKSPACE.md)
- **You cannot export feedback.** Sign in as an authorized maintainer. In the demo use the local admin account from the tutorial.

If you're still stuck, [report a problem](../CONTRIBUTING.md). Include which step you were following and the exact error text after removing passwords, customer details, or other private information.
