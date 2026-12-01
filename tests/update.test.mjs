import test from 'node:test';
import assert from 'node:assert/strict';
import { cp, mkdir, mkdtemp, readFile, realpath, rm, symlink, writeFile, lstat, access } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = new URL('../', import.meta.url);
async function fixture(run) {
  const temp = await mkdtemp(join(tmpdir(), 'fieldwork-update-'));
  try {
    const older = join(temp, 'older'), newer = join(temp, 'newer'), project = join(temp, 'project');
    for (const [directory, version] of [[older, '0.1.2'], [newer, '0.1.4']]) {
      await mkdir(directory);
      for (const path of ['bin', 'skills']) await cp(new URL(path, root), join(directory, path), { recursive: true });
      await writeFile(join(directory, 'package.json'), JSON.stringify({ type: 'module', version }));
    }
    await writeFile(join(newer, 'skills/ui-fieldwork/new-file.txt'), 'New code');
    await writeFile(join(older, 'skills/ui-fieldwork/obsolete.txt'), 'Old code');
    await mkdir(project);
    const env = { ...process.env, HOME: temp, USERPROFILE: temp, XDG_CONFIG_HOME: join(temp, 'config'), XDG_STATE_HOME: join(temp, 'state') };
    const cli = (directory, ...args) => spawnSync(process.execPath, [join(directory, 'bin/install.mjs'), ...args], { cwd: project, env, encoding: 'utf8' });
    await run({ temp, older, newer, project, cli });
  } finally { await rm(temp, { recursive: true, force: true }); }
}

test('update replaces actual content and records the version for every target in both scopes', async () => fixture(async ({ older, newer, project, cli }) => {
  for (const agent of ['codex', 'claude', 'gemini', 'cursor', 'copilot', 'opencode', 'windsurf', 'kiro', 'amp', 'zed', 'shared']) {
    // Several agents share one path, so use a distinct project/home per target via scope cleanup.
    for (const scope of ['--project', '--global']) {
      const first = cli(older, 'install', agent, scope);
      assert.equal(first.status, 0, first.stderr);
      assert.match(cli(older, 'status', agent, scope).stdout, /Skill: 0.1.2 \(managed\)/);
      const updated = cli(newer, 'update', agent, scope);
      assert.equal(updated.status, 0, updated.stderr);
      assert.match(cli(newer, 'status', agent, scope).stdout, /Skill: 0.1.4 \(managed\)/);
      const path = cli(newer, 'status', agent, scope).stdout.match(/Path: (.+)/)[1];
      assert.equal(await readFile(join(path, 'new-file.txt'), 'utf8'), 'New code');
      await assert.rejects(access(join(path, 'obsolete.txt')), { code: 'ENOENT' });
      assert.equal(await readFile(join(updated.stdout.match(/Previous skill saved at (.+)/)[1], 'SKILL.md'), 'utf8'), await readFile(join(older, 'skills/ui-fieldwork/SKILL.md'), 'utf8'));
      assert.match(cli(newer, 'update', agent, scope).stdout, /Already matches/);
      assert.equal(cli(older, 'update', agent, scope).status, 1);
      await rm(path, { recursive: true });
    }
  }
}));

test('local edits and legacy copies need explicit replacement and retain a backup', async () => fixture(async ({ older, newer, project, cli }) => {
  assert.equal(cli(older, 'install', 'codex').status, 0);
  const target = join(project, '.agents/skills/ui-fieldwork');
  await writeFile(join(target, 'SKILL.md'), 'My changes');
  assert.equal(cli(newer, 'update', 'codex').status, 1);
  assert.equal(await readFile(join(target, 'SKILL.md'), 'utf8'), 'My changes');
  const updated = cli(newer, 'update', 'codex', '--replace-local');
  assert.equal(updated.status, 0, updated.stderr);
  assert.equal(await readFile(join(updated.stdout.match(/Previous skill saved at (.+)/)[1], 'SKILL.md'), 'utf8'), 'My changes');
  await rm(join(target, '.ui-fieldwork-install.json'));
  await writeFile(join(target, 'legacy.txt'), 'Legacy');
  assert.equal(cli(newer, 'update', 'codex').status, 1);
  assert.equal(cli(newer, 'update', 'codex', '--replace-local').status, 0);
}));

test('source and Skills CLI ownership are preserved', async () => fixture(async ({ older, newer, project, cli }) => {
  const parent = join(project, '.agents/skills');
  await mkdir(parent, { recursive: true });
  const target = join(parent, 'ui-fieldwork');
  await symlink(join(older, 'skills/ui-fieldwork'), target, 'dir');
  assert.match(cli(newer, 'status', 'codex').stdout, /linked/);
  assert.equal(cli(newer, 'update', 'codex', '--replace-local').status, 1);
  assert.equal((await lstat(target)).isSymbolicLink(), true);
  const storage = join(project, 'storage/skills');
  await mkdir(storage, { recursive: true });
  const missing = join(await realpath(storage), '..', 'old-checkout');
  await rm(target);
  await rm(parent, { recursive: true });
  await symlink(storage, parent, 'dir');
  await symlink('../old-checkout', target, 'dir');
  await writeFile(join(project, 'skills-lock.json'), '{');
  for (const command of ['status', 'check-update']) {
    const result = cli(newer, command, 'codex');
    assert.equal(result.status, 0, result.stderr);
    assert.ok(result.stdout.includes(`Linked source: ${missing} (missing)`));
  }
  const missingUpdate = cli(newer, 'update', 'codex');
  assert.equal(missingUpdate.status, 1);
  assert.match(missingUpdate.stderr, /restore its missing source/);
  assert.ok(missingUpdate.stderr.includes(missing));
  assert.ok((await lstat(target)).isSymbolicLink());
  await rm(target);
  assert.equal(cli(older, 'install', 'codex').status, 0);
  await writeFile(join(project, 'skills-lock.json'), JSON.stringify({ skills: { 'ui-fieldwork': { source: 'sungphan/ui-fieldwork' } } }));
  const directUpdate = cli(newer, 'update', 'codex');
  assert.equal(directUpdate.status, 0, directUpdate.stderr);
  assert.doesNotMatch(cli(newer, 'status', 'codex').stdout, /Managed by Skills CLI/);
  await rm(join(target, '.ui-fieldwork-install.json'));
  const update = cli(newer, 'update', 'codex');
  assert.equal(update.status, 1);
  assert.match(update.stderr, /npx skills update ui-fieldwork -p/);
  assert.match(cli(newer, 'status', 'codex').stdout, /unknown.*untracked/);
}));

test('failed swap restores the old installation and does not leave a lock', async () => fixture(async ({ temp, older, newer, project, cli }) => {
  assert.equal(cli(older, 'install', 'codex').status, 0);
  const preload = join(temp, 'fail-swap.mjs');
  await writeFile(preload, `import fs from 'node:fs'; import { syncBuiltinESMExports } from 'node:module';
    const { rename, rm } = fs.promises;
    fs.promises.rm = async (path, options) => {
      if (path.includes('.ui-fieldwork-install-')) throw new Error('simulated cleanup failure');
      return rm(path, options);
    };
    fs.promises.rename = async (from, to) => { if (from.includes('.ui-fieldwork-install-')) throw new Error('simulated swap failure'); if (process.env.FIELDWORK_TEST_FAIL_RESTORE && from.includes('.ui-fieldwork-backup-')) throw new Error('simulated restore failure'); return rename(from, to); };
    syncBuiltinESMExports();`);
  const result = spawnSync(process.execPath, ['--import', preload, join(newer, 'bin/install.mjs'), 'update', 'codex'], { cwd: project, encoding: 'utf8' });
  assert.equal(result.status, 1);
  assert.match(result.stderr, /simulated swap failure/);
  assert.match(result.stderr, /simulated cleanup failure/);
  assert.match(cli(older, 'status', 'codex').stdout, /Skill: 0.1.2 \(managed\)/);
  await assert.rejects(access(join(project, '.agents/skills/.ui-fieldwork-update.lock')));
  const failedRestore = spawnSync(process.execPath, ['--import', preload, join(newer, 'bin/install.mjs'), 'update', 'codex'], {
    cwd: project, encoding: 'utf8', env: { ...process.env, FIELDWORK_TEST_FAIL_RESTORE: '1' },
  });
  assert.equal(failedRestore.status, 1);
  assert.match(failedRestore.stderr, /simulated restore failure/);
  const backup = failedRestore.stderr.match(/Original files remain at (.+)\. Restore them/)[1];
  assert.equal(await readFile(join(backup, 'SKILL.md'), 'utf8'), await readFile(join(older, 'skills/ui-fieldwork/SKILL.md'), 'utf8'));
  await access(join(project, '.agents/skills/.ui-fieldwork-update.lock'));
  const install = cli(newer, 'install', 'codex');
  assert.equal(install.status, 1);
  assert.match(install.stderr, /Update lock exists/);
}));

test('registry check reports a newer version and handles network failure without mutations', async () => fixture(async ({ temp, older, newer, project, cli }) => {
  assert.equal(cli(older, 'install', 'codex').status, 0);
  const preload = join(temp, 'registry.mjs');
  await writeFile(preload, `globalThis.fetch = async () => ({ok:true,json:async()=>({version:'0.1.4'})});`);
  const run = () => spawnSync(process.execPath, ['--import', preload, join(newer, 'bin/install.mjs'), 'check-update', 'codex'], { cwd: project, encoding: 'utf8' });
  assert.match(run().stdout, /npm latest: 0.1.4/);
  await writeFile(preload, `globalThis.fetch = async () => {throw new Error('offline')};`);
  assert.equal(run().status, 1);
  assert.match(cli(older, 'status', 'codex').stdout, /Skill: 0.1.2 \(managed\)/);
}));

test('an interrupted swap retains the previous files and blocks an unsafe retry', async () => fixture(async ({ temp, older, newer, project, cli }) => {
  assert.equal(cli(older, 'install', 'codex').status, 0);
  const preload = join(temp, 'interrupt-swap.mjs');
  await writeFile(preload, `import fs from 'node:fs'; import { syncBuiltinESMExports } from 'node:module';
    const rename = fs.promises.rename;
    fs.promises.rename = async (from, to) => { if (from.includes('.ui-fieldwork-install-')) process.exit(130); return rename(from, to); };
    syncBuiltinESMExports();`);
  const result = spawnSync(process.execPath, ['--import', preload, join(newer, 'bin/install.mjs'), 'update', 'codex'], { cwd: project, encoding: 'utf8' });
  assert.equal(result.status, 130);
  const { readdir, rename } = await import('node:fs/promises');
  const parent = join(project, '.agents');
  const backup = (await readdir(parent)).find(name => name.startsWith('.ui-fieldwork-backup-'));
  assert.ok(backup);
  assert.equal(await readFile(join(parent, backup, 'ui-fieldwork/SKILL.md'), 'utf8'), await readFile(join(older, 'skills/ui-fieldwork/SKILL.md'), 'utf8'));
  assert.equal(cli(newer, 'update', 'codex').status, 1);
  const install = cli(newer, 'install', 'codex');
  assert.equal(install.status, 1);
  assert.match(install.stderr, /Update lock exists/);
  // Follow the documented recovery procedure after confirming the old process exited.
  await rename(join(parent, backup, 'ui-fieldwork'), join(parent, 'skills/ui-fieldwork'));
  await rm(join(parent, 'skills/.ui-fieldwork-update.lock'), { recursive: true });
  assert.equal(cli(newer, 'update', 'codex').status, 0);
}));

test('identical legacy content can acquire a version without being treated as modified', async () => fixture(async ({ older, project, cli }) => {
  const target = join(project, '.agents/skills/ui-fieldwork');
  await mkdir(join(project, '.agents/skills'), { recursive: true });
  await cp(join(older, 'skills/ui-fieldwork'), target, { recursive: true });
  assert.match(cli(older, 'status', 'codex').stdout, /unknown \(untracked\)/);
  assert.equal(cli(older, 'update', 'codex').status, 0);
  assert.match(cli(older, 'status', 'codex').stdout, /Skill: 0.1.2 \(managed\)/);
  assert.equal(cli(older, '--version').stdout.trim(), '0.1.2');
}));

test('upgrades a prerelease to stable and rejects the reverse', async () => fixture(async ({ older, newer, cli }) => {
  await writeFile(join(older, 'package.json'), JSON.stringify({ type: 'module', version: '0.1.4-beta.1' }));
  assert.equal(cli(older, 'install', 'codex').status, 0);
  assert.equal(cli(newer, 'update', 'codex').status, 0);
  const downgrade = cli(older, 'update', 'codex');
  assert.equal(downgrade.status, 1);
  assert.match(downgrade.stderr, /older CLI/);
  assert.match(cli(newer, 'status', 'codex').stdout, /Skill: 0.1.4/);
}));

test('a malformed Skills CLI lockfile does not block a fresh install', async () => fixture(async ({ newer, project, cli }) => {
  await writeFile(join(project, 'skills-lock.json'), '{');
  const result = cli(newer, 'install', 'codex');
  assert.equal(result.status, 0, result.stderr);
  await access(join(project, '.agents/skills/ui-fieldwork/SKILL.md'));
  assert.equal(cli(newer, 'update', 'codex').status, 0);
  await rm(join(project, '.agents/skills/ui-fieldwork/.ui-fieldwork-install.json'));
  assert.equal(cli(newer, 'update', 'codex').status, 1);
}));

test('lock cleanup failure preserves successful update and reports backup', async () => fixture(async ({ temp, older, newer, project, cli }) => {
  assert.equal(cli(older, 'install', 'codex').status, 0);
  const preload = join(temp, 'fail-lock-cleanup.mjs');
  await writeFile(preload, `import fs from 'node:fs'; import { syncBuiltinESMExports } from 'node:module';
    const rm = fs.promises.rm;
    fs.promises.rm = async (path, options) => {
      if (path.endsWith('.ui-fieldwork-update.lock')) throw new Error('simulated lock cleanup failure');
      return rm(path, options);
    };
    syncBuiltinESMExports();`);
  const result = spawnSync(process.execPath, ['--import', preload, join(newer, 'bin/install.mjs'), 'update', 'codex'], { cwd: project, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Updated UI Fieldwork 0\.1\.4/);
  const backup = result.stdout.match(/Previous skill saved at (.+)/)[1];
  assert.equal(await readFile(join(backup, 'obsolete.txt'), 'utf8'), 'Old code');
  assert.equal(await readFile(join(project, '.agents/skills/ui-fieldwork/new-file.txt'), 'utf8'), 'New code');
  const lock = join(await realpath(project), '.agents/skills/.ui-fieldwork-update.lock');
  assert.ok(result.stderr.includes(`Could not remove update lock at ${lock}: simulated lock cleanup failure`));
  await access(lock);
}));
