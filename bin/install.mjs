#!/usr/bin/env node
import { lstatSync } from 'node:fs';
import { cp, mkdir, mkdtemp, rename, rm } from 'node:fs/promises';
import { resolve, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const paths = {
  codex: '.agents/skills',
  claude: '.claude/skills',
  gemini: '.gemini/skills',
  cursor: '.cursor/skills',
  copilot: '.github/skills',
  opencode: '.opencode/skills',
  windsurf: '.windsurf/skills',
  kiro: '.kiro/skills',
  amp: '.agents/skills',
  zed: '.agents/skills',
  shared: '.agents/skills',
};

const [command, client, ...rest] = process.argv.slice(2);
const usage = `Usage: ui-craft-skill install <${Object.keys(paths).join('|')}>`;
if (command === '--help' && client === undefined) {
  console.log(usage);
} else if (command !== 'install' || !Object.hasOwn(paths, client) || rest.length) {
  console.error(usage);
  process.exitCode = 1;
} else {
  const target = resolve(paths[client], 'ui-craft');
  let staging;
  try {
    const skills = dirname(target);
    await mkdir(skills, { recursive: true });
    if (lstatSync(target, { throwIfNoEntry: false })) {
      throw new Error(`Target already exists: ${target}`);
    }
    // shortcut: a forced stop can leave a hidden staging folder, add cleanup if it becomes recurring.
    staging = await mkdtemp(join(skills, '.ui-craft-install-'));
    const source = fileURLToPath(new URL('../skills/ui-craft/', import.meta.url));
    await cp(source, staging, { recursive: true });
    if (lstatSync(target, { throwIfNoEntry: false })) {
      throw new Error(`Target already exists: ${target}`);
    }
    await rename(staging, target);
    staging = undefined;
    console.log(`Installed UI Craft in ${target}`);
  } catch (error) {
    console.error(`UI Craft installation failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    if (staging) await rm(staging, { recursive: true, force: true });
  }
}
