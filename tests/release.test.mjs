import test from 'node:test';
import assert from 'node:assert/strict';
import { releaseChannel } from '../scripts/release-channel.mjs';
const release = { version: '0.1.4', tag: 'v0.1.4', prerelease: false, latest: '0.1.3', mainVersion: '0.1.4' };
test('stable releases advance latest with numerical version ordering', () => {
  assert.equal(releaseChannel(release), 'latest');
  assert.equal(releaseChannel({ ...release, version: '0.1.10', tag: 'v0.1.10', latest: '0.1.9' }), 'latest');
  assert.equal(releaseChannel({ ...release, version: '0.2.0', tag: 'v0.2.0', latest: '0.1.99' }), 'latest');
});
test('mismatched tags and old or duplicate releases cannot replace latest', () => {
  for (const input of [{ tag: 'v0.1.3' }, { latest: '0.1.4' }, { latest: '0.1.5' }, { mainVersion: '0.1.5' }, { latest: 'bad' }]) {
    assert.throws(() => releaseChannel({ ...release, ...input }));
  }
});
test('build metadata on a stable main version still blocks an older release', () => {
  assert.throws(() => releaseChannel({ ...release, mainVersion: '0.1.5+ci.1' }), /newer version/);
});
test('prereleases go only to next and need a prerelease version', () => {
  assert.equal(releaseChannel({ ...release, version: '0.1.5-beta.1', tag: 'v0.1.5-beta.1', prerelease: true }), 'next');
  assert.throws(() => releaseChannel({ ...release, prerelease: true }));
  assert.throws(() => releaseChannel({ ...release, version: '0.1.5-beta.1', tag: 'v0.1.5-beta.1' }));
});

test('a prerelease cannot move next backward or reuse its version', () => {
  const preview = { ...release, version: '0.1.5-beta.2', tag: 'v0.1.5-beta.2', prerelease: true };
  assert.equal(releaseChannel({ ...preview, next: '0.1.5-beta.1' }), 'next');
  for (const next of ['0.1.5-beta.2', '0.1.5-beta.10', 'invalid', null]) {
    assert.throws(() => releaseChannel({ ...preview, next }), /newer than npm next/);
  }
});

test('release guard requires a valid version from main', () => {
  for (const mainVersion of [undefined, '', 'invalid']) {
    assert.throws(() => releaseChannel({ ...release, mainVersion }), /version on main/);
  }
});
