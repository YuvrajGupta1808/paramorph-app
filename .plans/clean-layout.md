# Clean up the layout, the unused code and the guides

- Issue: none
- Status: Active
- Started: 2027-01-01

## Goal

A person or an agent who opens this repo finds the right folder from its name or from one short guide, and meets no instruction that is wrong and far less code that is dead. Every feature works as before.

## Out of scope

- Removing or changing a feature. Three bugs found while testing stay for their own fixes:
  - Typing one size for a box, with the mouse still on the first corner or straight below it, stops the command with `Cannot read properties of undefined (reading 'multiply')`.
  - A fillet radius that is too large shows `RuntimeError: Aborted(undefined)` instead of a readable message. The part is not harmed.
  - The first run of `npm run test:scenarios` after a fresh start of the app can hang.
- Plugins, extra languages and Chili3D's extras: issue #25 and its branches.
- `docs/manual`, `screenshots/` and the pictures in `README.md`: issue #28.
- The app's name, icon and colors.
- License files, file headers, and the author's name.
- Generated files: the WebAssembly builds in `packages/wasm/lib` and `packages/parametric/lib`, and `public/iconfont.js`.
- Interface texts that nothing uses. They sit in four language files, and issue #25 deletes three of those.
- Everything in `core` and `element` that a plugin or a saved macro can call. The app puts both packages on the page as `Chili3dCore` and `Chili3dElement`, so a deleted or renamed export can break code outside this repo. Issue #25 removes that access. Until then the misspelled names among them stay, as [Layout and names](clean-layout/layout.md) lists, and so do the unused exports of `core` that exist at run time.

## Approach

Each area has its own file:

1. [Unused code](clean-layout/unused-code.md)
2. [Layout and names](clean-layout/layout.md), in two pull requests: packages, then names
3. [Guides and comments](clean-layout/guides.md)

We still take fixes from Chili3D, so each move was first tried on older Chili3D versions, and the later Chili3D work was merged on top. `layout.md` has the results. A move with many conflicts and little gain is left out.

## Steps

- [x] Remove unused code: `refactor/remove-unused-code`
- [x] Join the three start-up packages and add the guide to the packages: `refactor/join-startup-packages`
- [ ] Correct misspelled names: `refactor/fix-misspelled-names`
- [ ] Correct the other guides and the comments, and move this plan to the archive: `docs/clear-guides`

## Done when

Each pull request, on its final commit:

- `npx tsc --noEmit`, `npm test` and `npm run build` pass on Node 24. Only tests of deleted code are gone, and the pull request names them.
- `npm run test:scenarios` passes against a running `npm run dev`. The second run counts, because the hang named above also happens on `develop` without these changes.
- `npx biome check .` reports no more errors and warnings than `develop`.
- In the running app, these work: draw a box and a cylinder, cut, fillet, undo and redo, save and reopen, open a file saved before the change, export and import a STEP file, and open the assistant without a key. The volume after the cut matches a calculation by hand. The volume after the fillet is the same after reopening and after the STEP file.
- A trial merge with Chili3D's `main` and `dev` has no conflict that `develop` does not have, except those named in this plan. The type check passes on the merge with `main`.

## Decisions

- 2027-01-01: No issue, because this plan holds the whole description.
- 2027-01-01: Four small pull requests instead of one, so each can be reviewed and undone alone.
- 2027-01-01: Packages keep Chili3D's names. The guide explains each one in plain words, which helps as much as a rename and costs nothing.
- 2027-01-01: This work does not wait for issue #25, because its pull request has open findings and no date. It leaves out most of what would clash with that work. [Layout and names](clean-layout/layout.md) lists the conflicts that remain. Whoever merges second solves them.
