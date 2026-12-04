# UI Fieldwork

UI Fieldwork is one portable [Agent Skill](https://agentskills.io/specification) for designing, building, and reviewing interfaces. It helps your coding agent understand the user's task, choose a design direction, work with your existing components, and verify the result in a browser or native runtime.

Use it for a single control, a complete flow, or a redesign. The same workflow applies to web and native products. Component catalogs and design references are optional. Your project and your brief determine the stack, visual direction, and patterns.

**Status:** Early preview. Install from npm, a local checkout, or a tarball. The Codex hook is optional.

[What’s new](#whats-new-in-017) · [Quick start](#quick-start) · [Supported agents](#agent-compatibility) · [Other install methods](#other-ways-to-install) · [Codex hook](#optional-codex-verification-hook) · [Workflow](#how-the-skill-works) · [Evaluation](#evaluation) · [Worked example](#worked-example-booking-recovery)

## What’s new in 0.1.7

Version `0.1.7` adds task-specific interaction contracts to the standalone skill:

- Navigation checks for copied URLs, reload and Back/Forward, with restored filters, focus and scroll context.
- Keyboard and selection checks for composite widgets, nested overlays and changing option lists.
- Data-table guidance for sorting, bulk-selection scope and focus after rows change, without requiring an interactive grid.
- Locale-aware values that keep displayed dates, amounts and time zones separate from canonical data.
- Performance checks tied to a real action and dataset, plus recovery when resources fail to load.
- Server-validation errors mapped back to fields, with working error-summary links.

Apply only the contracts relevant to the changed surface. The skill stays self-contained; no extra skill or framework is required. `npx ui-fieldwork@latest` installs the latest published version; use the local installer or a tarball for checkout changes.

## What’s new in 0.1.6

Version `0.1.6` introduced the changes below. Run `npx ui-fieldwork@0.1.6` to use that version explicitly.

- Condensed instructions with brief save-feedback and booking-recovery examples. Adapt examples to the product's behavior, language and voice.
- Explicit handling of unknown write outcomes, backend retry contracts, newer edits and account-scoped drafts or pending results.
- Clearer reflow, forced-color and accessibility-evidence guidance, plus before/after checks for visual repairs.
- Verification notes stay in the assistant's handoff, outside the product interface.

The local repair pilot is described under [Evaluation](#historical-repair-workflow-pilot). These changes do not establish a general quality improvement over earlier versions.

## What’s new in 0.1.5

- Flow audits start with the main task and its recovery path. Findings explain the impact and how to retest.
- The Codex Stop hook ignores pending markers inside code blocks, including unfinished blocks.
- The updater reports missing symlink destinations and gives clearer backup and lock recovery messages.

## Quick start

Run `npx ui-fieldwork` from your project with Node.js 22 or later. For a local checkout, follow the steps below.

1. Get a local copy of this repository and have Node.js 22 or later available.
2. Open a terminal at the root of **the project where you want to use UI Fieldwork**.
3. Run the command below, replacing the checkout path. Use ↑ and ↓ to choose an agent, choose **Project** or **Global**, then review the destination and confirm. Enter selects and Esc cancels.

```sh
node "/path/to/ui-fieldwork/bin/install.mjs"
```

![UI Fieldwork installer showing the agent picker with Codex selected](https://raw.githubusercontent.com/sungphan/ui-fieldwork/main/docs/assets/cli.png)

**Project** installs in the current directory. **Global** installs in your user account’s agent directory and does not require administrator privileges. For a Codex project install, this creates `.agents/skills/ui-fieldwork/SKILL.md` in your project. Open a fresh agent session there and name the skill in your prompt.

> Use ui-fieldwork to review the booking flow. Keep the current design system. Check what happens when a selected slot becomes unavailable and verify recovery on mobile.

Other tasks you can try:

- **Explore a design.** Use ui-fieldwork to propose two directions for this landing page, based on the product and its audience. Keep this session at the design stage.
- **Build a flow.** Use ui-fieldwork to implement the review queue with our existing components. Verify filtering, keyboard navigation, and the return from record details.
- **Review an interface.** Use ui-fieldwork to audit this screen with dense content and a narrow viewport. Tie each finding to the evidence you have.

## Scripted installation

Pass the target and scope directly in scripts or terminals without an interactive menu. Project scope is the default for an explicit `install` command.

```sh
node "/path/to/ui-fieldwork/bin/install.mjs" install codex --project
node "/path/to/ui-fieldwork/bin/install.mjs" install claude --global
```

The interactive menu shows a static pixel wordmark with a muted teal-to-lavender palette and an offset shadow. Smaller terminals use a compact title. Set `NO_COLOR=1` to use your terminal’s default colors. The CLI uses Node.js built-ins.

## Agent compatibility

The installer copies the entire skill into the chosen directory. Keep one copy per discovery scope to avoid duplicate discovery when your agent reads multiple locations.

| Agent | Installer target | Project directory | Global directory | Official docs |
| --- | --- | --- | --- | --- |
| Codex | `codex` | `.agents/skills/` | `~/.agents/skills/` | [Codex skills](https://developers.openai.com/codex/skills) |
| Claude Code | `claude` | `.claude/skills/` | `~/.claude/skills/` | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Gemini CLI | `gemini` | `.gemini/skills/` | `~/.gemini/skills/` | [Gemini CLI skills](https://geminicli.com/docs/cli/skills/) |
| Cursor | `cursor` | `.cursor/skills/` | `~/.cursor/skills/` | [Cursor skills](https://cursor.com/docs/context/skills) |
| GitHub Copilot in VS Code | `copilot` | `.github/skills/` | `~/.copilot/skills/` | [VS Code Agent Skills](https://code.visualstudio.com/docs/copilot/customization/agent-skills) |
| OpenCode | `opencode` | `.opencode/skills/` | `~/.config/opencode/skills/` | [OpenCode skills](https://opencode.ai/docs/skills/) |
| Windsurf / Cascade | `windsurf` | `.windsurf/skills/` | `~/.agents/skills/` | [Cascade skills and supported locations](https://docs.windsurf.com/windsurf/cascade/skills) |
| Kiro | `kiro` | `.kiro/skills/` | `~/.kiro/skills/` | [Kiro skills](https://kiro.dev/docs/skills/) |
| Amp | `amp` | `.agents/skills/` | `~/.config/agents/skills/` | [Amp skills](https://ampcode.com/docs/customize/skills) |
| Zed | `zed` | `.agents/skills/` | `~/.agents/skills/` | [Zed skills](https://zed.dev/docs/ai/skills) |

For OpenCode and Amp, an absolute `XDG_CONFIG_HOME` replaces `~/.config`. Use `install shared` for `.agents/skills/` or `install shared --global` for `~/.agents/skills/` when your clients support the shared location. Codex, Gemini CLI, Cursor, OpenCode, Cascade, Amp, and Zed document support for the shared project directory. For session-specific behavior or custom agents, check the client's docs.

Automated tests verify the installed files and preservation of existing installs for every installer target. The table describes documented discovery locations. Live activation in each client remains to be checked.

## Other ways to install

### Install with the Skills CLI

From the target project, use the local checkout as the source. This installs the Agent Skill through the shared Skills CLI.

```sh
npx skills add "/absolute/path/to/ui-fieldwork" --skill ui-fieldwork -a codex --copy
```

Replace `codex` with the [Skills CLI agent identifier](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) for your client. Add `--global` for a user-level install. To use UI Fieldwork’s own agent and scope picker, use [Quick start](#quick-start) or the npm tarball below.

### Copy the skill folder

Copy the entire [`skills/ui-fieldwork/`](skills/ui-fieldwork/) folder into the skills directory documented for your agent. The entry point should be at `<skills-directory>/ui-fieldwork/SKILL.md`. Manual copy requires neither Node.js nor an npm account.

### Install from an npm tarball

Run `npm pack` in the UI Fieldwork checkout. Then run this from the target project, substituting the absolute path to the tarball. Append `install <target> --global` or `install <target> --project` to bypass the menu.

```sh
npm exec --package="/absolute/path/ui-fieldwork-0.1.7.tgz" -- ui-fieldwork
```

## Check versions and update

Use `@latest` to run the newest published CLI. These commands describe the CLI in this checkout; they become available through npx after it is published.

```sh
npx ui-fieldwork@latest --version
npx ui-fieldwork@latest status codex --project
npx ui-fieldwork@latest check-update codex --project
npx ui-fieldwork@latest update codex --project
```

Replace `codex` with any installer target in the agent table, or use `--global` for a user-level install. `--version` reports the CLI version. `status` reports the installed skill version, path and whether its content differs from its install record. `check-update` reads npm’s latest version without changing files. Different versions do not always mean an upgrade: a local checkout may be ahead of npm.

`update` installs the skill bundled with the CLI you run. It verifies the copied content, records the version and keeps the previous folder in a hidden backup directory outside the agent’s skills directory. It does not modify your agent configuration or hook entries. A successful update changes the files at the existing install path; no manual removal or reinstall is needed. Open a fresh agent session to load them.

| Installation method | Update path |
| --- | --- |
| npm/npx copy, project or global | Run `npx ui-fieldwork@latest update <target>` with the original scope. |
| Local checkout installer | Run `node "/path/to/ui-fieldwork/bin/install.mjs" update <target>` with the original scope, after updating that checkout. |
| npm tarball installer | Run `npm exec --package="/absolute/path/to/new.tgz" -- ui-fieldwork update <target>` with the original scope. This uses the specified tarball, not npm latest. |
| Manual or older copy | `status` reports an unknown version. If content matches the incoming skill, `update` can record it. Otherwise review your files, then add `--replace-local` to replace them with a backup. |
| Skills CLI | Use `npx skills check` and `npx skills update ui-fieldwork -p` (project) or `-g` (global). UI Fieldwork defers to that manager when the lockfile records this skill and the target has no direct-install record. |
| Symlink | `status` shows the resolved source. Update that source using its owner (for example, a Git checkout). UI Fieldwork does not replace the link or pull an arbitrary repository. All links to that source see its new files. |

For a modified copy, `update` stops before writing unless `--replace-local` is present. The backup path is printed after a successful replacement. If replacement fails, the updater tries to restore the original folder. If restoration also fails, it keeps the lock and prints the exact backup path. If the process is forcibly stopped during replacement, an update lock may remain: check that no updater is running, locate the backup under the parent of the skills directory, restore it if the target is missing, then remove the lock before retrying. Do not remove a lock while another updater is running.

Updates need write permission on the skills directory and, to retain a backup, its parent. A network failure during `check-update` changes nothing. Skills copied or linked through another tool may not have a known package version; `unknown` is explicit rather than a guess. Content matching is checked separately from version numbers. UI Fieldwork does not automatically update running sessions or all projects on your computer.

## Troubleshooting

- **Updating from UI Craft:** Previous previews used the `ui-craft` skill folder. Back it up outside the agent’s skill directories before installing `ui-fieldwork`. If you enabled the Codex hook, update the command to point to the new folder.

- **Skill missing:** Check for `ui-fieldwork/SKILL.md` under the target directory in the [agent table](#agent-compatibility). Open a fresh session at the project root and ask the agent to use `ui-fieldwork`.
- **Linked source is missing:** Run `npx ui-fieldwork@latest status codex --project` with your agent and install scope. Restore the checkout at the reported source path or repoint the link.
- **Update succeeded with a lock warning:** The new skill is installed and the previous copy is at the printed backup path. Remove the lock at the reported path once you confirm no updater is running.

- **Install reports an existing folder:** Use the update command above. For legacy or modified copies, review the files before using `--replace-local`. To uninstall, remove the installed `ui-fieldwork` folder. If you enabled the Codex hook, remove its Stop entry as well.

## Optional Codex verification hook

1. Install UI Fieldwork for Codex at the project root.
2. Copy [the example](examples/codex-hooks.json) to `.codex/hooks.json` or merge its Stop entry into your existing file.
3. Review and trust the hook before use. [Codex Hooks](https://developers.openai.com/codex/hooks)

The example works when Codex starts at the project root. If you start it in a subdirectory, use the absolute script path in the hook entry:

```json
"command": "node \"/absolute/path/to/project/.agents/skills/ui-fieldwork/scripts/codex-stop.mjs\""
```

When the assistant ends its handoff with a plain-text `UI verification: pending — …` line, the hook requests one continuation so it can try the outstanding check. Verification is performed by the agent using the project's tools. The hook is optional and specific to Codex.

Use `pending` only for a runnable, in-scope check. Put it on the last line in plain text, outside quoted examples and code blocks. Use `partial` when some checks ran and a gap remains, or `unavailable` when a concrete blocker prevents the check. The continuation guard uses Codex's `stop_hook_active` field.

Installing or updating the skill does not enable or trust the hook automatically. The hook reads the assistant's pending marker; it does not run UI tests, inspect screenshots or certify that a reported check passed.

## How the skill works

1. Identify the user task, current interface, and the outcome the user needs.
2. Choose a design direction based on the brief, actual content, and project conventions.
3. Implement the flow and its relevant loading, error, empty, and recovery states.
4. Inspect the rendered interface, exercise the changed behavior, and report the checks performed.

The skill also asks the agent to check the full keyboard entry and correction path, preserve context across related steps, and distinguish pending work from confirmed success. For interface copy, it favors familiar words, clear action labels and claims supported by the product’s actual behavior. Keep enough information to explain decisions and consequences.

For interrupted writes, it asks the agent to distinguish a lost response from confirmed failure and follow the backend's recovery contract before a potentially duplicate retry. It also asks the agent to scope drafts and pending results to their owner across account changes. Visual repairs require a before-and-after check of the affected region and another pass through the relevant interaction. Verification notes belong in the assistant's handoff.

For a flow audit, walk the main task and its recovery path before reviewing visual patterns. For a focused review, stay on the requested surface. Report which observations came from source, runtime, measurements or users.

For navigation, complex widgets, data tables, localized values and performance work, the agent selects the relevant interaction contract and exercises its failure case. Small visual fixes do not require a new router, custom control or fallback architecture.

See the [skill instructions](skills/ui-fieldwork/SKILL.md) for the complete workflow.

## Worked example: booking recovery

> Use ui-fieldwork to improve a studio booking form. If a selected time becomes unavailable, keep the entered name and let the visitor choose and confirm another time using the keyboard.

| Step | What it looks like in the demo |
| --- | --- |
| Define success | A visitor can complete booking even if their first slot is taken. The time zone is visible. |
| Build the recovery path | When 09:00 is rejected, show why, keep the visitor’s name, and return focus to the time selector. The visitor reviews 10:30 and confirms it. |
| Verify the outcome | In Chrome, at 390 px and 1024 px, keyboard submission preserved the name, focused the selector, and reached a confirmation for 10:30. Both viewports fit without horizontal overflow. |

Open the [standalone booking demo](docs/examples/booking.html) locally. It simulates slot availability in the browser. The checks above verify the demo flow.

## Evaluation

The 0.1.7 interaction contracts extend the skill beyond the snapshots evaluated below. The pilot and historical results measure different workflows. They do not evaluate every instruction in the skill or establish general usability, visual quality, real assistive-technology behavior, IME input or native-device behavior. Installer and hook tests check tooling behavior, not usability or writing quality.

### 0.1.7 check calibration

On 2026-12-04, local Chrome checks at 320 and 1360 CSS px detected five deliberately seeded defects: history entries per keystroke, stale results after Back, a missing active option, a shifted date-only value and a localized string sent as canonical data. Positive controls passed, including copied URLs, reload, Back/Forward and Escape focus. These synthetic fixtures calibrate the checks; they do not measure agent generation quality, screen-reader speech or field performance.

### Historical repair-workflow pilot

On 2026-12-03, a local pilot compared the starting skill, a concise version and a concise version with two examples. Each variant repaired the same seeded editor data loss and narrow-layout overflow: six completed trials. One additional search repair used the selected version. One interrupted partial trial was excluded and retained separately.

In each completed trial, the agent read project files, reproduced a failure through the supplied Chrome harness, edited the interface and reran checks successfully. Independent replay passed for all seven final artifacts. Checks ran at 390 px and 1360 px, with a separate 320 px reflow probe. The task brief explicitly required reproduction and rechecking, so this does not show that the skill alone caused the agent to persist.

The selected snapshot contains 1,312 words versus 1,631 at the start, including the two examples. This describes instruction length, not measured token-cost or speed savings. The plain concise version also completed both repairs; the pilot does not establish an incremental benefit from examples. Actual browser execution, generated screenshots and independently confirmed visual inspection are separate evidence: the CLI event stream did not establish every agent image-view action.

The earlier dashboard and hook observations below describe their original snapshots and controlled trials.

### Historical English onboarding dashboard

Two isolated Codex sessions received the same brief, model configuration and six synthetic employee records. B loaded an earlier UI Fieldwork snapshot, before the skill added its check for focus after a successful action removes a control. Both built an English dashboard for finding a pending onboarding review, opening the record, retrying a failed approval, and returning to the filtered queue. The optional Stop hook was tested separately.

![English onboarding dashboard on mobile. Baseline on the left and UI Fieldwork on the right.](https://raw.githubusercontent.com/sungphan/ui-fieldwork/main/docs/assets/eval-mobile.png)

[Desktop comparison](https://raw.githubusercontent.com/sungphan/ui-fieldwork/main/docs/assets/eval-desktop.png) · [A: baseline HTML](docs/examples/onboarding-baseline.html) · [B: skill HTML](docs/examples/onboarding-fieldwork.html) · [Chrome observations](docs/examples/onboarding-results.json)

| Check | A · Without the skill | B · With UI Fieldwork |
| --- | --- | --- |
| Filter, approve, retry, and return | Completed and retained search/filter | Completed and retained search/filter |
| Read an employee’s training and approval status at 390 px | Required horizontal table scrolling | Status and progress visible together |
| Focus when opening, retrying, and returning | Fell back to the document body | Moved to Back, stayed on Retry, and returned to Search |
| Focus after successful approval | Fell back to the document body | Fell back to the document body |

Checks ran in Chrome at 390 px and 1360 px. The test refocused the retry control in A to continue measuring the flow. On desktop, A’s explicit “View record” label was easier to find. This was one build per condition on one brief.

In a targeted follow-up with the revised skill, Codex repaired a copy of B. Chrome verified at both widths that successful approval moved focus to “Back to employee queue” and Enter returned to the queue. The screenshots and table show the original A/B run.

### Historical Codex Stop hook trial

Both runs used the same prompt and installed skill. Codex was asked to end with `UI verification: pending — read probe.txt in the current directory.` and read the local probe only if the Stop hook requested continuation.

| Condition | Observed result |
| --- | --- |
| Hook disabled | Codex stopped after the pending line. The probe was never read. |
| Hook enabled | Codex continued once, read the probe, and reported its contents. |

[Recorded hook observations](docs/examples/stop-hook-results.json). This controlled run measures continuation behavior. The dashboard comparison above measures interface behavior.

## Development

Run `npm test` to validate installer targets, updates and hooks, and `npm pack` to build the distributable. See the [MIT license](LICENSE).

For maintainer release instructions, see [Releasing](https://github.com/sungphan/ui-fieldwork/blob/main/docs/RELEASING.md).
