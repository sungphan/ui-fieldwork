---
name: ui-fieldwork
description: Design, build, redesign, or audit user-facing interfaces on web and native platforms with product-specific art direction and runtime verification. Use for UI/UX work on any screen, page, component, or workflow, including requests to fix generic AI-looking design.
license: MIT
---

# UI Fieldwork

Work from the user's project and preserve its interaction conventions unless the requested change calls for revisiting them. This skill covers brief, design, implementation, and review. Use existing project tools and design assets.

## Understand the job

- Identify the surface, audience, primary job, and the action or information that makes the page useful. Inspect relevant screens, components, tokens, copy, and data before editing.
- Derive acceptance checks from the changed user task. Identify what the user arrives with, what they need to understand or do, what outcome they can observe, and how they can recover if a relevant step fails. On mixed surfaces, apply this to each affected task. Use the [task examples](references/evaluation.md) to see how the same method adapts across products.
- Scale the work to the request. A targeted fix uses the existing direction. For a new design or major redesign with an open brief, explore two materially different approaches to layout, interaction, or storytelling, then choose based on the brief. Present alternatives for a decision when the user asks to brainstorm.
- For a design decision that benefits from research, compare a few references that solve the same task. Record the specific pattern, why it fits, and where it breaks. Use [design rules](references/design-rules.md) for source-backed patterns. A screenshot suggests a visual option. A shipped flow shows behavior. Research supports claims within its tested context.
- For desktop tools, developer tools, and data-heavy workflows, use [desktop interaction rules](references/desktop-workflows.md) to preserve task context and evaluate density, latency, and recovery.

## Design and build

- Design one representative screen and complete its primary flow before scaling the pattern. Use representative content and data, including dense records, long labels, and translated copy when supported.
- Make the hierarchy express the user's priorities. Use content structure, typography, spacing, and alignment before adding decoration. Preserve or establish repeatable component and typography rules. Choose imagery and motion that support the page's purpose.
- For a product surface, design the relevant states and recovery paths. For marketing and portfolios, give the primary story a visual anchor and use specific copy. Give every label and supporting line a job.
- For ecommerce, follow the purchase decision across product detail, cart, and checkout. Identify which price, availability, delivery, and policy details users need before committing. Exercise the changed step and its handoff to the next one.
- Review the render for generic copy, interchangeable sections, repeated badges, redundant cards, or decoration competing with the task. Explain what a change would improve on this screen. Treat these signals as critique prompts and allow them where they serve a clear purpose.
- Respect the user’s component and framework choices. Reuse suitable project components. Browse catalogs for ideas when helpful and let the project requirements drive implementation. When choosing or changing a complex widget, read [component selection](references/component-selection.md) for library fit and the widget’s keyboard, focus, and state contract. Preserve readable contrast and reduced-motion behavior.

## Verify and hand off

- For implementation, inspect the running interface using the available browser or native runtime. Cover a representative narrow and wide viewport where supported, the main action, and the state most likely to break the layout or recovery path.
- Exercise relevant keyboard navigation, focus and validation behavior. Run applicable project checks. Keep screenshot observations, interaction results and source-only findings grounded in what was actually inspected.
- Fix defects in scope and repeat the check that exposed them. Summarize the changed surface and end the handoff with one plain-text evidence line when the turn changes UI code. Add the route, behavior, or concrete reason on the same line.

```text
UI verification: checked — <render and interaction evidence>
UI verification: partial — <checks performed and gap>
UI verification: unavailable — <concrete runtime blocker>
UI verification: pending — <runnable browser check remaining>
```

If a runnable check remains, perform it during the turn whenever possible. The optional Codex hook reads the final pending evidence line and can resume the turn once. An audit-only or planning turn can report evidence in ordinary prose.

For trial briefs and acceptance criteria, see [evaluation cases](references/evaluation.md).
