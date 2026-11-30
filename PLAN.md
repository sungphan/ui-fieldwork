# UI Fieldwork v1

1. Author one standalone Agent Skill for design, implementation, and audit. Extract principles from the reviewed sources and define where they apply.
2. Add a project-local npm installer for the shared skill directory. Defer plugin and extension distribution.
3. Provide an opt-in Codex Stop hook. Continue once when the skill explicitly reports a pending browser check. Keep it local and avoid prompting on unrelated turns.
4. Check skill structure, install from a packed tarball, and test the hook contract. Use a dashboard and a portfolio as evaluation briefs for agent trials.

Publication follows Git review, a package-name availability check, and live trials in the target clients. The repository is the source of truth for the skill and adapters.

For changes to the skill or its tooling, see the [repository maintenance hook](maintenance/README.md).

After publication, document the real Git source for `npx skills add OWNER/REPO --skill ui-fieldwork` and the final npm package name for `npx ui-fieldwork install <target>`.
