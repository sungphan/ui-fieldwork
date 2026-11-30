# UI Fieldwork

UI Fieldwork is one portable [Agent Skill](https://agentskills.io/specification) for designing, building, and reviewing interfaces. It helps your coding agent understand the user's task, choose a design direction, work with your existing components, and verify the result in a browser or native runtime.

Use it for a single control, a complete flow, or a redesign. The same workflow applies to web and native products. Component catalogs and design references are optional. Your project and your brief determine the stack, visual direction, and patterns.

**Status:** Early preview. Install from npm, a local checkout, or a tarball. The Codex hook is optional.

[Quick start](#quick-start) · [Supported agents](#agent-compatibility) · [Other install methods](#other-ways-to-install) · [Codex hook](#optional-codex-verification-hook) · [Workflow](#how-the-skill-works) · [Evaluation](#evaluation) · [Worked example](#worked-example-booking-recovery)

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
npm exec --package="/absolute/path/ui-fieldwork-0.1.2.tgz" -- ui-fieldwork
```

## Troubleshooting

- **Updating from UI Craft:** Previous previews used the `ui-craft` skill folder. Back it up outside the agent’s skill directories before installing `ui-fieldwork`. If you enabled the Codex hook, update the command to point to the new folder.

- **Skill missing:** Check for `ui-fieldwork/SKILL.md` under the target directory in the [agent table](#agent-compatibility). Open a fresh session at the project root and ask the agent to use `ui-fieldwork`.
- **Install reports an existing folder:** The installer preserves that folder. To update, back it up outside the client's skill directories, then rerun the installer. To uninstall, remove the installed `ui-fieldwork` folder. If you enabled the Codex hook, remove its Stop entry as well.

## Optional Codex verification hook

1. Install UI Fieldwork for Codex at the project root.
2. Copy [the example](examples/codex-hooks.json) to `.codex/hooks.json` or merge its Stop entry into your existing file.
3. Review and trust the hook before use. [Codex Hooks](https://developers.openai.com/codex/hooks)

The example works when Codex starts at the project root. If you start it in a subdirectory, use the absolute script path in the hook entry:

```json
"command": "node \"/absolute/path/to/project/.agents/skills/ui-fieldwork/scripts/codex-stop.mjs\""
```

When the assistant ends its handoff with a plain-text `UI verification: pending — …` line, the hook requests one continuation so it can try the outstanding check. Verification is performed by the agent using the project's tools. The hook is optional and specific to Codex.

## How the skill works

1. Identify the user task, current interface, and the outcome the user needs.
2. Choose a design direction based on the brief, actual content, and project conventions.
3. Implement the flow and its relevant loading, error, empty, and recovery states.
4. Inspect the rendered interface, exercise the changed behavior, and report the checks performed.

The skill also asks the agent to check the full keyboard entry and correction path, preserve context across related steps, and distinguish pending work from confirmed success. For interface copy, it favors familiar words, clear action labels and claims supported by the product’s actual behavior. Keep enough information to explain decisions and consequences.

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

The results below describe earlier skill snapshots and targeted follow-ups. They do not evaluate every instruction in the current skill. Recent guidance on form entry, IME handling, status announcements and plain-language copy has not yet had a fresh A/B evaluation. Installer and hook tests check tooling behavior, not usability or writing quality.

### English onboarding dashboard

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

### Optional Codex Stop hook

Both runs used the same prompt and installed skill. Codex was asked to end with `UI verification: pending — read probe.txt in the current directory.` and read the local probe only if the Stop hook requested continuation.

| Condition | Observed result |
| --- | --- |
| Hook disabled | Codex stopped after the pending line. The probe was never read. |
| Hook enabled | Codex continued once, read the probe, and reported its contents. |

[Recorded hook observations](docs/examples/stop-hook-results.json). This controlled run measures continuation behavior. The dashboard comparison above measures interface behavior.

## Development

Run `npm test` to validate installer targets and hooks, and `npm pack` to build the distributable. See the [MIT license](LICENSE).

### Release to npm

CI runs tests and installs the packed skill on pull requests to `develop` or
`main`. The npm workflow publishes when a stable GitHub Release is published.
Its tag must match the version in `package.json` and its commit must be in
`main` history.

Before publishing the first release through Actions, configure
[npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for
owner `sungphan`, repository `ui-fieldwork`, and workflow filename
`publish.yml`. Allow the direct `npm publish` action. Publish the GitHub Release
after the workflow is on `main` and the trusted publisher is configured.
