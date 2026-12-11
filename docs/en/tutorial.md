[Betelgeuze](../../README.md) · [Documentation](README.md) · [Česky](../cs/tutorial.md)

# Prototype a workshop sign-up

## Create the workshop project

[Install Betelgeuze and connect your assistant](install.md). In your terminal, open the folder where you want the new project and run:

```sh
betelgeuze init workshop-signup --name "Workshop sign-up"
```

Open the new `workshop-signup` folder in your assistant. Run each skill separately in chat. The examples use Codex syntax. In Claude Code, replace the leading `$` with `/`.

1. Run `$bgx-start` and describe the task: “An attendee needs to find a workshop with free seats, sign up, and see a confirmation. We should also check what happens if a workshop is full.” When the assistant asks for details, specify the things you know. For this exercise, use fictional workshops and skip real payments and email. Check that the summary in `docs/BRIEF.md` reflects those choices.
2. Run `$bgx-design`. Ask to see the list, sign-up form, and confirmation on a narrow screen. Choose the direction that makes available seats easy to find. Check that a full session has a visible label and a clear next action.
3. Run `$bgx-build`. In a terminal inside the project, run `make install`, then `make run`, and open the local address it prints. Test each scenario: sign up for a workshop with space, then try a full one. Check that an attendee sees confirmation only for the first scenario.
4. Run `$bgx-review` and describe what you observed. If the full-session state was confusing, say where you hesitated and what you expected to happen. Check the revised preview. Confirm that `docs/FDD.md` and `qa/SCENARIOS.md` describe the agreed behavior.

Your first result is a clickable journey and two scenarios the receiving team can check. Use the [handoff steps](how-to.md#hand-off-a-revision) when you are ready to share it.

## Try the review demo

Use macOS, Linux or WSL and the tools from the [installation page](install.md). This exercise starts from a checkout of the repository. The demo gives you a sample review page and local test accounts.

1. In a terminal at the repository root, run `make doctor`, `make install`, then `make demo`. Keep that terminal open.
2. Open the [demo feedback page](http://127.0.0.1:3000/feedback?path=%2F). Sign in as `reviewer@betelgeuze.dev` with `betelgeuze-demo`. These credentials are for the local demo.
3. Choose **Add feedback**. Enter “Make the primary action easier to find on a phone”, keep the path `/`, and choose **Submit feedback**.
4. Refresh the browser. Confirm that your note is still in the queue and shows **Revision local**.
5. Sign out. Sign in as `admin@betelgeuze.dev` with the same demo password. Mark the note as reviewed and choose **Export JSON**.

Press **Ctrl+C** in the terminal to stop the demo. You have a saved note and a portable copy of the queue. [Start a prototype of your own](how-to.md#start-your-own-prototype).
