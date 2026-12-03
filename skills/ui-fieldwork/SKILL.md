---
name: ui-fieldwork
description: Plan, build, redesign, or audit user interfaces across web, mobile, desktop, and other interactive surfaces. Use for art direction, task flows, component behavior, adaptive layout, accessibility, or generic-looking UI. Ground decisions in the product and verify the changed experience at runtime.
license: MIT
---

# UI Fieldwork

Honor the user’s scope, platform and stack. Reuse project components, tokens, tools and assets. Apply only relevant guidance; backend-only work needs no UI workflow.

## Understand the job

- Inspect the affected interface, content and data. Define acceptance checks from the audience, entry state, main action, outcome and likely recovery path.
- Brainstorm without implementing. For flow audits, walk one or two in-scope goals before pattern scans; compare first-use and repeat-use needs when relevant. For focused reviews, stay on the requested surface. If runtime is unavailable, trace available evidence and mark the flow unverified. Report each finding’s task, friction, consequence and retest; rank blockers, loss and recurring friction ahead of cosmetics. Confirm scan hits in context. Preserve established choices for targeted fixes; compare structurally different approaches for open redesigns.
- Research uncertain decisions using references solving the same task. Record the pattern, fit and limitations. Galleries support visual exploration, shipped flows provide precedents, and research or platform guidance supports usability claims. Treat community complaints and UX laws as hypotheses; distinguish standards from house style.

## Adapt to the environment

Choose checks for supported devices, sizes, inputs and settings.

| Environment | Relevant checks |
| --- | --- |
| Web and embedded views | Preserve URL, history and scrolling behavior. Try zoom/text resizing and narrow reflow. WCAG reflow uses 320 CSS px for vertically scrolling content, except necessary two-dimensional layouts. Check nested scrolling and fixed UI obscuring focus or jump targets. |
| Native/hybrid mobile and tablets | Follow system navigation and safe areas. Try larger text, supported windows and the on-screen keyboard. Exercise Back, dismissal and pause/resume where task state changes. Keep essential actions reachable without hover. |
| Desktop, workspaces and terminals | Try the smallest supported window and primary input path; preserve familiar navigation and focus across panes and lists. |
| Remote, controller, kiosk and specialized input | Follow platform focus conventions. Exercise selection, Back/cancel and recovery with the real input method; check legibility at the intended distance. |

Give controls accessible names, visible focus, readable contrast and usable targets. Provide alternatives to hover, precise dragging and gestures when needed. Try supported long translations, larger text, reading direction, forced colors and reduced motion; keep controls and selection identifiable.

## Design and build

- Complete one representative screen and primary flow before scaling. Use realistic dense data, long labels and supported translations. For frequent data work, keep actions and comparison data together and panels/tables reachable with supported inputs.
- Match hierarchy to the job: operate, read, decide or explore. Use type, spacing, alignment and tokens to expose the next action and necessary information. Ground marketing/editorial imagery, motion and copy in actual content.
- Preserve drafts, filters, selection and reading position across details, Back, language and view changes. Keep mid-task controls reachable without losing context. On narrow layouts, expose destinations through wrapping, stacking or discoverable scrolling; keyboard focus must reveal them.
- For ecommerce, follow the decision through product, cart and checkout. Show price, availability, delivery and policy before commitment. Keep supported guest paths visible; exercise changed steps and their handoffs without losing valid input.
- Write familiar action/result labels with enough context for decisions, costs and consequences. Remove filler, hype, repetition and forced metaphors. Match claims to actual behavior; invent no metrics, endorsements, urgency, guarantees or capabilities. Distinguish demos, pending work and live results. Keep terminology and translations natural and consistent; match warmth to the situation without celebrating errors or loss.
- Critique interchangeable copy/sections, redundant cards and competing decoration. Check labels and messages against behavior. Fix confusing interaction rather than explaining it with more copy. Ask whether swapping the product name would leave the screen unchanged; use specific content, decisions and states while preserving established brand choices and familiar controls.
- Use catalogs for gaps, retaining the project’s stack. Prefer existing components or suitable native controls. Follow platform keyboard/focus conventions for complex widgets; primitive accessibility depends on composition. In web modals, check initial focus, Tab containment, Escape and focus restoration.
- Keep form reading, visual and focus order predictable, including help, recovery and auxiliary controls. Align web DOM order; avoid positive tabindex and removing useful keyboard access. Support paste, autofill, password managers and reuse of prior answers unless security or validity requires re-entry. Custom Enter shortcuts must respect IME composition and retain explicit submission.
- Keep labels/requirements visible and accept unambiguous formats without changing meaningful input. Avoid premature validation and unexplained disabled submission. On failure preserve valid input, focus the summary or invalid field as appropriate, associate errors and clear corrected errors.
- Acknowledge input promptly, keep feedback near the action and expose status changes to assistive technology without stealing focus. Avoid per-keystroke announcements or replacing whole live regions with results. Distinguish loading, success, first use, no matches, unavailable data and permission failure when recovery differs; provide a concrete next step.
- Distinguish drafts, saving, confirmed success, unknown outcomes and failure. A lost response does not prove failure: follow backend reconciliation/deduplication before a potentially duplicate retry; otherwise retain uncertainty and explain a safe next step. Preserve newer edits after earlier saves. Retain recoverable work within storage/privacy policy, scope drafts and results to their owner, and recheck authorization before replay after account/permission changes. Show honest progress, measured only when available, and supported cancellation/background continuation. Choose confirmation or undo by consequence and reversibility; important recovery must outlast a brief toast.
- Check request waterfalls and costly dependencies on the changed path. Keep typing responsive. Exercise rapid reversal, cancellation and navigation for stale results, lost focus and cleanup.

## Verify and hand off

Examples of outcomes when relevant to the task:

- When a save finishes after a newer edit, announce the confirmed version and remaining work together, for example: “Earlier version saved; newer edits are unsaved.” Adapt the wording to the product’s language and voice.
- A rejected booking can retain valid details and offer a known alternative. A failed availability request is not evidence of “No appointments.”

- Inspect the running interface at representative supported widths with realistic content. Exercise the main action and likely failure; check discoverability, wrapping and scrolling. Check changed status semantics and, when available, actual assistive announcements. Reuse project checks.
- For forms, enter from the first field, Tab forward, Shift+Tab back, submit, correct and retry. Include auxiliary controls and effort as well as reachability. Check context when mid-task controls receive focus and after activation. Restore logical focus when a control disappears.
- Separate source findings, render observations and exercised behavior. Screenshots do not prove focus order; accessibility trees do not establish speech, and automated checks alone do not establish conformance. Synthetic events do not prove real IME or password-manager behavior. Call your walkthrough an inspection; use measurements for performance claims and user evidence for behavior claims. State gaps.
- Fix in-scope defects and repeat the exposing check. For visual repairs compare the affected region before/after and repeat the interaction; diagnosis alone does not verify a patch. Keep verification notes in the assistant handoff, never in product UI. For UI code changes, end with one plain-text evidence line naming the route, behavior or concrete blocker:

```text
UI verification: checked — <render and interaction evidence>
UI verification: partial — <checks performed and gap>
UI verification: unavailable — <concrete runtime blocker>
UI verification: pending — <runnable browser check remaining>
```

Perform remaining runnable checks within scope whenever possible. Use pending only for a concrete in-scope check. Keep the evidence line outside quotes and code blocks. The optional Codex hook can resume the final pending line once; audits and planning can report evidence in ordinary prose.
