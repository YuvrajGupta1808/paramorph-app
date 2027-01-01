# Clean up the layout, the unused code and the guides

- Issue: none
- Status: Active
- Started: 2027-01-01

## Goal

A person or an agent who opens this repo finds the right folder from its name or from one short guide, and meets no code, text or instruction that is dead or wrong. Every feature works as before.

## Out of scope

- Removing or changing a feature. The bugs found while testing stay for their own fixes.
- Plugins, extra languages and Chili3D's extras: issue #25 and its branches.
- `docs/manual`, `screenshots/` and the pictures in `README.md`: issue #28.
- The app's name, icon and colors.
- License files, file headers, and the author's name.
- Generated files: the WebAssembly builds in `packages/wasm/lib` and `packages/parametric/lib`, and `public/iconfont.js`.
- The 43 interface texts that nothing uses. They sit in four language files, and issue #25 deletes three of those. Removing the texts first would give that work conflicts.

## Approach

Each area has its own file, its own branch and its own pull request into `develop`:

1. [Unused code](unused-code.md)
2. [Layout and names](layout.md), in two pull requests: packages, then names
3. [Guides and comments](guides.md)

We still take fixes from Chili3D, so each move was first tried on older Chili3D versions, and the later Chili3D work was merged on top. `layout.md` has the results. A move with many conflicts and little gain is left out.

## Steps

- [ ] Remove unused code: `refactor/remove-unused-code`
- [ ] Join the three start-up packages: `refactor/join-startup-packages`
- [ ] Correct misspelled names: `refactor/fix-misspelled-names`
- [ ] Correct the guides and comments, and move this plan to the archive: `docs/clear-guides`

## Done when

Each pull request, on its final commit:

- `npx tsc --noEmit`, `npm test` and `npm run build` pass on Node 24. Only tests of deleted code are gone, and the pull request names them.
- `npm run test:scenarios` passes.
- `npx biome check .` reports no more errors and warnings than `develop`.
- In the running app, these work: draw a box and a cylinder, cut, fillet, undo and redo, save and reopen, export and import a STEP file, and open the assistant without a key. The volume after the cut matches a calculation by hand, before and after the STEP file.
- A trial merge with `upstream/main` has no conflict.

## Decisions

- 2027-01-01: No issue, because this plan holds the whole description.
- 2027-01-01: Four small pull requests instead of one, so each can be reviewed and undone alone.
- 2027-01-01: Names of packages stay as Chili3D has them. The guide explains each one in plain words, which helps as much as a rename and costs nothing.
