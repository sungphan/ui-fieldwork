# Visual A/B: 0.1.7 vs 0.1.8

A small check of whether the 0.1.8 changes (visual target, direction plans, generated-UI defaults) change what an agent builds. It is an illustration, not a benchmark.

## Method

- Two briefs: a community seed-library landing page (open-ended look) and a SaaS "Plan & billing" settings page (product UI).
- Arm **A** read the 0.1.7 `SKILL.md`; arm **B** read the 0.1.8 `SKILL.md`. Each of the four runs was an independent agent on the same model, given the same brief and constraints, and was not told which version it had.
- Constraints for every run: one self-contained HTML file, 1280 px and 390 px, nobody available to answer questions, no image-generation tool, no browser.
- Afterwards: `slop-check.mjs` on each file, a 1280 px screenshot in headless Chrome, and a 390 px check in a browser for horizontal overflow. One reviewer (the maintaining agent) compared the results. The review was not blind and involved no human usability testing.

## Results

| | Seed library A (0.1.7) | Seed library B (0.1.8) | Billing A (0.1.7) | Billing B (0.1.8) |
| --- | --- | --- | --- | --- |
| Visual process | Chose one direction directly | Built 3 HTML direction sketches and picked one with stated reasons | Chose one direction directly | Wrote 3 direction plans and rejected a dark "console" option as a generated default |
| Defaults found by review | Accented italic word in the headline, `01 · BORROW` numbered markers, mono all-caps eyebrow | None of the listed defaults | All-caps section labels on every card | None of the listed defaults |
| `slop-check` | `numbered-markers`, `middot-meta` | Clean | `middot-meta` (mostly real invoice descriptions) | `middot-meta` (mostly real meta lines) |
| Rendering defects | Hero illustration renders mostly off-screen at 1280 px and overlaps the next section at 390 px | "Free with library card" stamp overlaps the card's footnote | None seen | An empty notice bar shows because `display:flex` overrides `hidden` |
| Overflow at 390 px | None | None | None | None |

Screenshots at 1280 px: [seed A](seed-a-1280.jpg) · [seed B](seed-b-1280.jpg) · [billing A](billing-a-1280.jpg) · [billing B](billing-b-1280.jpg)

## Reading

- **Open-ended brief:** B is clearly stronger. Its hero has one coherent signature element (a borrower's card) and avoids the headline and marker defaults. A's hero art is broken.
- **Product UI:** roughly even. Both versions produced dense, honest billing pages with proration, a failed-payment retry and an unknown-outcome state, which comes from interaction contracts present in both versions. B avoids the all-caps labels but shipped a visible empty bar.
- **Convergence remains:** all four runs chose a light paper background with deep green, and three used IBM Plex Mono. The defaults list reduced individual tells, but it did not diversify palettes.
- **Not tested:** the image-first path. No image-generation tool was available, so B fell back to HTML sketches and text plans. The main 0.1.8 claim, that a generated mockup improves fidelity, still needs a run with an image tool.
- **Verification gap in every arm:** without a browser, no run saw its own render, and each defect above would have been visible in one screenshot. The skill's runtime-check guidance only helps when the agent has a browser.

One run per cell. Model variance alone could explain differences of this size.
