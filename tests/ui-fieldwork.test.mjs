import { spawnSync } from 'node:child_process';
import { access, chmod, copyFile, readFile, mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
import test from 'node:test';

const installer = fileURLToPath(new URL('../bin/install.mjs', import.meta.url));
const hook = fileURLToPath(new URL('../skills/ui-fieldwork/scripts/codex-stop.mjs', import.meta.url));
const maintenanceHook = new URL('../maintenance/codex-roadmap.mjs', import.meta.url);

test('maintenance hook supplies guardrails with or without a private roadmap', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'ui-fieldwork-maintenance-'));
  try {
    const directory = join(cwd, 'maintenance');
    const script = join(directory, 'codex-roadmap.mjs');
    await mkdir(directory);
    await copyFile(maintenanceHook, script);

    const context = () => {
      const result = spawnSync(process.execPath, [script], { cwd: directory, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      const { hookSpecificOutput } = JSON.parse(result.stdout);
      assert.equal(hookSpecificOutput.hookEventName, 'UserPromptSubmit');
      assert.match(hookSpecificOutput.additionalContext, /smallest change/);
      return hookSpecificOutput.additionalContext;
    };

    assert.doesNotMatch(context(), /ROADMAP\.local\.md/);
    await writeFile(join(cwd, 'ROADMAP.local.md'), 'Private planning text');
    assert.match(context(), /ROADMAP\.local\.md/);
    assert.doesNotMatch(context(), /Private planning text/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('installs one complete skill for each client and preserves an existing install', async () => {
  const license = await readFile(new URL('../LICENSE', import.meta.url), 'utf8');
  const cwd = await mkdtemp(join(tmpdir(), 'ui-fieldwork-'));
  try {
    for (const [client, directory] of [
      ['codex', '.agents'],
      ['claude', '.claude'],
      ['gemini', '.gemini'],
      ['cursor', '.cursor'],
      ['copilot', '.github'],
      ['opencode', '.opencode'],
      ['windsurf', '.windsurf'],
      ['kiro', '.kiro'],
      ['amp', '.agents'],
      ['zed', '.agents'],
      ['shared', '.agents'],
    ]) {
      const project = join(cwd, client);
      const args = [installer, 'install', client];
      await mkdir(project);
      const result = spawnSync(process.execPath, args, { cwd: project, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      const skill = join(project, directory, 'skills', 'ui-fieldwork');
      const entry = join(skill, 'SKILL.md');
      const markdown = await readFile(entry, 'utf8');
      assert.match(markdown, /^---\nname: ui-fieldwork\n/);
      assert.equal(await readFile(join(skill, 'LICENSE'), 'utf8'), license);
      for (const [, reference] of markdown.matchAll(/\]\((references\/[^)]+)\)/g)) {
        assert.ok((await readFile(join(skill, reference), 'utf8')).length);
      }
      await writeFile(entry, 'Local edits');
      const repeat = spawnSync(process.execPath, args, { cwd: project, encoding: 'utf8' });
      assert.equal(repeat.status, 1);
      assert.equal(await readFile(entry, 'utf8'), 'Local edits');
    }
    assert.equal(spawnSync(process.execPath, [installer, 'install', 'constructor'], { cwd }).status, 1);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('global installs use the agent user directory instead of the current project', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'ui-fieldwork-global-'));
  try {
    for (const [client, path] of [
      ['codex', '.agents/skills'],
      ['claude', '.claude/skills'],
      ['gemini', '.gemini/skills'],
      ['cursor', '.cursor/skills'],
      ['copilot', '.copilot/skills'],
      ['opencode', 'config/opencode/skills'],
      ['windsurf', '.agents/skills'],
      ['kiro', '.kiro/skills'],
      ['amp', 'config/agents/skills'],
      ['zed', '.agents/skills'],
      ['shared', '.agents/skills'],
    ]) {
      const home = join(cwd, client);
      await mkdir(home);
      const env = { ...process.env, HOME: home, USERPROFILE: home, XDG_CONFIG_HOME: join(home, 'config') };
      const args = [installer, 'install', client, '--global'];
      const result = spawnSync(process.execPath, args, { cwd, env, encoding: 'utf8' });
      assert.equal(result.status, 0, result.stderr);
      const skill = join(home, path, 'ui-fieldwork', 'SKILL.md');
      assert.match(await readFile(skill, 'utf8'), /^---\nname: ui-fieldwork\n/);
      assert.equal(spawnSync(process.execPath, args, { cwd, env }).status, 1);
    }
    await assert.rejects(access(join(cwd, '.agents')), { code: 'ENOENT' });
    assert.equal(spawnSync(process.execPath, [installer, 'install', 'codex', '--unknown'], { cwd }).status, 1);
    assert.equal(spawnSync(process.execPath, [installer], { cwd }).status, 1);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('installs when the skills directory is writable and its parent is read-only', {
  skip: process.platform === 'win32' || process.getuid?.() === 0,
}, async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'ui-fieldwork-permissions-'));
  const parent = join(cwd, '.agents');
  try {
    const skills = join(parent, 'skills');
    await mkdir(skills, { recursive: true });
    await chmod(parent, 0o555);
    const result = spawnSync(process.execPath, [installer, 'install', 'codex'], {
      cwd,
      encoding: 'utf8',
    });
    assert.equal(result.status, 0, result.stderr);
    await access(join(skills, 'ui-fieldwork', 'SKILL.md'));
  } finally {
    await chmod(parent, 0o755);
    await rm(cwd, { recursive: true, force: true });
  }
});

test('an interrupted copy leaves the install path free for a retry', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'ui-fieldwork-interrupt-'));
  try {
    const preload = join(cwd, 'interrupt.mjs');
    await writeFile(preload, `
      import fs from 'node:fs';
      import { syncBuiltinESMExports } from 'node:module';
      import { join } from 'node:path';
      fs.promises.cp = async (_source, destination) => {
        await fs.promises.writeFile(join(destination, 'partial'), '');
        process.exit(130);
      };
      syncBuiltinESMExports();
    `);
    const args = [installer, 'install', 'codex'];
    const interrupted = spawnSync(process.execPath, ['--import', preload, ...args], { cwd });
    assert.equal(interrupted.status, 130);
    const skill = join(cwd, '.agents', 'skills', 'ui-fieldwork');
    await assert.rejects(access(skill), { code: 'ENOENT' });

    const retry = spawnSync(process.execPath, args, { cwd, encoding: 'utf8' });
    assert.equal(retry.status, 0, retry.stderr);
    await access(join(skill, 'SKILL.md'));
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('Codex Stop resumes only for explicit pending evidence on the first stop', () => {
  const pending = {
    hook_event_name: 'Stop',
    stop_hook_active: false,
    last_assistant_message: 'Updated navigation.\nUI verification: pending — test mobile menu',
  };
  const run = input => {
    const result = spawnSync(process.execPath, [hook], { input, encoding: 'utf8' });
    assert.equal(result.status, 0, result.stderr);
    return result.stdout;
  };

  assert.equal(JSON.parse(run(JSON.stringify(pending))).decision, 'block');
  assert.equal(JSON.parse(run(JSON.stringify({
    ...pending,
    last_assistant_message: pending.last_assistant_message + '\r\n\r\n',
  }))).decision, 'block');
  for (const event of [
    { ...pending, stop_hook_active: true },
    { ...pending, hook_event_name: 'PostToolUse' },
    { ...pending, last_assistant_message: 'Backend tests passed' },
    { ...pending, last_assistant_message: 'Example:\n```text\nUI verification: pending — test mobile menu\n```' },
    { ...pending, last_assistant_message: pending.last_assistant_message + '\nUI verification: checked — mobile menu' },
    { ...pending, last_assistant_message: 'UI verification: checked — mobile menu' },
    { ...pending, last_assistant_message: 'UI verification: unavailable — no browser' },
    { ...pending, last_assistant_message: null },
  ]) {
    assert.equal(run(JSON.stringify(event)), '');
  }
  assert.equal(run('invalid input'), '');
});
