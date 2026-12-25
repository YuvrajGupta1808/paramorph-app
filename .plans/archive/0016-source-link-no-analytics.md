# Source link and no analytics

- Issue: #16
- Status: Done
- Started: 2026-12-25

## Goal

The app sends no usage data to Chili3D's authors, and its GitHub links open the exact source each build was made from, as AGPL-3.0 section 13 requires.

## Out of scope

- Renaming or rebranding the app, including its name, icon and page metadata.
- The community videos on the home page, whose thumbnails load from Bilibili.
- Chili3D's copyright and license notices, which stay as they are.
- The remaining links to Chili3D in the README and the manual.

## Approach

- Delete the Microsoft Clarity script from `public/index.html`, and correct the README and manual pages that describe it.
- `scripts/sourceCommit.ts` finds the published commit at build time. `rspack.config.ts` passes it to the app as `__SOURCE_COMMIT__`, the way it already passes `__APP_VERSION__`.
- `packages/ui/src/sourceCodeUrl.ts` turns the commit into a link. The home page and the ribbon both use it.
- The Docker build takes the commit as a build argument, because its image has no git.

## Steps

- [x] Remove Clarity and correct the documents that mention it
- [x] Find the commit at build time
- [x] Point both links to that commit
- [x] Test the commit lookup, the link and the page

## Done when

- `npm test` and `npm run build` pass on Node 24.
- In a browser, the built app sends no request to Clarity, and both links open `paramorph-app` at the commit that was built.

## Decisions

- A build with uncommitted changes, or from a commit no remote branch contains, links to the repository page and prints a warning. An exact link would show different source or a missing page.
- `PARAMORPH_SOURCE_COMMIT` overrides git, for builds made without a repository. A malformed value stops the build, because a wrong source link is worse than a failed build.
- The removal of Clarity and the source link ship in one pull request, as the owner asked.
- The variable is optional, so existing builds keep working without an edit.
