#!/usr/bin/env node
import { readFile } from 'node:fs/promises';
import { install, inspect, version } from './installation.mjs';
import { homedir } from 'node:os';
import { isAbsolute, join, resolve } from 'node:path';
import { select, tone } from './menu.mjs';

const agents = {
  codex: ['Codex', '.agents/skills', '.agents/skills'],
  claude: ['Claude Code', '.claude/skills', '.claude/skills'],
  gemini: ['Gemini CLI', '.gemini/skills', '.gemini/skills'],
  cursor: ['Cursor', '.cursor/skills', '.cursor/skills'],
  copilot: ['GitHub Copilot', '.github/skills', '.copilot/skills'],
  opencode: ['OpenCode', '.opencode/skills', 'opencode/skills', 'config'],
  windsurf: ['Windsurf / Cascade', '.windsurf/skills', '.agents/skills'],
  kiro: ['Kiro', '.kiro/skills', '.kiro/skills'],
  amp: ['Amp', '.agents/skills', 'agents/skills', 'config'],
  zed: ['Zed', '.agents/skills', '.agents/skills'],
  shared: ['Shared Agent Skills', '.agents/skills', '.agents/skills'],
};

const usage = [
  'Usage: ui-fieldwork',
  `       ui-fieldwork <install|status|check-update|update> <${Object.keys(agents).join('|')}> [--project|--global]`,
  '       ui-fieldwork update <target> [--project|--global] [--replace-local]',
  '       ui-fieldwork --version',
].join('\n');

async function main(args) {
  let client;
  let command = 'install';
  const replaceLocal = args.includes('--replace-local');
  args = args.filter(arg => arg !== '--replace-local');
  if (args.length === 1 && args[0] === '--version') { console.log(version); return; }
  let global = false;
  const interactive = args.length === 0 && process.stdin.isTTY && process.stdout.isTTY;
  if (interactive) {
    client = await select('Choose an agent', Object.entries(agents).map(([id, [label]]) => [id, label]), { hero: true });
    if (!client) return;
    const scope = await select('Choose where to install', [
      ['project', 'Project — current directory'],
      ['global', 'Global — your user account'],
    ]);
    if (!scope) return;
    global = scope === 'global';
  } else if (args.length === 1 && ['--help', '-h'].includes(args[0])) {
    console.log(usage);
    return;
  } else {
    const [action, target, scope] = args;
    command = action;
    if (
      !['install', 'status', 'check-update', 'update'].includes(command) || !Object.hasOwn(agents, target) ||
      (replaceLocal && command !== 'update') ||
      args.length > 3 || (scope !== undefined && !['--project', '--global'].includes(scope))
    ) {
      console.error(usage);
      process.exitCode = 1;
      return;
    }
    client = target;
    global = scope === '--global';
  }

  const [label, projectPath, globalPath, base] = agents[client];
  const xdg = process.env.XDG_CONFIG_HOME;
  const config = xdg && isAbsolute(xdg) ? xdg : join(homedir(), '.config');
  const root = global ? (base === 'config' ? config : homedir()) : process.cwd();
  const target = resolve(root, global ? globalPath : projectPath, 'ui-fieldwork');

  if (interactive) {
    console.log(`\n${label} · ${global ? 'Global' : 'Project'}\n${target}\n`);
    if (await select('Confirm installation', [['install', 'Install skill'], ['cancel', 'Cancel']]) !== 'install') return;
  }

  try {
    const installed = await inspect(target);
    // A broken link needs its source restored regardless of ownership.
    const checkOwnership = command !== 'install' && !installed.version && !installed.sourceMissing;
    const locks = global
      ? [join(homedir(), '.agents/.skill-lock.json'), ...(process.env.XDG_STATE_HOME ? [join(process.env.XDG_STATE_HOME, 'skills/.skill-lock.json')] : [])]
      : [resolve('skills-lock.json')];
    let external = false;
    for (const lock of checkOwnership ? locks : []) {
      try {
        const data = JSON.parse(await readFile(lock, 'utf8'));
        external ||= Object.hasOwn(data.skills ?? {}, 'ui-fieldwork');
      } catch (error) { if (error.code !== 'ENOENT') throw error; }
    }
    if (command === 'status' || command === 'check-update') {
      console.log(`CLI: ${version}\nPath: ${target}\nSkill: ${installed.version ?? 'unknown'} (${installed.state})`);
      if (installed.source) console.log(`Linked source: ${installed.source}${installed.sourceMissing ? ' (missing)' : ''}`);
      if (external) console.log(`Managed by Skills CLI. Use npx skills check or npx skills update ui-fieldwork ${global ? '-g' : '-p'}.`);
      if (command === 'check-update' && !external && installed.state !== 'linked') {
        const response = await fetch('https://registry.npmjs.org/ui-fieldwork/latest', { signal: AbortSignal.timeout(10000) });
        if (!response.ok) throw new Error(`npm registry returned ${response.status}`);
        const latest = await response.json();
        if (typeof latest.version !== 'string') throw new Error('npm registry returned no version.');
        console.log(`npm latest: ${latest.version}`);
        console.log(installed.version === latest.version ? 'Installed version matches npm latest.' : 'Versions differ or the installed version is unknown. Review before updating.');
      }
      return;
    }
    if (external && command === 'update') throw new Error(`Managed by Skills CLI. Run npx skills update ui-fieldwork ${global ? '-g' : '-p'} to preserve its lockfile.`);
    const result = await install(target, { update: command === 'update', replaceLocal });
    console.log(`${tone('32', result.unchanged ? 'Already matches this CLI' : command === 'update' ? 'Updated UI Fieldwork' : 'Installed UI Fieldwork')} ${version} in ${target}`);
    if (result.backup) console.log(`Previous skill saved at ${result.backup}`);
    console.log('Open a fresh agent session to load the installed skill.');
  } catch (error) {
    console.error(`UI Fieldwork ${command} failed: ${error.message}`);
    process.exitCode = 1;
  }
}

await main(process.argv.slice(2));
