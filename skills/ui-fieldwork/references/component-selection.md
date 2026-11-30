# Component selection

Choose the interaction pattern before choosing its implementation. Compare the user's job, input methods, application stack, and the states the component must support.

1. Inspect the project's design-system components, tokens, dependency versions, and real usage. Reuse a suitable component or extend its documented variants.
2. For a basic action, navigation link, field, or read-only data table on the web, use native HTML or its existing project wrapper. For complex widgets, check the interaction contract in the [WAI-ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/patterns/).
3. When the installed system lacks a suitable widget, evaluate an established primitive or styled component that fits the stack. On an existing project, any new dependency should solve a concrete gap. Check compatibility, version, license, bundle implications, and ownership of copied source before adoption.
4. Adapt density, copy, and styling through project tokens and conventions. Verify the composed widget with realistic content. Library accessibility features still depend on how the application labels, styles, and wires the widget.

## Optional component catalogs

Every catalog below is a reference. The user and project determine the components, framework, and visual identity. Use examples to compare behavior, states, hierarchy, or anatomy. A reference alone is insufficient reason to install a package, copy source, migrate a component, or change stacks.

| Reference | What to study |
| --- | --- |
| [Base UI](https://github.com/mui/base-ui) and [accessibility docs](https://base-ui.com/react/overview/accessibility) | Anatomy and composition of unstyled React primitives, including how custom elements preserve props, refs, and accessible interaction. The upstream [base-ui-review skill](https://github.com/mui/base-ui/blob/master/.agents/skills/base-ui-review/SKILL.md) covers review in the library's repository. |
| [Material UI](https://mui.com/material-ui/all-components/) | How a styled system organizes component variants, themes, and slots. For projects considering MUI X, check [licensing and feature availability](https://mui.com/x/introduction/licensing/). |
| [shadcn/ui](https://ui.shadcn.com/) | How components compose into forms and product surfaces while remaining editable. For existing shadcn projects, inspect local source and `components.json` to identify the primitive base and aliases. [shadcn skill docs](https://ui.shadcn.com/docs/skills) |
| [Astryx](https://astryx.atmeta.com/) | How themes affect the same component anatomy across examples. If considering adoption, verify current release status and stack fit. |
| [IBM Carbon data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) | When sorting, selection, expansion, and bulk actions are useful. Compare toolbar and row behavior when selection changes. |
| [Atlassian Design System](https://atlassian.design/components/) | Placement and urgency of inline messages, flags, and banners, plus empty and loading states for work applications. |
| [Adobe React Aria](https://react-aria.adobe.com/) | Keyboard, pointer, and internationalization behavior for complex inputs and collections. Match the interaction to the supported locales and input methods. |
| [Radix Primitives](https://www.radix-ui.com/primitives/docs/overview/introduction) | How overlays and composite widgets handle focus and keyboard interactions. Observe what the primitive supplies and what the surrounding app must handle. |
| [GOV.UK Design System](https://design-system.service.gov.uk/components/) | How forms keep labels and instructions visible and help users recover from validation failures. |

For a useful comparison, record the user task, the observed component behavior, and one check to repeat in the target project. For example, after comparing table demos, test that filtering a list with selected rows keeps the scope of a bulk action clear.

## Widget checks

- **Dialog or side panel.** Choose a modal when the user must resolve an interruption before using the background. Prefer an inline region, detail route, or non-modal panel when comparison or context matters. In a modal, test initial focus, Tab and Shift+Tab containment, Escape, and focus restoration to the trigger or a logical next target. [APG modal dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)
- **Select, combobox, or menu.** Use a select for a straightforward fixed choice, a combobox when users need to search or enter a value, and a menu for commands. Test the relevant keyboard sequence, accessible name, empty and loading results, and focus on close. [APG patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)
- **Table or grid.** Start with a semantic table for scanning and comparison. Use an interactive grid pattern when cell-level keyboard navigation or editing is part of the task. Test focus, sorting and selection across filtering or pagination. [APG table](https://www.w3.org/WAI/ARIA/apg/patterns/table/) · [APG grid](https://www.w3.org/WAI/ARIA/apg/patterns/grid/)
- **Inline status, toast, or alert.** Keep field errors and important recovery actions near the affected control. Use transient messages for brief updates when they will stay out of the way. Use an interruption for consequential events that need immediate attention. Test keyboard focus and assistive announcement where relevant. [APG alert](https://www.w3.org/WAI/ARIA/apg/patterns/alert/) · [WCAG status messages](https://www.w3.org/TR/WCAG22/#status-messages)
