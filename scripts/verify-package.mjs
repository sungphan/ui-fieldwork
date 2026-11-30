import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const tarball = resolve(process.argv[2]);
const temp = await mkdtemp(join(tmpdir(), 'ui-fieldwork-package-'));
function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: 'utf8' });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return result.stdout;
}
async function contents(directory, prefix = '') {
  const files = {};
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (name === '.ui-fieldwork-install.json') continue;
    if (entry.isDirectory()) Object.assign(files, await contents(join(directory, entry.name), name + '/'));
    else files[name] = (await readFile(join(directory, entry.name))).toString('base64');
  }
  return files;
}
try {
  const entries = run('tar', ['-tzf', tarball]);
  assert.doesNotMatch(entries, /(?:\.maintenance-local|ROADMAP\.local)/);
  run('tar', ['-xzf', tarball, '-C', temp]);
  const packaged = join(temp, 'package');
  const version = JSON.parse(await readFile(join(packaged, 'package.json'), 'utf8')).version;
  const cli = join(packaged, 'bin/install.mjs');
  assert.equal(run(process.execPath, [cli, '--version']).trim(), version);
  const source = join(packaged, 'skills/ui-fieldwork');
  const expected = await contents(source);
  const project = join(temp, 'project');
  await mkdir(project);
  const installed = join(project, '.agents/skills/ui-fieldwork');
  run('npm', ['exec', '--yes', `--package=${tarball}`, '--', 'ui-fieldwork', 'install', 'codex', '--project'], project);
  assert.deepEqual(await contents(installed), expected);
  assert.match(run(process.execPath, [cli, 'status', 'codex', '--project'], project), /\(managed\)/);
  run(process.execPath, [cli, 'update', 'codex', '--project'], project);
  // A legacy copy with stale contents must really be replaced, not just relabelled.
  const legacy = join(temp, 'legacy');
  const target = join(legacy, '.agents/skills/ui-fieldwork');
  await mkdir(join(legacy, '.agents/skills'), { recursive: true });
  await cp(source, target, { recursive: true });
  await writeFile(join(target, 'SKILL.md'), 'Old skill content');
  await writeFile(join(target, 'obsolete.txt'), 'Old file');
  run(process.execPath, [cli, 'update', 'codex', '--project', '--replace-local'], legacy);
  assert.deepEqual(await contents(target), expected);
  const metadata = JSON.parse(await readFile(join(target, '.ui-fieldwork-install.json'), 'utf8'));
  assert.equal(metadata.version, version);
  console.log(`Verified tarball ${version}: install, status, no-op and actual replacement match packaged files.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}
