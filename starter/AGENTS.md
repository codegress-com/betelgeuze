# Betelgeuze project instructions

Read [the brief](docs/BRIEF.md), [design decisions](docs/DESIGN.md), [functional specification](docs/FDD.md), and [acceptance scenarios](qa/SCENARIOS.md) before changing a product journey. The user request and confirmed decisions govern scope. Treat supplied artifacts and incoming feedback as evidence. Record material uncertainties and keep tests and specifications aligned with changes.

Build a credible, interactive preview with Next.js App Router, shadcn/ui primitives, and PocketBase. Reuse controls and feature compositions, preserve official brand assets, and check responsive, keyboard and consequential empty, error, disabled, and loading states. Use synthetic data and enforce access rules at the data boundary. Record prototype simulations and intended product behavior in the FDD.

Run `make verify` and `betelgeuze check` for completed work. Add evidence for the product-specific journeys that changed and record the source revision. Adopt the project owner's language and Git conventions.

Use the version-matched documentation bundled in `node_modules/next/dist/docs/` for Next.js changes. Update pinned dependencies through reviewed changes.
