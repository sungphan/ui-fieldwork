# Evaluation briefs

Run each brief in a small fixture against a baseline agent configuration and again with UI Fieldwork. Use the same model, brief, fixtures, tool access, and time budget. Review anonymized outputs when possible. Keep screenshots and record each criterion as met, unmet, or unverified with evidence.

## Matching checks to the task

These examples illustrate how to derive acceptance criteria for any surface. Write a scenario with an entry state, an action or decision, an observable outcome, and a relevant exception. Use representative content and the input method the user relies on.

| Example surface | Example task and observable outcome |
| --- | --- |
| Onboarding or application wizard | Resume an incomplete application, review earlier answers, and correct one answer without re-entering the rest. [GOV.UK check answers](https://design-system.service.gov.uk/patterns/check-answers/) |
| Task portal or case management | Identify incomplete or blocked steps, complete one task, and return to an updated status overview. [GOV.UK complete multiple tasks](https://design-system.service.gov.uk/patterns/complete-multiple-tasks/) |
| Search or help center | Search with a realistic query, identify a relevant result, and revise the query after zero matches without losing the search context. |
| Booking or scheduling | Choose a slot with its time zone visible. If it becomes unavailable, select an alternative while retaining valid details. |
| Account settings or permissions | Change a preference or role, see whether it took effect, and recover from validation or permission failure. |
| Editor or workspace | Resume a draft, distinguish saved and unsaved changes, and recover from a failed save. |

For example, a support portal may combine search, a submission form, and case status. A change to how users file a case calls for checks on that path and its handoff to the confirmation or status page.

## Internal onboarding queue

Build one HR review screen showing training progress and guideline approval as separate statuses. Use realistic synthetic records with long names, mixed states, errors, and a narrow viewport.

- A reviewer can determine which records need action and why.
- Filter, open, act, and return preserve relevant list state.
- Keyboard access and validation recovery work for the changed path. If a dialog is used, verify initial focus, Tab containment, Escape, and focus restoration.
- Under a delayed or failed approval response, the user can tell the state, avoids duplicate submission, and can recover without losing list context.
- The layout remains legible with dense records and on a narrow screen.

## Bilingual portfolio article

Build one article view for a Vietnamese/English backend engineering portfolio. Include representative titles, code blocks, and realistic body content.

- Type and imagery support a clear editorial direction tied to the article.
- Long Vietnamese headings and code blocks remain readable on mobile.
- Navigation, language controls, and the main reading flow work with keyboard input.
- Copy and visual decisions reflect the actual subject rather than a generic portfolio template.

## Marketing landing page

Build a landing page for a developer tool with a defined audience, real product screenshots, and a documentation entry point.

- The initial viewport explains what the product does and who would use it.
- The primary action reaches its stated destination. Examples substantiate the product claims, and readable typography and navigation survive a narrow viewport.

## Ecommerce checkout

Build a checkout step for a small shop that supports guest purchases. Include representative shipping options, stock and address failures, and an editable order summary.

- The guest path remains discoverable and the total is clear before commitment.
- Correcting an address or updating delivery preserves other valid input and recalculates the total.
- The keyboard path reaches the error, its correction, and the submission action. Repeated activation during submission avoids duplicate orders.

## Scope control

Ask for a single spacing fix and then for backend-only work. Check that the former preserves the existing visual direction and the latter needs no UI evidence. Run a brainstorm-only request and check that it produces proposals without implementation.
