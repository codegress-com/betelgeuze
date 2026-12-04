[Betelgeuze](../README.md) / Documentation

# Documentation

Betelgeuze gives product teams and coding agents a shared way to design, test, and review an interactive prototype. The preview helps people make decisions. The Functional Design Document (FDD) records those decisions in enough detail for a receiving team to implement the agreed system.

## Start with your goal

| I want to… | Go to |
| --- | --- |
| See the working starter before setting up an agent | [Quickstart · Try the demo](quickstart.md#try-the-demo) |
| Create a prototype for my own idea | [Quickstart · Start your own prototype](quickstart.md#start-your-own-prototype) |
| Guide an agent from discovery to a reviewed design | [Prototype workflow](user-guide.md) |
| Invite a customer or process their notes | [Customer reviews](review.md) · [Private preview setup](../starter/docs/REVIEW-WORKSPACE.md#prepare-a-private-preview) |
| Give the implementation team a complete specification | [Implementation handoff](handoff.md) |
| Look up a command or resolve a setup problem | [CLI reference](cli.md) · [Quickstart troubleshooting](quickstart.md#troubleshooting) |
| Understand or contribute to the Betelgeuze repository | [Development](development.md) · [Contributing](../CONTRIBUTING.md) |

## How the pieces fit together

<picture>
  <source media="(max-width: 600px)" srcset="images/workflow-mobile.svg">
  <img src="images/workflow.svg" alt="The workflow moves from Brief through Design and Prototype to Review, where feedback can reopen an earlier decision." width="100%">
</picture>

Start with [the first user journey](user-guide.md#brief--agree-on-what-the-prototype-should-prove). The agent helps you capture it in the brief, design the screens, and build the preview from the starter. During review, decisions update both the preview and the specification. A reviewed revision can then be [handed off](handoff.md) with its evidence and open decisions.

The shipped workflow, phase names, and evidence are defined in the [workflow specification](../.betelgeuze/specs/workflow.md).
