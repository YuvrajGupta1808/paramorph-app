# Source link

- Issue: #16
- Status: Done
- Started: 2026-12-25

## Goal

The app's GitHub links open the exact source each build was made from, as AGPL-3.0 section 13 requires.

## Out of scope

- Publishing the app. No workflow in this repository deploys it, and the README says how a published build gets its commit.
- Removing Microsoft Clarity, which issue #20 covers.
- Renaming or rebranding the app, including its name, icon and page metadata.
- Chili3D's copyright and license notices, which stay as they are.
- The remaining links to Chili3D in the README and the manual.

## Approach

- `scripts/sourceCommit.ts` finds the published commit at build time. `rspack.config.ts` passes it to the app as `__SOURCE_COMMIT__`, the way it already passes `__APP_VERSION__`.
- `packages/ui/src/sourceCodeUrl.ts` turns the commit into a link. The home page and the ribbon both use it.
- The Docker build takes the commit as a build argument, because its image has no git.

## Steps

- [x] Find the commit at build time
- [x] Point both links to that commit
- [x] Test the commit lookup and the link

## Done when

- `npm test` and `npm run build` pass on Node 24.
- In a browser, both links open `paramorph-app` at the commit that was built.

## Decisions

- The links keep the name "GitHub" for now. The owner chose this over "Source code".
- A commit on any remote counts as published. Only the `paramorph-app` remote is in use, and checking for it would copy the repository name into a second place.
- A build with uncommitted changes, with files missing from git, or from a commit no remote branch contains, links to the repository page and prints a warning. An exact link would show different source or a missing page.
- `PARAMORPH_SOURCE_COMMIT` overrides git, for builds made without a repository. A malformed value stops the build, because a wrong source link is worse than a failed build.
- The variable is optional, so existing builds keep working without an edit.
