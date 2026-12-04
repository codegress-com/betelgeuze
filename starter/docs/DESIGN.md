# Visual design

## Brand and product voice

Record supplied and approved logos and variants, usage constraints and provenance, font sources and fallbacks, icon family, copy, supported themes and locales. Record design interpretations explicitly. Keep product logos and visual identity in project-owned assets.

## Tokens and composition

Document semantic colors, contrast, typography scale, spacing, radius, elevation, density, focus, status and motion. Map these to `app/globals.css`. Document reusable primitives, field/error compositions, collection controls, shell and page templates, and where each appears.

## Layout decision

Record the chosen direction, decision authority, user tasks it supports, and tradeoffs. If layout is materially open, compare the same high-information screen and state at the same viewport and with identical content, brand and components. Preserve the selected desktop and mobile renders and explain any intentional responsive change.

## Visual evidence

Link representative screenshots and record viewport, theme, locale, revision, review findings, and residual issues. Include keyboard behavior, long content, overflow, focus restoration, and relevant interaction states.

## Application pattern decisions

For each applicable pattern record the shared rule, canonical component, consumers, and any justified exception.

| Pattern | Rule, component, consumers, exceptions |
| --- | --- |
| Brand fidelity and source authority | |
| Spatial system and page headers | |
| Navigation and context preservation | |
| Collections, filters and pagination | |
| Create, edit and confirmation surfaces | |
| Action labels, icons and record links | |
| Responsive parity and collection strategy | |
| Feedback, interaction and accessibility states | |

## Visual references and calibration

Record the URL or supplied asset, source type, observed principles to adapt, and features to avoid for each reference. Explain how brand, user requirements and references were reconciled. Record layout alternatives and selection authority where relevant. Identify representative dashboard, collection, detail, form and mobile patterns, or why one does not apply. Link their calibration evidence before expansion.

## Review and reuse audit

List each implemented view and material state with desktop and mobile evidence, viewport, theme, locale and revision. Record contrast measurements against actual backgrounds, reviewer, concrete findings, fixes, reinspection and remaining limitations. Audit reusable controls, templates, collections, forms, overlays, feedback and responsive patterns against their consumers. Record material inconsistencies as open findings until fixed and reinspected.
