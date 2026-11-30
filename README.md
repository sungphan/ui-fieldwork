# UI Craft

UI Craft is one portable [Agent Skill](https://agentskills.io/specification) for designing, building, and reviewing interfaces. It helps your coding agent understand the user's task, choose a design direction, work with your existing components, and verify the result in a browser or native runtime.

Use it for a single control, a complete flow, or a redesign. The same workflow applies to web and native products. Component catalogs and design references are optional. Your project and your brief determine the stack, visual direction, and patterns.

**Status:** Early preview. Install from a local checkout or tarball. Public Git and npm installation will be available after publication. The Codex hook is optional.

## Quick start

1. Get a local copy of this repository and have Node.js 22 or later available.
2. Open a terminal at the root of **the project where you want to use UI Craft**.
3. Run the command below. Replace the checkout path and pick a target from the [agent table](#agent-compatibility).

```sh
node "/path/to/ui-craft/bin/install.mjs" install codex
```

For Codex, this creates `.agents/skills/ui-craft/SKILL.md` in your project. Open a fresh agent session there and name the skill in your prompt.

> Use ui-craft to review the booking flow. Keep the current design system. Check what happens when a selected slot becomes unavailable and verify recovery on mobile.

Other tasks you can try:

- **Explore a design.** Use ui-craft to propose two directions for this landing page, based on the product and its audience. Keep this session at the design stage.
- **Build a flow.** Use ui-craft to implement the review queue with our existing components. Verify filtering, keyboard navigation, and the return from record details.
- **Review an interface.** Use ui-craft to audit this screen with dense content and a narrow viewport. Tie each finding to the evidence you have.

## Agent compatibility

The installer copies the entire skill into the chosen directory. Keep one copy per discovery scope to avoid duplicate discovery when your agent reads multiple locations.

| Agent | Installer target | Project directory | Official docs |
| --- | --- | --- | --- |
| Codex | `codex` | `.agents/skills/` | [Codex skills](https://developers.openai.com/codex/skills) |
| Claude Code | `claude` | `.claude/skills/` | [Claude Code skills](https://code.claude.com/docs/en/skills) |
| Gemini CLI | `gemini` | `.gemini/skills/` | [Gemini CLI skills](https://geminicli.com/docs/cli/skills/) |
| Cursor | `cursor` | `.cursor/skills/` | [Cursor skills](https://cursor.com/docs/context/skills) |
| GitHub Copilot in VS Code | `copilot` | `.github/skills/` | [VS Code Agent Skills](https://code.visualstudio.com/docs/copilot/customization/agent-skills) |
| OpenCode | `opencode` | `.opencode/skills/` | [OpenCode skills](https://opencode.ai/docs/skills/) |
| Windsurf / Cascade | `windsurf` | `.windsurf/skills/` | [Cascade skills and supported locations](https://docs.windsurf.com/windsurf/cascade/skills) |
| Kiro | `kiro` | `.kiro/skills/` | [Kiro skills](https://kiro.dev/docs/skills/) |
| Amp | `amp` | `.agents/skills/` | [Amp skills](https://ampcode.com/docs/customize/skills) |
| Zed | `zed` | `.agents/skills/` | [Zed skills](https://zed.dev/docs/ai/skills) |

Use `install shared` to put a single copy in `.agents/skills/` when your clients support that location. Codex, Gemini CLI, Cursor, OpenCode, Cascade, Amp, and Zed document support for the shared project directory. For session-specific behavior or custom agents, check the client's docs.

Automated tests verify the installed files and preservation of existing installs for every installer target. The table describes documented discovery locations. Live activation in each client remains to be checked.

## Other ways to install

### Copy the skill folder

Copy [`skills/ui-craft/`](skills/ui-craft/) into the skills directory documented for your agent. The resulting layout should be `<skills-directory>/ui-craft/SKILL.md`, alongside its bundled references and scripts. Use this method for agents that support the Agent Skills format and for personal installs in a client-specific directory. Manual copy requires neither Node.js nor an npm account.

### Install from an npm tarball

Run `npm pack` in the UI Craft checkout. Then run this from the target project, substituting the absolute path to the tarball and the desired installer target.

```sh
npm exec --package="/absolute/path/ui-craft-skill-0.1.0.tgz" -- ui-craft-skill install copilot
```

## Troubleshooting

- **Skill missing:** Check for `ui-craft/SKILL.md` under the target directory in the [agent table](#agent-compatibility). Open a fresh session at the project root and ask the agent to use `ui-craft`.
- **Install reports an existing folder:** The installer preserves that folder. To update, back it up outside the client's skill directories, then rerun the installer. To uninstall, remove the installed `ui-craft` folder. If you enabled the Codex hook, remove its Stop entry as well.

## Optional Codex verification hook

1. Install UI Craft for Codex at the project root.
2. Copy [the example](examples/codex-hooks.json) to `.codex/hooks.json` or merge its Stop entry into your existing file.
3. Review and trust the hook before use. [Codex Hooks](https://developers.openai.com/codex/hooks)

The example works when Codex starts at the project root. If you start it in a subdirectory, use the absolute script path in the hook entry:

```json
"command": "node \"/absolute/path/to/project/.agents/skills/ui-craft/scripts/codex-stop.mjs\""
```

When the assistant ends its handoff with a plain-text `UI verification: pending — …` line, the hook requests one continuation so it can try the outstanding check. Verification is performed by the agent using the project's tools. The hook is optional and specific to Codex.

## How the skill works

1. Identify the user task, current interface, and the outcome the user needs.
2. Choose a design direction based on the brief, actual content, and project conventions.
3. Implement the flow and its relevant loading, error, empty, and recovery states.
4. Inspect the rendered interface, exercise the changed behavior, and report the checks performed.

See the [design rules and sources](skills/ui-craft/references/design-rules.md), [component references](skills/ui-craft/references/component-selection.md), [desktop UX guide](skills/ui-craft/references/desktop-workflows.md), and [evaluation briefs](skills/ui-craft/references/evaluation.md).

## Development

Run `npm test` to validate installer targets and hooks, and `npm pack` to build the distributable. See the [MIT license](LICENSE).
