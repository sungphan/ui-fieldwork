# Maintenance hook

Use this Codex hook in this source checkout when maintaining the skill. Copy the [hook example](codex-hooks.json) to the checkout's `.codex/hooks.json` or merge its `UserPromptSubmit` entry there. Start Codex at the checkout root or use an absolute script path in the hook command. Review and trust the hook in Codex. [Codex Hooks](https://developers.openai.com/codex/hooks)

The hook provides maintenance guidance at prompt submission and points to `ROADMAP.local.md` when present. It asks the agent to apply the guidance when the task changes the skill or tooling. The hook itself provides context. The agent must assess the change and run the applicable checks.

Keep the roadmap local. It is ignored by Git. The npm package contains the portable skill and its optional user-facing verification hook. The maintenance hook lives in this repository.
