import { compareVersions, validVersion } from './version.mjs';
import { createHash } from 'node:crypto';
import { lstat, readdir, readFile, readlink, realpath, mkdir, mkdtemp, cp, rename, rm, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const metadataName = '.ui-fieldwork-install.json';
export const source = fileURLToPath(new URL('../skills/ui-fieldwork/', import.meta.url));
export const version = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8')).version;

async function fingerprint(path) {
  const hash = createHash('sha256');
  async function visit(directory, prefix = '') {
    for (const entry of (await readdir(directory, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name, 'en'))) {
      const name = prefix + entry.name;
      if (name === metadataName) continue;
      if (entry.isSymbolicLink()) throw new Error(`Symlink inside skill: ${name}`);
      if (entry.isDirectory()) await visit(join(directory, entry.name), name + '/');
      else if (entry.isFile()) {
        hash.update(JSON.stringify(name));
        const data = await readFile(join(directory, entry.name));
        hash.update(String(data.length) + ':');
        hash.update(data);
      } else throw new Error(`Unsupported file: ${name}`);
    }
  }
  await visit(path);
  return hash.digest('hex');
}

export async function inspect(target) {
  let info;
  try { info = await lstat(target); } catch (error) {
    if (error.code === 'ENOENT') return { state: 'missing' };
    throw error;
  }
  if (info.isSymbolicLink()) {
    try {
      return { state: 'linked', source: await realpath(target) };
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
      return { state: 'linked', source: resolve(await realpath(dirname(target)), await readlink(target)), sourceMissing: true };
    }
  }
  let metadata;
  try { metadata = JSON.parse(await readFile(join(target, metadataName), 'utf8')); } catch (error) {
    if (error.code !== 'ENOENT') throw new Error(`Invalid install metadata: ${error.message}`);
  }
  if (metadata && (typeof metadata.version !== 'string' || !validVersion.test(metadata.version) || !/^[a-f0-9]{64}$/.test(metadata.hash))) throw new Error('Invalid install metadata. Review the installation before replacing it.');
  const hash = await fingerprint(target);
  return { state: metadata ? (metadata.hash === hash ? 'managed' : 'modified') : 'untracked', version: metadata?.version, hash };
}

export async function install(target, { update = false, replaceLocal = false } = {}) {
  const before = await inspect(target);
  if (!update && before.state !== 'missing') throw new Error(`Target already exists: ${target}`);
  if (update && before.state === 'missing') throw new Error(`No installed skill at ${target}. Use install first.`);
  if (before.state === 'linked') throw new Error(`Linked skill: ${before.sourceMissing ? 'restore its missing source at' : 'update its source at'} ${before.source}; the link was preserved.`);
  if (update && before.version && compareVersions(version, before.version) < 0) {
    throw new Error(`Refusing to replace ${before.version} with older CLI ${version}. Run npx ui-fieldwork@latest instead.`);
  }
  const expected = await fingerprint(source);
  if (update && before.state === 'managed' && before.hash === expected && before.version === version) return { unchanged: true };
  if (update && before.state !== 'managed' && before.hash !== expected && !replaceLocal) {
    throw new Error(`Skill is ${before.state}. Review local files, then use --replace-local to update with a backup.`);
  }
  const parent = dirname(target);
  await mkdir(parent, { recursive: true });
  // A shared directory may be used by several agent targets. Serialize writers there.
  const lock = join(parent, '.ui-fieldwork-update.lock');
  let locked = false;
  let recoveryRequired = false;
  let staging;
  let backup;
  try {
    staging = await mkdtemp(join(parent, '.ui-fieldwork-install-'));
    await cp(source, staging, { recursive: true });
    if (await fingerprint(staging) !== expected) throw new Error('Copied content does not match the source.');
    await writeFile(join(staging, metadataName), JSON.stringify({ version, hash: expected }, null, 2) + '\n');
    await mkdir(lock).catch(error => {
      if (error.code === 'EEXIST') throw new Error(`Update lock exists at ${lock}. Check for a running updater or an interrupted update before removing it.`);
      throw error;
    });
    locked = true;
    const current = await inspect(target);
    if (JSON.stringify(current) !== JSON.stringify(before)) throw new Error('Installation changed during the operation; retry.');
    if (update) {
      backup = await mkdtemp(join(dirname(parent), '.ui-fieldwork-backup-'));
      await rename(target, join(backup, 'ui-fieldwork'));
    }
    try { await rename(staging, target); } catch (error) {
      if (backup) {
        const original = join(backup, 'ui-fieldwork');
        try {
          await rename(original, target);
        } catch (restoreError) {
          recoveryRequired = true;
          throw new Error(`Could not replace the skill (${error.message}) or restore it (${restoreError.message}). Original files remain at ${original}. Restore them to ${target} before removing the lock at ${lock}.`);
        }
      }
      throw error;
    }
    staging = undefined;
    return { backup: backup && join(backup, 'ui-fieldwork') };
  } finally {
    if (staging) {
      await rm(staging, { recursive: true, force: true }).catch(error => {
        console.error(`Could not remove temporary folder ${staging}: ${error.message}`);
      });
    }
    if (locked && !recoveryRequired) {
      await rm(lock, { recursive: true, force: true }).catch(error => {
        console.error(`Could not remove update lock at ${lock}: ${error.message}. Check that no updater is running before removing it.`);
      });
    }
  }
}
