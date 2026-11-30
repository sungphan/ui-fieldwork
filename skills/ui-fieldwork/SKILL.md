---
name: ui-fieldwork
description: Plan, build, redesign, or audit user interfaces across web, mobile, desktop, and other interactive surfaces. Use for art direction, task flows, component behavior, adaptive layout, accessibility, or generic-looking UI. Ground decisions in the product and verify the changed experience at runtime.
license: MIT
---

# UI Fieldwork

Honor the user's scope, platform and stack. Start with the project's design system, tooling and assets. Apply the guidance relevant to the changed task.

## Understand the job

- Inspect relevant screens, components, tokens, copy and data. For each affected task, identify the audience, entry state, main action or decision, expected result, and relevant failure or recovery path. Use that scenario to define acceptance checks.
- In brainstorm mode, present proposals and tradeoffs. In an audit, tie findings to evidence and rank by impact on the task. For targeted fixes, preserve the existing direction. For an open-ended redesign, compare approaches that differ in structure, interaction or storytelling.
- For a design decision that benefits from research, compare references that solve the same task. Record the pattern, why it fits, and where it breaks. Use galleries for visual exploration, shipped flows for precedents, and research or platform guidance for claims about usability and interaction.
- For desktop and data-heavy workflows, keep frequent actions visible, retain relevant drafts, filters and selection, and preserve familiar shortcuts. Keep comparison data together when adapting to mobile. Check that data and actions inside panels and tables remain reachable with the relevant input methods.

## Adapt to the environment

Identify the supported devices, window sizes, input methods and relevant system settings. Use these examples to select checks for the affected task.

| Environment | Design and verification |
| --- | --- |
| Web and embedded views | Respect existing URL, history and scrolling behavior. Try zoom or text resizing and narrow reflow. Check nested scroll areas and controls obscured by fixed UI. |
| Native or hybrid mobile and tablets | Follow system navigation and safe areas. Try touch, larger system text, supported window sizes and the on-screen keyboard with a focused field. Exercise Back, dismissal or pause/resume when they affect task state. Keep essential actions reachable without hover. |
| Desktop apps, workspaces and terminal UI | Test the smallest supported window and the primary keyboard or pointer path. Preserve familiar navigation and focus during window, pane or list changes. |
| Remote, controller, kiosk or other specialized input | Follow the platform's input and focus conventions. Test the real input path, including selection, Back or cancel, recovery and legibility at the intended viewing distance. |

- Give interactive controls accessible names, visible focus and usable target sizes. Where relevant, offer a reachable alternative to hover, precise dragging or gestures. Try long translations, larger text and reading direction when the product supports them.

## Design and build

- Design one representative screen and complete its primary flow before scaling the pattern. Use representative content and data, including dense records, long labels, and translated copy when supported.
- Make the next action and relevant information easy to find. For marketing or editorial work, choose a visual anchor grounded in the actual content and use specific copy. Use typography, spacing, alignment and tokens to create hierarchy. Give imagery and motion a clear job.
- Keep controls needed mid-task easy to reach from where the user works. When changing language, view or preferences, carry over the meaningful section, selection or draft. Choose placement for the flow. If a control or header stays fixed, check that it leaves focused items and jump targets visible.
- On narrow layouts, keep essential destinations visible or provide an obvious way to reach them. Let short navigation lists wrap or stack when appropriate. If a strip scrolls sideways, make the overflow discoverable and ensure keyboard focus reveals each destination.
- For ecommerce, follow the purchase decision across product detail, cart, and checkout. Surface price, availability, delivery and policy details before commitment. When guest checkout is supported, keep that path visible and preserve it across steps. Exercise the changed step and its handoff.
- Review the render for generic copy, interchangeable sections, repeated badges, redundant cards, or decoration competing with the task. Explain what a change would improve on this screen. Treat these signals as critique prompts and allow them where they serve a clear purpose.
- Respect the user’s component and framework choices. Reuse suitable project components. Browse catalogs for ideas when helpful and let the project requirements drive implementation. Use native controls for simple interactions and check the platform’s keyboard and focus conventions for complex widgets. For a web modal, test initial focus, Tab containment, Escape and focus restoration. Preserve readable contrast and reduced-motion behavior.
- Design task-relevant loading, empty, success and failure states. Acknowledge input promptly and keep routine feedback near the action. Keep form labels visible, preserve valid input and offer a concrete recovery step. Report save or sync success after confirmation. For longer tasks, show honest progress and offer cancellation or background continuation when supported. Check avoidable sequential requests and costly UI dependencies on the changed path.

## Verify and hand off

- For implementation, inspect the running interface on representative widths where supported. Try realistic content, the main action and the state most likely to fail. Check that the action is discoverable and usable, including when content wraps or a panel scrolls. Reuse project checks and tools.
- Exercise relevant keyboard navigation through success, failure and return. For a control used mid-task, start in context, tab to it, activate it and continue. Check context when focus reaches the control and again after activation. If the focused control disappears or becomes unavailable, move focus to a logical next target when needed. Run applicable project checks. Ground screenshot observations, interaction results and source findings in what was inspected.
- Fix defects in scope and repeat the check that exposed them. Summarize the changed surface and end the handoff with one plain-text evidence line when the turn changes UI code. Add the route, behavior, or concrete reason on the same line.

```text
UI verification: checked — <render and interaction evidence>
UI verification: partial — <checks performed and gap>
UI verification: unavailable — <concrete runtime blocker>
UI verification: pending — <runnable browser check remaining>
```

If a runnable check remains, perform it during the turn whenever possible. The optional Codex hook reads the final pending evidence line and can resume the turn once. An audit-only or planning turn can report evidence in ordinary prose.
