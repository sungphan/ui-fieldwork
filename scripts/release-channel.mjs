import { compareVersions, validVersion } from '../bin/version.mjs';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/;
export function releaseChannel({ version, tag, prerelease, latest, next, mainVersion }) {
  if (tag !== `v${version}`) throw new Error(`Release tag ${tag} does not match package version ${version}.`);
  if (typeof mainVersion !== 'string' || !validVersion.test(mainVersion)) throw new Error('Cannot verify the package version on main.');
  if (prerelease) {
    if (!validVersion.test(version) || !version.split('+')[0].includes('-')) {
      throw new Error('A prerelease needs a version such as 0.1.5-beta.1.');
    }
    if (next !== undefined && (typeof next !== 'string' || !validVersion.test(next) || compareVersions(version, next) <= 0)) {
      throw new Error(`Release ${version} must be newer than npm next ${next}.`);
    }
    return 'next';
  }
  if (!stable.test(version) || !stable.test(latest)) throw new Error('Stable release and npm latest must have stable versions.');
  if (compareVersions(version, latest) <= 0) throw new Error(`Release ${version} must be newer than npm latest ${latest}.`);
  // Registry publication can be delayed; main also prevents an old queued release winning that race.
  if (!mainVersion.split('+')[0].includes('-') && compareVersions(version, mainVersion) < 0) throw new Error(`Main already contains newer version ${mainVersion}.`);
  return 'latest';
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const tags = JSON.parse(process.env.NPM_TAGS);
  if (!tags || typeof tags !== 'object' || Array.isArray(tags)) throw new Error('Cannot read npm release tags.');
  console.log(releaseChannel({ version, tag: process.env.RELEASE_TAG, prerelease: process.env.PRERELEASE === 'true', latest: tags.latest, next: tags.next, mainVersion: process.env.MAIN_VERSION }));
}
