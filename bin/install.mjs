#!/usr/bin/env node
import { lstatSync } from 'node:fs';
import { cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { homedir } from 'node:os';
import { dirname, isAbsolute, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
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
  `       ui-fieldwork install <${Object.keys(agents).join('|')}> [--project|--global]`,
].join('\n');

async function main(args) {
  let client;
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
    const [command, target, scope] = args;
    if (
      command !== 'install' || !Object.hasOwn(agents, target) ||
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

  let staging;
  try {
    const skills = dirname(target);
    await mkdir(skills, { recursive: true });
    if (lstatSync(target, { throwIfNoEntry: false })) {
      throw new Error(`Target already exists: ${target}`);
    }
    // shortcut: a forced stop can leave a hidden staging folder, add cleanup if it becomes recurring.
    staging = await mkdtemp(join(skills, '.ui-fieldwork-install-'));
    const source = fileURLToPath(new URL('../skills/ui-fieldwork/', import.meta.url));
    await cp(source, staging, { recursive: true });
    if (lstatSync(target, { throwIfNoEntry: false })) {
      throw new Error(`Target already exists: ${target}`);
    }
    await rename(staging, target);
    staging = undefined;
    console.log(`${tone('32', 'Installed UI Fieldwork')} in ${target}`);
    if (interactive) console.log('Open a fresh agent session and ask it to use ui-fieldwork.');
  } catch (error) {
    console.error(`UI Fieldwork installation failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (staging) await rm(staging, { recursive: true, force: true });
  }
}

await main(process.argv.slice(2));
