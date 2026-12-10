[Betelgeuze](../README.md) / [Documentation](README.md) / Quickstart

# Quickstart

Run the bundled demo to see the review experience, or scaffold a separate workspace for your own prototype. You can try the demo from a terminal before installing the agent skills.

## Before you start

You need Git, Make, Python 3.9 or later, Node.js 22 with npm, and access to this repository. The PocketBase installer supports arm64 and amd64 on macOS and Linux, including WSL. The first install downloads npm packages and the pinned PocketBase binary.

```sh
git clone https://github.com/codegress-com/betelgeuze.git
cd betelgeuze
make doctor
```

## Try the demo

1. From the repository root, install the starter and start both local services.

   ```sh
   make install
   make demo
   ```

2. Open the [demo feedback page](http://127.0.0.1:3000/feedback?path=%2F). Sign in as `reviewer@betelgeuze.dev` with `betelgeuze-demo`.
3. Select **Add feedback**. Enter a note such as “Make the primary action easier to find on a phone.” Keep the path `/` and select **Submit feedback**.
4. Reload. The note should still appear in the queue with **Revision local**.
5. Sign out and sign in as `admin@betelgeuze.dev` with the same local password. Use **Mark as reviewed** on your note and **Export JSON** to download the queue.

Press **Ctrl+C** in the terminal to stop the demo. Demo notes and synthetic fixtures persist under `starter/.pocketbase/demo-data/`. The demo accounts and password are for loopback use. Follow the [private preview setup](../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) before inviting customers.

## Start your own prototype

1. Make the CLI available and install the four skills. This example uses the Codex skills directory. For another host, use its configured skills directory and invocation syntax. If you have not installed the CLI globally, add the checkout's `bin/` directory to your PATH as shown below. Alternatively, once published, install it with `npm install --global @codegress/betelgeuze@latest`; with GitHub access, [install from the repository](development.md#package-installation). Start a fresh agent session after installing the skills.

   ```sh
   export PATH="$PWD/bin:$PATH" # For a checkout; omit for a global installation.
   betelgeuze --version
   betelgeuze install-skills "$HOME/.agents/skills"
   ```

   Add the checkout's absolute `bin/` path to the environment your agent uses. The `export` above applies to the current shell and its child processes. In the agent's terminal, confirm that `betelgeuze --version` works.

2. Create and run a separate prototype. The destination must be a new directory. Stop the demo if it is still using the default ports.

   ```sh
   betelgeuze init ../field-work-orders --name "Field work orders"
   cd ../field-work-orders
   make install
   make run
   ```

   Open the [local preview](http://127.0.0.1:3000) and sign in with a demo account. This workspace has its own initially empty review queue. Until you build a product journey, the preview shows the bundled review workspace.

3. Start a new agent session **in the generated project** and invoke `$bgx-start` in Codex. For example, give it this first brief.

   > Dispatchers need to assign an unassigned work order in under a minute. Show the queue, the available technicians, and the assignment confirmation. Use synthetic data. I want to validate the assignment flow on desktop before adding reporting.

   Add any official brand assets, key terms, and review constraints. The agent should confirm the scope and record it in `docs/BRIEF.md`. Continue with [the prototype workflow](user-guide.md).

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The repository cannot be cloned | Authenticate Git with an account that has access to the repository. |
| The agent cannot find `betelgeuze` | Run `betelgeuze --version` in its terminal. Add the absolute checkout `bin/` path to that environment and reopen the session. |
| The agent cannot find `bgx-start` | Check the install destination and start a fresh agent session. The CLI reports **Preserved existing** when a local skill differs from the bundled copy. |
| Port 3000 or 8090 is busy | Stop the other preview, or use `make demo WEB_PORT=3100 DB_PORT=8191` and open port 3100 in the browser. The same overrides work with `make run`. |
| The preview starts but sign-in fails locally | Check the exact demo email and password, the web port, and the PocketBase health endpoint for the database port you started. |
| A new project fails `betelgeuze check` | Replace the scaffold's example headings with real requirements and acceptance scenarios. Use the [worked traceability example](handoff.md#worked-example--keep-a-review-note-after-reload). |

[Documentation](README.md) · [Prototype workflow →](user-guide.md)
