---
name: bgx-design
description: Establish visual identity and test the layout of a Betelgeuze prototype against its principal journey. Use before building a new prototype or exploring a new visual direction.
---

Read the brief, FDD, project design record, supplied brand assets, explicit visual references, and any previously selected direction. Preserve the user's explicit instructions and approved decisions. Resolve ordinary design choices from the evidence without repeating settled questions. Record supplied facts, interpretations, provenance, decisions and open issues in the project's `docs/DESIGN.md`.

## Visual authority and benchmarking

For visual exploration, inspect the [visual direction library](references/visual-directions/index.md) and relevant images. Use them as starting points for navigation, composition and palette, adapting them to the product, tasks and supplied brand. Do not copy fictional names, content or logos. Record the chosen influences and adapt them consistently across desktop and mobile.

Use explicit user requirements and named visual references together with the supplied brand. Inspect official assets and guidelines and record source, correct logo variants, colors, typography, and usage constraints. Preserve the logo and clear space. Distinguish derived interpretations from verified brand rules. A reference can inform layout while the brand controls identity. Ask only when an important conflict cannot be resolved from the user's intent.

Inspect three to five current rendered interfaces or screenshots appropriate to the screen archetypes. Prefer established design-system and production application examples and use galleries as supplementary inspiration. Capture each source URL and identify concrete principles worth adopting and details to avoid. Research for the product domain informs tasks and terminology. Use aesthetic ideas from a competitor only when the user explicitly names it as a visual reference. Do not copy proprietary branding or a distinctive interface wholesale.

Select and adapt visual references to the project's brand, content, users and requirements. A colorful direction can be appropriate when requested or supported by the brand. Evaluate complete palettes in actual screens. Give primary, secondary, neutral, semantic and interactive colors explicit roles and test combinations in each requested theme. Do not assume one trendy color fits every brand.

## Comparable layouts and calibration

When navigation or task structure is materially unresolved, present up to three meaningful alternatives for the same representative, information-rich screen. Keep data, text, state, viewport, brand, tokens, components and density the same. Vary information architecture, navigation, grouping, task priority, context preservation or progression. State each option's task benefit and trade-off and record the choice and decision authority. Respect an explicitly chosen direction or delegated decision.

Calibrate the actual Next.js and shadcn/ui compositions before expanding all screens. Include the shell and applicable dashboard, collection, detail, form or drawer and a critical mobile flow. Document inapplicable patterns. Match the calibration to realistic content and the selected brand and reference. Record evidence at desktop and mobile sizes and improve material findings before expanding.

## Design system and composition

Use shared semantic tokens for colors, typography, spacing, radii, surfaces, focus, motion, statuses and charts. Choose one coherent visual direction and a consistent 4px or 8px spacing rhythm. Use a readable product type scale, a consistent icon family, modest elevation and density suited to the job. Default to familiar product UI when no stronger direction is supplied. Reserve semantic success, warning, information and destructive colors for their meanings, and support status with text or icons.

Use the width available after persistent navigation. Constrain a focused form or reading column only for an identified task reason. Align page headers, toolbars, forms and collections to shared gutters. Use a common peer-page header with title, context and consistently placed actions. When sidebar branding and an adjacent toolbar coexist, share their height token and align their edges.

Use shared shadcn/ui primitives and reusable project compositions. Keep business behavior in feature code. Register recurring components, their responsibilities, consumers and variants in the design record. Audit controls, page templates, forms, collections, pagination, overlays and feedback for duplicates and inconsistent states. Change recurring patterns at their shared source rather than copying page-specific markup.

Prefer primary navigation for separate jobs, tabs for related peer views, tables for comparing operational records, and lists for simpler content. Use cards for meaningful content boundaries and avoid nested card stacks. A primary record identifier opens its detail when one exists. Keep edit as an explicit action and preserve relevant navigation, filters, page and selection when returning to a list.

For working collections, provide search, filters, sorting and pagination when justified by the task and volume. Small static collections need only applicable controls. Keep toolbar order, row actions, loading, error and empty states, density and mobile treatment consistent across equivalent collections. Show pagination facts once, including range, total, page size and boundary navigation where applicable. Keep the current page valid when filters, sorting or page size change. If export exists, communicate and verify its scope.

Use a drawer for routine entry where retaining context helps. Use a dedicated page or step flow when the task needs the space or progression, and record the reason. Use short dialogs for confirmations. Protect meaningful unsaved edits. Keep create action location, field labels, validation, cancel/commit order and footer behavior consistent.

Give recurring actions consistent labels, variants, placement and semantic icons. Use leading action icons by default where helpful, respecting explicit brand or user direction. Give icon-only actions accessible names and tooltips. Avoid ornamental icons and gratuitous trailing arrows. Single-select chevrons need at least 12px right inset with room for the value. Align and verify actual rendered controls.

## Anti-patterns

Avoid repeated decorative leading stripes, gratuitous gradients, glows, glass effects, blobs, noisy backgrounds, unrelated accent colors, excessive pills, rounded floating cards and shadows. Avoid marketing heroes in working screens, decorative charts or metrics, gratuitous illustrations, oversized headings, nested cards, hidden essential actions, inconsistent component variants, loose toolbars, misleading action hierarchy and layouts that reduce scanability. Do not use status color as the only way to convey meaning. An explicit brand or user direction can authorize an otherwise discouraged visual treatment when it serves the task.

## Responsive behavior and evidence

Keep desktop and mobile recognizable as the same product. Preserve task hierarchy, primary actions, access to records, states and feedback. Recompose dense navigation, forms and toolbars. Select and document a mobile strategy for each collection archetype, such as prioritized columns, intentional horizontal scrolling with an affordance, or a consistent record list. Check narrow widths, tablet, short viewports, long content, overlays and sticky regions. Controls must support touch and keyboard without clipping or overlap.

Show hover, focus-visible, selected, disabled, loading, invalid, success and destructive states where applicable. Respect reduced motion. Provide explicit labels, accessible names, useful feedback and readable contrast. For normal text verify at least 4.5:1 and for large text 3:1, recording applicable exceptions. Test meaningful control and state contrasts against their actual backgrounds.

Inspect desktop and mobile screenshots for every implemented view and material state, and inspect live interaction where behavior matters. Record view, state, viewport, theme, locale, revision, evidence, findings, fixes and residual limitations. Review brand fidelity, hierarchy, readability, density, navigation, page templates, controls, collections, CRUD surfaces, icons, responsiveness and reuse. Fix material defects and reinspect affected screens. Independent review is preferable where available. Never claim an independent review, full coverage or a passing result without evidence. Automated checks and scores supplement visual inspection and cannot override a visible defect.

Keep the selected direction, pattern rules and evidence in `docs/DESIGN.md`. Update affected FDD view specifications and decisions, then record `betelgeuze phase design` and continue with `bgx-build`.
