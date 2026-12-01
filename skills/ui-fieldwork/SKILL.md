---
name: ui-fieldwork
description: Plan, build, redesign, or audit user interfaces across web, mobile, desktop, and other interactive surfaces. Use for art direction, task flows, component behavior, adaptive layout, accessibility, or generic-looking UI. Ground decisions in the product and verify the changed experience at runtime.
license: MIT
---

# UI Fieldwork

Honor the user’s scope, platform and stack. Reuse the project’s design system, tooling and assets. Apply only guidance relevant to the changed task; backend-only work needs no UI workflow.

## Understand the job

- Inspect affected screens, components, tokens, copy and data. Define acceptance checks from the audience, entry state, main action, expected result and likely recovery path.
- Brainstorm proposals and tradeoffs without implementing. For flow audits, walk one or two in-scope goals from entry to outcome or recovery before running pattern scans. If runtime is unavailable, trace the flow from available evidence and mark it unverified. For a focused review, stay on the requested surface and state what the evidence supports. Compare first-use and repeat-use paths when their needs differ. For each finding, name the task, friction, consequence and a way to retest. Rank blockers, loss and recurring friction ahead of cosmetic issues. Treat scan hits as leads until confirmed in context. Preserve the direction for targeted fixes; for open-ended redesigns, compare approaches that differ in structure, interaction or storytelling.
- Research uncertain design decisions using references that solve the same task. Record the pattern, fit and limitations. Use galleries for visual exploration, shipped flows for precedents, and research or platform guidance for usability claims. Treat community complaints and UX laws as hypotheses, and distinguish standards from house style.
- For data-heavy workflows, keep frequent actions visible, preserve familiar shortcuts and keep comparison data together when adapting layouts. Make panel and table content reachable with the supported input methods.

## Adapt to the environment

Select checks for the supported devices, window sizes, inputs and system settings.

| Environment | Design and verification |
| --- | --- |
| Web and embedded views | Respect existing URL, history and scrolling behavior. Try zoom or text resizing and narrow reflow. Check nested scroll areas and controls obscured by fixed UI. |
| Native or hybrid mobile and tablets | Follow system navigation and safe areas. Try touch, larger system text, supported window sizes and the on-screen keyboard with a focused field. Exercise Back, dismissal or pause/resume when they affect task state. Keep essential actions reachable without hover. |
| Desktop apps, workspaces and terminal UI | Test the smallest supported window and the primary keyboard or pointer path. Preserve familiar navigation and focus during window, pane or list changes. |
| Remote, controller, kiosk or other specialized input | Follow the platform's input and focus conventions. Test the real input path, including selection, Back or cancel, recovery and legibility at the intended viewing distance. |

- Give interactive controls accessible names, visible focus and usable target sizes. Where relevant, offer a reachable alternative to hover, precise dragging or gestures. Try long translations, larger text and reading direction when the product supports them.

## Design and build

- Design one representative screen and complete its primary flow before scaling the pattern. Use representative content and data, including dense records, long labels, and translated copy when supported.
- Match hierarchy to the surface’s job: operate, read, decide or explore. Make the next action and relevant information easy to find through typography, spacing, alignment and tokens. For marketing or editorial work, ground the visual anchor and specific copy in real content. Give imagery and motion a clear job.
- Keep mid-task controls reachable without losing context. Preserve relevant drafts, filters, selection and reading position across details, Back, language or view changes. Fixed UI must leave focused items and jump targets visible.
- On narrow layouts, keep essential destinations visible or provide an obvious way to reach them. Let short navigation lists wrap or stack when appropriate. If a strip scrolls sideways, make the overflow discoverable and ensure keyboard focus reveals each destination.
- For ecommerce, follow the purchase decision across product detail, cart, and checkout. Surface price, availability, delivery and policy details before commitment. When guest checkout is supported, keep that path visible and preserve it across steps. Exercise the changed step and its handoff.
- Write copy that names the actual action, result or next step in familiar words. Put essential information first; remove filler, repeated explanations, inflated adjectives and forced metaphors. Keep enough context for decisions, costs and consequences. Match claims to supported behavior: do not invent metrics, endorsements, urgency, guarantees or capabilities; distinguish demos and pending work from live results. Keep terminology consistent and translations natural. Adapt warmth to the product and situation; avoid jokes or celebration around errors and data loss.
- Critique the render for interchangeable copy or sections, redundant cards and decoration competing with the task. Check labels against what controls actually do and messages against success, pending and failure behavior. Remove text that adds no useful meaning; fix confusing interaction rather than explaining it with more copy. Ask whether the same screen could serve an unrelated product by swapping its name. Use actual content, decisions and states to make it specific. Keep established brand choices and familiar controls unless evidence supports changing them.
- Consult component catalogs for gaps, not as a reason to change stacks. Use existing project components or native controls where suitable. For complex widgets, follow platform keyboard and focus conventions; primitive accessibility still depends on application composition. In web modals, test initial focus, Tab containment, Escape and focus restoration. Preserve readable contrast and reduced-motion behavior.
- Keep related form fields in a predictable reading and focus sequence. Place help and recovery actions where they remain discoverable without avoidable detours during entry. Align web DOM and visual order; do not patch the sequence with positive tabindex or remove useful controls from keyboard access. Support paste, autofill and password managers. Reuse prior answers within a process unless security, validity or the task requires re-entry. Custom Enter shortcuts must respect IME composition and retain an explicit submit action.
- Keep labels and requirements visible; accept unambiguous formats without changing meaningful input. Avoid premature validation unless feedback prevents wasted work. Let submission explain corrections rather than leaving an unexplained disabled action. On failure, preserve valid input, focus a summary or invalid field as appropriate, associate inline errors and clear corrected errors.
- Acknowledge input promptly and keep routine feedback near the action. Make status changes available to assistive technology without stealing focus; avoid announcing every keystroke or replacing an entire live region with results. Design relevant loading, success, empty and failure states with a concrete next step. Distinguish first use, no matches, unavailable data and lack of permission when recovery differs.
- Distinguish local drafts, saving, confirmed server success and failure. Retain recoverable work within privacy and storage constraints. For long tasks, show honest progress, measured only when available, and offer cancellation or background continuation when supported. Choose confirmation or undo by consequence and actual reversibility; important recovery must outlast a brief toast.
- Check avoidable request waterfalls and costly UI dependencies on the changed path. Keep typing responsive while work or motion runs. Test rapid reversal, cancellation and navigation for stale results, stranded focus and cleanup.

## Verify and hand off

- Inspect the running interface at representative supported widths with realistic content. Try the main action and likely failure; check discoverability, wrapping and scrolling. Where status feedback changes, check its accessible semantics and, when available, its announcement with assistive technology. Reuse project checks and tools.
- For changed forms, enter values from the first field, Tab forward, Shift+Tab back, submit, correct an error and retry. Include auxiliary controls; assess effort as well as reachability. For mid-task controls, check context when focus arrives and after activation. If a control disappears, restore focus to a logical target.
- Separate render observations, source findings and exercised behavior. A screenshot cannot verify focus order; synthetic keyboard events cannot prove real IME or password-manager behavior. Label your own walkthrough as an inspection. Support performance claims with measurements and claims about user behavior with user evidence. State material gaps.
- Fix defects in scope and repeat the check that exposed them. Summarize the changed surface and end the handoff with one plain-text evidence line when the turn changes UI code. Add the route, behavior, or concrete reason on the same line.

```text
UI verification: checked — <render and interaction evidence>
UI verification: partial — <checks performed and gap>
UI verification: unavailable — <concrete runtime blocker>
UI verification: pending — <runnable browser check remaining>
```

If a runnable check remains, perform it during the turn whenever possible. Use pending only for a concrete check that can run within the current scope. Put the evidence line outside quotes and code blocks. The optional Codex hook reads the final pending evidence line and can resume the turn once. An audit-only or planning turn can report evidence in ordinary prose.
