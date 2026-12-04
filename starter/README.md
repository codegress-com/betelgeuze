# Prototype workspace

The starter includes a Next.js and shadcn/ui interface with persistent PocketBase review feedback. Open [the brief](docs/BRIEF.md), [visual design](docs/DESIGN.md), [functional design document](docs/FDD.md), and [acceptance scenarios](qa/SCENARIOS.md) to define the product under review.

## Run locally

Use Node.js 22, Python 3.9 or later, and Make on macOS or Linux (WSL is supported as Linux).

```sh
make install
make demo
```

Open [the local preview](http://127.0.0.1:3000). Sign in as `admin@betelgeuze.dev` or `reviewer@betelgeuze.dev` with `betelgeuze-demo`. The same admin credentials work in the local PocketBase dashboard. The demo uses an isolated persistent synthetic database. `make run` starts a regular local preview with an initially empty feedback queue and the same local credentials. See the [review workspace guide](docs/REVIEW-WORKSPACE.md) for private preview setup and exporting feedback.

```sh
make verify
betelgeuze check
```

The first command checks the workspace code and bundled browser scenarios. The second checks the traceability of your product specification after you fill out the templates.
