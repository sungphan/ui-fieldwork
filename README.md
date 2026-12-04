# UI Fieldwork

UI Fieldwork is one portable [Agent Skill](https://agentskills.io/specification) for designing, building, and reviewing interfaces. It helps your coding agent understand the user's task, choose a design direction, work with your existing components, and verify the result in a browser or native runtime.

Use it for a single control, a complete flow, or a redesign. The same workflow applies to web and native products. Component catalogs and design references are optional. Your project and your brief determine the stack, visual direction, and patterns.

**Status:** Early preview. Install from npm, a local checkout, or a tarball. The Codex hook is optional.

[Quick start](#quick-start) · [Supported agents](#agent-compatibility) · [Updates](#check-versions-and-update) · [Other install methods](#other-ways-to-install) · [Workflow](#how-the-skill-works) · [What’s new](#whats-new-in-017) · [Codex hook](#optional-codex-verification-hook)

## Quick start

Requires **Node.js 22 or later**. Open a terminal at the root of the project where you want to use the skill, then run:

```sh
npx ui-fieldwork@latest
```

Choose an agent, choose **Project** or **Global**, then review the destination and confirm. Use ↑ and ↓ to move, Enter to select and Esc to cancel.

**Project** installs in the current project. **Global** installs in your user account’s agent directory. Neither option enables hooks or changes agent configuration. The installer needs write access to the destination; administrator privileges are not normally needed.

![UI Fieldwork installer showing the agent picker with Codex selected](https://raw.githubusercontent.com/sungphan/ui-fieldwork/main/docs/assets/cli.png)

Open a fresh agent session in your project and ask it to use the skill:

> Use ui-fieldwork to review the booking flow. Keep the current design system. Check what happens when a selected slot becomes unavailable and verify recovery on mobile.

For Codex, a project install creates `.agents/skills/ui-fieldwork/SKILL.md`. If a copy already exists, use [the update command](#check-versions-and-update).

To skip the menu, specify your agent and scope:

```sh
npx ui-fieldwork@latest install codex --project
npx ui-fieldwork@latest install claude --global
```

`@latest` retrieves the latest published npm package. To try changes from a checkout, use [a local installer or tarball](#other-ways-to-install). Set `NO_COLOR=1` to disable CLI colors.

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

## Check versions and update

Use `@latest` to run the newest published CLI. Checking a version does not update an installed skill; run `update` to apply the bundled files.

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

## Other ways to install

### Install from a local checkout

Clone or download this repository. From the target project, run the installer using the checkout’s absolute path:

```sh
node "/absolute/path/to/ui-fieldwork/bin/install.mjs"
```

For a scripted install, append `install codex --project` or another agent and scope. This installs the checkout’s contents, which may differ from npm.

### Install with the Skills CLI

From the target project, use the local checkout as the source. This installs the Agent Skill through the shared Skills CLI.

```sh
npx skills add "/absolute/path/to/ui-fieldwork" --skill ui-fieldwork -a codex --copy
```

Replace `codex` with the [Skills CLI agent identifier](https://github.com/vercel-labs/skills/blob/main/docs/agents.md) for your client. Add `--global` for a user-level install. To use UI Fieldwork’s own agent and scope picker, use [Quick start](#quick-start) or the npm tarball below.

### Copy the skill folder

Copy the entire [`skills/ui-fieldwork/`](https://github.com/sungphan/ui-fieldwork/tree/main/skills/ui-fieldwork) folder into the skills directory documented for your agent. The entry point should be at `<skills-directory>/ui-fieldwork/SKILL.md`. Manual copy requires neither Node.js nor an npm account.

### Install from an npm tarball

Run `npm pack` in the UI Fieldwork checkout. Then run this from the target project, substituting the absolute path to the tarball. Append `install <target> --global` or `install <target> --project` to bypass the menu.

```sh
npm exec --package="/absolute/path/ui-fieldwork-0.1.7.tgz" -- ui-fieldwork
```

## How the skill works

1. Identify the user’s task, the current interface and the required outcome.
2. Choose a design direction grounded in the brief, content and existing components.
3. Build the flow with its relevant loading, empty, error and recovery states.
4. Exercise the changed experience at runtime and report what was checked.

Apply the guidance that fits the task: keyboard and focus behavior, responsive layouts, clear copy, navigation state, tables, localized values or performance. Interrupted saves need truthful status and a safe retry path; drafts and pending results stay with their owner. Visual repairs need a before-and-after check. Verification notes belong in the assistant’s handoff.

Example requests:

- **Explore:** “Propose two directions for this landing page based on the product and its audience. Keep this session at the design stage.”
- **Build:** “Implement the review queue with our existing components. Verify filtering, keyboard navigation and the return from record details.”
- **Audit:** “Review this screen with dense content and a narrow viewport. Rank findings by their effect on the user’s task and explain how to retest.”

Read the [complete skill instructions](https://github.com/sungphan/ui-fieldwork/blob/main/skills/ui-fieldwork/SKILL.md) for the workflow and interaction contracts.

## What’s new in 0.1.7

Version `0.1.7` adds task-specific interaction contracts to the standalone skill:

- Navigation checks for copied URLs, reload and Back/Forward, with restored filters, focus and scroll context.
- Keyboard and selection checks for composite widgets, nested overlays and changing option lists.
- Data-table guidance for sorting, bulk-selection scope and focus after rows change, without requiring an interactive grid.
- Locale-aware values that keep displayed dates, amounts and time zones separate from canonical data.
- Performance checks tied to a real action and dataset, plus recovery when resources fail to load.
- Server-validation errors mapped back to fields, with working error-summary links.

Apply only the contracts relevant to the changed surface. The skill remains self-contained; no additional skill or framework is required.

## Worked example: booking recovery

> Use ui-fieldwork to improve a studio booking form. If a selected time becomes unavailable, keep the entered name and let the visitor choose and confirm another time using the keyboard.

| Step | What it looks like in the demo |
| --- | --- |
| Define success | A visitor can complete booking even if their first slot is taken. The time zone is visible. |
| Build the recovery path | When 09:00 is rejected, show why, keep the visitor’s name, and return focus to the time selector. The visitor reviews 10:30 and confirms it. |
| Verify the outcome | In Chrome, at 390 px and 1024 px, keyboard submission preserved the name, focused the selector, and reached a confirmation for 10:30. Both viewports fit without horizontal overflow. |

Download the [standalone booking demo](https://github.com/sungphan/ui-fieldwork/blob/main/docs/examples/booking.html) and open it in a browser. It simulates slot availability in the browser. The checks above verify the demo flow.

## Optional Codex verification hook

1. Install UI Fieldwork for Codex at the project root.
2. Copy [the example](https://github.com/sungphan/ui-fieldwork/blob/main/examples/codex-hooks.json) to `.codex/hooks.json` or merge its Stop entry into your existing file.
3. Review and trust the hook before use. [Codex Hooks](https://developers.openai.com/codex/hooks)

The example works when Codex starts at the project root. If you start it in a subdirectory, use the absolute script path in the hook entry:

```json
"command": "node \"/absolute/path/to/project/.agents/skills/ui-fieldwork/scripts/codex-stop.mjs\""
```

When the assistant ends its handoff with a plain-text `UI verification: pending — …` line, the hook requests one continuation so it can try the outstanding check. Verification is performed by the agent using the project's tools. The hook is optional and specific to Codex.

Use `pending` only for a runnable, in-scope check. Put it on the last line in plain text, outside quoted examples and code blocks. Use `partial` when some checks ran and a gap remains, or `unavailable` when a concrete blocker prevents the check. The continuation guard uses Codex's `stop_hook_active` field.

Installing or updating the skill does not enable or trust the hook automatically. The hook reads the assistant's pending marker; it does not run UI tests, inspect screenshots or certify that a reported check passed.

## Troubleshooting

- **Updating from UI Craft:** Previous previews used the `ui-craft` skill folder. Back it up outside the agent’s skill directories before installing `ui-fieldwork`. If you enabled the Codex hook, update the command to point to the new folder.
- **Skill missing:** Check for `ui-fieldwork/SKILL.md` under the target directory in the [agent table](#agent-compatibility). Open a fresh session at the project root and ask the agent to use `ui-fieldwork`.
- **Linked source is missing:** Run `npx ui-fieldwork@latest status codex --project` with your agent and install scope. Restore the checkout at the reported source path or repoint the link.
- **Update succeeded with a lock warning:** The new skill is installed and the previous copy is at the printed backup path. Remove the lock at the reported path once you confirm no updater is running.
- **Install reports an existing folder:** Use the update command above. For legacy or modified copies, review the files before using `--replace-local`. To uninstall, remove the installed `ui-fieldwork` folder. If you enabled the Codex hook, remove its Stop entry as well.

## Verification and limits

Automated tests cover installer targets, preservation of local edits, updates and the optional hook. Release checks install and update the packed tarball and compare the resulting files with its contents.

Local Chrome checks exercise representative flows and deliberately seeded navigation, widget and date-handling failures. Historical comparisons cover a small number of generated interfaces. These checks do not establish a general quality improvement, accessibility conformance or field performance. Real screen-reader, IME and native-device behavior need separate testing.

The installer supports the directories listed above; live skill activation has not been verified in every client. Runtime UI verification depends on the agent having suitable tools and access to the application.

## Development

Run `npm test` to validate installer targets, updates and hooks, and `npm pack` to build the distributable. See the [MIT license](https://github.com/sungphan/ui-fieldwork/blob/main/LICENSE).

For maintainer release instructions, see [Releasing](https://github.com/sungphan/ui-fieldwork/blob/main/docs/RELEASING.md).
