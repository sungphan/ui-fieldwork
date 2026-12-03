# Releasing

## Merge without publishing

Documentation and code changes can reach `main` without an npm release. Push the changes to `develop`, open a pull request targeting `main`, and merge after CI passes. If the branches have diverged through squash merges, use a branch based on `main` and cherry-pick only the intended commits, then open the pull request. No version bump or release branch is required for documentation-only changes.

Pushes and merges to `main` run CI; they do not publish npm. Publishing requires the separate GitHub Release action described below.

## Publish to npm

CI runs tests and verifies installation and actual replacement from the packed tarball on pull requests and pushes to `develop` or `main`. The npm workflow runs the same checks, then publishes that exact tarball when a GitHub Release is published. Its tag must match `package.json`, and its commit must be in `main` history.

Stable releases publish with the `latest` npm tag; prereleases use `next` and need a version such as `0.1.6-beta.1`. Publishing is serialized without canceling an active publish. A stable release must be newer than npm `latest` and cannot be older than the stable version on `main`, so an old queued release cannot move `latest` backward. A prerelease must be newer than npm `next` when that tag exists. Failed reads of the registry or the package version on `main` stop publication. GitHub may replace an older pending run when another queues; canceled runs need review and a manual rerun when appropriate.

Passing ordinary CI does not publish a package. Publish the GitHub Release after merging the version bump and feature into `main`. Consumers then run `npx ui-fieldwork@latest update <target>` to apply the published code to their installed copy.

Before publishing the first release through Actions, configure
[npm Trusted Publishing](https://docs.npmjs.com/trusted-publishers/) for
owner `sungphan`, repository `ui-fieldwork`, and workflow filename
`publish.yml`. Allow the direct `npm publish` action. Publish the GitHub Release
after the workflow is on `main` and the trusted publisher is configured.
