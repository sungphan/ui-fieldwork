---
name: ui-fieldwork
description: Plan, build, redesign, or audit user interfaces across web, mobile, desktop, and other interactive surfaces. Use for art direction, visual exploration from mockups or references, task flows, component behavior, adaptive layout, accessibility, or generic-looking UI. Ground decisions in the product and verify the changed experience at runtime.
license: MIT
---

# UI Fieldwork

Honor the user’s scope, platform and stack. Reuse project components, tokens, tools and assets. Apply only relevant guidance; backend-only work needs no UI workflow.

## Understand the job

- Inspect the affected interface, content and data. Define acceptance checks from the audience, entry state, main action, outcome and likely recovery path.
- Brainstorm without implementing. For flow audits, walk one or two in-scope goals before pattern scans; compare first-use and repeat-use needs when relevant. For focused reviews, stay on the requested surface. If runtime is unavailable, trace available evidence and mark the flow unverified. Report each finding’s task, friction, consequence and retest; rank blockers, loss and recurring friction ahead of cosmetics. Confirm scan hits in context. Preserve established choices for targeted fixes; compare structurally different approaches for open redesigns.
- Research uncertain decisions using references solving the same task. Record the pattern, fit and limitations. Galleries support visual exploration, shipped flows provide precedents, and research or platform guidance supports usability claims. Treat community complaints and UX laws as hypotheses; distinguish standards from house style.

## Set a visual target

Code models implement a picture better than they invent one from prose. For new screens, open redesigns or "looks generic" requests, fix the look as an image before writing UI code; skip this for targeted fixes inside an established design.

- Read an existing `DESIGN.md`, theme or token files first and treat them as binding. If the project has none and the user approves a direction, record it in `DESIGN.md`: 4–6 named colors with roles, typefaces and scale, spacing, radius, elevation and component notes, so later screens and other tools reuse it.
- Get candidate directions from the strongest source available, in order: user-supplied mockups, screenshots or references; an image-generation or design tool in this session (for example an image model or a design-canvas MCP); otherwise two or three quick static HTML variants. Never claim a tool you do not have.
- Before generating, write a compact plan per direction: 4–6 named colors with roles, typefaces with roles and scale, a one-sentence layout concept, and the one memorable element. Check each plan against the generated-UI defaults below and revise anything you would produce for any similar product.
- Vary deliberately. Offer about half the directions close to the current product and half structurally different; say which axes vary (layout, density, color, type, imagery) and which are locked by the brand. Generate with real content and the real platform frame, at the size you will verify.
- Brief image and design tools like a designer, not with adjectives such as "modern, clean, beautiful". State the screen's job and audience, the real headings, labels and data, platform and pixel size, layout structure with named components, density, and the plan's colors, type and references. Ask for one flat full screen per image with legible text, no device frame, perspective or decorative background. Keep project tokens in the tool's design-system input when it has one rather than repeating them in every prompt.
- A mockup and page artwork are two different images. Never show the mockup, a crop or a renamed copy on the page; if you save it, name it `target-*`. If the page needs a photo or illustration, make a second request for the subject alone, with no text, navigation or buttons, and open the file to confirm before using it. If an image cannot be generated or saved, continue from the written plan and still deliver the interface.
- Let the user pick or combine. If nobody can answer, as in an autonomous run, pick the direction that best fits the brief, say why in the handoff and list the others so the user can switch. Then turn the chosen image into a build spec: layout and grid, measured spacing, type roles and sizes, colors mapped to tokens, component states, and behavior the image cannot show (empty, error, loading, focus, narrow layout). List decisions separately from open questions; give every invented control a purpose or remove it. Choose the narrow layout rather than squeezing the desktop image.
- Build toward the target, then compare a screenshot of the same state at the reference viewport side by side with the image. Fix hierarchy, spacing, type and alignment drift; record intentional deviations. The image is a target, not a contract: real content, accessibility, DOM and platform constraints win, and a matching screenshot does not verify behavior.

## Adapt to the environment

Choose checks for supported devices, sizes, inputs and settings.

| Environment | Relevant checks |
| --- | --- |
| Web and embedded views | Preserve URL, history and scrolling behavior. Try zoom/text resizing and narrow reflow. WCAG reflow uses 320 CSS px for vertically scrolling content, except necessary two-dimensional layouts. Check nested scrolling and fixed UI obscuring focus or jump targets. |
| Native/hybrid mobile and tablets | Follow system navigation and safe areas. Try larger text, supported windows and the on-screen keyboard. Exercise Back, dismissal and pause/resume where task state changes. Keep essential actions reachable without hover. |
| Desktop, workspaces and terminals | Try the smallest supported window and primary input path; preserve familiar navigation and focus across panes and lists. |
| Remote, controller, kiosk and specialized input | Follow platform focus conventions. Exercise selection, Back/cancel and recovery with the real input method; check legibility at the intended distance. |

Give controls accessible names, visible focus, readable contrast and usable targets. Provide alternatives to hover, precise dragging and gestures when needed. Try supported long translations, larger text, reading direction, forced colors and reduced motion; keep controls and selection identifiable.

## Define interaction contracts

For changed behavior below, agree what the user can do and what must survive interruption. Select relevant rows; a cosmetic fix needs no new router, widget or fallback architecture.

| Changed surface | Contract and exposing check |
| --- | --- |
| Web navigation and shareable views | Use the existing router and URL APIs for appropriate route, filter, sort and pagination state. Keep private drafts and credentials out of URLs. Deliberate navigation may add history; transient typing should not add an entry per character. Open a copied URL, reload, then use real Back/Forward: rendered controls and results must agree with the restored view. On list/detail return, check focus and scroll context; full route changes need an appropriate title and focus destination. |
| Composite widgets and overlays | Prefer existing accessible components or native controls. For custom widgets, consult the matching [WAI-ARIA APG pattern](https://www.w3.org/WAI/ARIA/apg/patterns/) when uncertain; roles alone do not implement keys. Distinguish focus, active option and committed selection. Exercise supported arrows, Enter/Space, Escape, Tab and reopening. An active descendant must exist and stay visible after filtering. Trap focus only in modal dialogs; restore it to the trigger or a logical successor when the trigger disappears. |
| Data tables and large collections | Use semantic tables for tabular reading; choose an interactive grid only when its task warrants managed cell navigation. Keep sort state, headers and selection scope understandable. State whether bulk selection covers this page, loaded rows or all matches. After filtering, sorting, deletion or virtualization, keep focus on a meaningful surviving target and prevent a stale selection from acting on unintended records. |
| Localized values | Use project or platform locale formatting, language/direction metadata and translation messages. Keep canonical IDs and submitted values separate from display strings; do not parse a formatted label back into a date or amount. Distinguish date-only values from instants; show the relevant time zone for appointments. Test a supported alternate locale and a day boundary without changing the underlying value. |
| Performance and partial loading | Start with the changed user action and the project's budget. Measure relevant loading, interaction latency or layout movement with the dataset, device/network profile and tool recorded. A load score does not prove typing responsiveness; a lab run does not establish field performance. Exercise slow or failed data, images or optional scripts on the affected path. Keep the supported core task or an honest recovery path usable; add a no-JavaScript path only when the product requires it. |

## Design and build

- Complete one representative screen and primary flow before scaling. Use realistic dense data, long labels and supported translations. For frequent data work, keep actions and comparison data together and panels/tables reachable with supported inputs.
- Match hierarchy to the job: operate, read, decide or explore. Use type, spacing, alignment and tokens to expose the next action and necessary information. Ground marketing/editorial imagery, motion and copy in actual content.
- Preserve drafts, filters, selection and reading position across details, Back, language and view changes. Keep mid-task controls reachable without losing context. On narrow layouts, expose destinations through wrapping, stacking or discoverable scrolling; keyboard focus must reveal them.
- For ecommerce, follow the decision through product, cart and checkout. Show price, availability, delivery and policy before commitment. Keep supported guest paths visible; exercise changed steps and their handoffs without losing valid input.
- Write familiar action/result labels with enough context for decisions, costs and consequences. Remove filler, hype, repetition and forced metaphors. Match claims to actual behavior; invent no metrics, endorsements, urgency, guarantees or capabilities. Distinguish demos, pending work and live results. Keep terminology and translations natural and consistent; match warmth to the situation without celebrating errors or loss.
- Critique interchangeable copy/sections, redundant cards and competing decoration. Check labels and messages against behavior. Fix confusing interaction rather than explaining it with more copy. Ask whether swapping the product name would leave the screen unchanged; use specific content, decisions and states while preserving established brand choices and familiar controls.
- Where the brief leaves the look open, do not spend that freedom on generated-UI defaults: Inter or system sans for everything; purple-to-blue or indigo gradients and gradient headline text; cream background with a terracotta accent; near-black with one acid accent; identical rounded cards with the same soft shadow; a tracked ALL-CAPS eyebrow above every heading; one accented word per headline; `01 / 02 / 03` markers on content that is not a sequence; `A · B · C` meta strings; `→` appended to every link; fade-up on every section; an icon tile above every feature. Each is fine when chosen for the brief or when it carries product meaning. Spend boldness in one place and keep the rest quiet. When Node is available, `node <skill-dir>/scripts/slop-check.mjs <files>` flags common tells; treat hits as prompts to review, not as defects.
- Use catalogs for gaps, retaining the project’s stack. Primitive accessibility depends on composition. In web modals, check naming, initial focus, Tab containment, Escape and focus restoration, including nested popups.
- Keep form reading, visual and focus order predictable, including help, recovery and auxiliary controls. Align web DOM order; avoid positive tabindex and removing useful keyboard access. Support paste, autofill, password managers and reuse of prior answers unless security or validity requires re-entry. Custom Enter shortcuts must respect IME composition and retain explicit submission.
- Keep labels/requirements visible and accept unambiguous formats without changing meaningful input. Avoid premature validation and unexplained disabled submission. Server validation remains authoritative; map its errors to fields or the form. On failure preserve valid input, focus the summary or invalid field as appropriate, associate errors and clear corrected errors. Error-summary links must reach the affected controls.
- Acknowledge input promptly, keep feedback near the action and expose status changes to assistive technology without stealing focus. Avoid per-keystroke announcements or replacing whole live regions with results. Distinguish loading, success, first use, no matches, unavailable data and permission failure when recovery differs; provide a concrete next step.
- Distinguish drafts, saving, confirmed success, unknown outcomes and failure. A lost response does not prove failure: follow backend reconciliation/deduplication before a potentially duplicate retry; otherwise retain uncertainty and explain a safe next step. Preserve newer edits after earlier saves. Retain recoverable work within storage/privacy policy, scope drafts and results to their owner, and recheck authorization before replay after account/permission changes. Show honest progress, measured only when available, and supported cancellation/background continuation. Choose confirmation or undo by consequence and reversibility; important recovery must outlast a brief toast.
- Check request waterfalls and costly dependencies on the changed path. Keep typing responsive. Exercise rapid reversal, cancellation and navigation for stale results, lost focus and cleanup.

## Verify and hand off

Examples of outcomes when relevant to the task:

- When a save finishes after a newer edit, announce the confirmed version and remaining work together, for example: “Earlier version saved; newer edits are unsaved.” Adapt the wording to the product’s language and voice.
- A rejected booking can retain valid details and offer a known alternative. A failed availability request is not evidence of “No appointments.”

- Inspect the running interface at representative supported widths with realistic content. Exercise the main action and likely failure; check discoverability, wrapping and scrolling. Check changed status semantics and, when available, actual assistive announcements. Reuse project checks.
- Report a browser as `unavailable` only after trying to launch one. With no browser tool, use an installed Chrome, Edge or Chromium. It is often missing from `PATH`: on macOS check `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`, on Windows `Program Files`. If a sandbox stops it, request permission to run it outside, or name the sandbox as the blocker. Then look at the result: `<chrome> --headless --user-data-dir=<new-temp-dir> --window-size=1280,900 --screenshot=<out.png> <url>`. Below about 500 px that window crops a wider layout, so capture narrow widths from a local page holding an iframe of that width. If you attach through a debugging port, pick an unused one and confirm the page is yours.
- For forms, enter from the first field, Tab forward, Shift+Tab back, submit, correct and retry. Include auxiliary controls and effort as well as reachability. Check context when mid-task controls receive focus and after activation. Restore logical focus when a control disappears.
- Separate source findings, render observations and exercised behavior. Screenshots do not prove focus order; accessibility trees do not establish speech, and automated checks alone do not establish conformance. Synthetic events do not prove real IME or password-manager behavior. Call your walkthrough an inspection; use measurements for performance claims and user evidence for behavior claims. State gaps.
- Fix in-scope defects and repeat the exposing check. For visual repairs compare the affected region before/after and repeat the interaction; diagnosis alone does not verify a patch. Keep verification notes in the assistant handoff, never in product UI. For UI code changes, end with one plain-text evidence line naming the route, behavior or concrete blocker:

```text
UI verification: checked — <render and interaction evidence>
UI verification: partial — <checks performed and gap>
UI verification: unavailable — <concrete runtime blocker>
UI verification: pending — <runnable browser check remaining>
```

Perform remaining runnable checks within scope whenever possible. Use pending only for a concrete in-scope check. Keep the evidence line outside quotes and code blocks. The optional Stop hook (Codex or Claude Code) can resume the final pending line once; audits and planning can report evidence in ordinary prose.
