<p align="center">
  <img src="assets/betelgeuze-logo.svg" alt="/betelgeuze" width="640">
</p>

<h1 align="center">betelgeuze</h1>

Betelgeuze is a design-led workflow for turning a product need into an interactive prototype and an implementation-ready Functional Design Document (FDD). A portable CLI and four coding-agent skills guide discovery, visual design, implementation and customer review.

Every prototype starts from the same Next.js, shadcn/ui and PocketBase template. The starter includes a review workspace with persistent, revision-linked feedback. Accepted feedback is reflected in the prototype, functional specification and acceptance scenarios.

## Quick start

Requirements are Git, Make, Python 3.9 or later and Node.js 22 on macOS or Linux. Install the CLI directly from the GitHub repository. The repository is private, so Git must have access to it.

```sh
npm install --global github:codegress-com/betelgeuze
# Alternatives:
# pnpm add --global github:codegress-com/betelgeuze
# yarn global add git+https://github.com/codegress-com/betelgeuze.git  # Yarn Classic

betelgeuze install-skills /path/to/your/agent/skills
betelgeuze init ../example-preview --name "Example preview"
cd ../example-preview
make install
make demo
```

Open [the local preview](http://127.0.0.1:3000). Use `admin@betelgeuze.dev` or `reviewer@betelgeuze.dev` with the local password `betelgeuze-demo`. Start `bgx-start` from your coding agent when you are ready to define your prototype. The skill can prepare the brief inside the directory you just created.

## Documentation

- [User guide](docs/user-guide.md)
- [Development guide](docs/development.md)
- Review workspace preview ([desktop](docs/images/review-desktop.png), [mobile](docs/images/review-mobile.png))
- [Sharing and collecting feedback](starter/docs/REVIEW-WORKSPACE.md)
- [Workflow specification](.betelgeuze/specs/workflow.md)
- [Engineering policy](policies/engineering.md)
- [Contributing](CONTRIBUTING.md)
- [Compact brand mark](assets/betelgeuze-symbol.png)
- [License](LICENSE)
