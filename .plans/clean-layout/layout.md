# Layout and names

The app goes from 12 packages to 10, and misspelled names are corrected. The large folders in `parametric` stay as they are.

## What a move costs

A move was applied to an older Chili3D version, then all later Chili3D work up to 2026-12-23 was merged. The numbers are files in conflict.

| Move | Files moved | After 45 days | After 60 days | After 90 days | After 180 days | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| `builder` and `storage` into `web` | 11 | 0 | 0 | 2 | 1 | Do |
| `bodys` to `bodies` | 49 | 0 | 0 | 2 | 8 | Do |
| `three` to `viewer` | 47 | 0 | 0 | 3 | 25 | Leave |
| `wasm` to `geometry` | 45 | 2 | 6 | 7 | 33 | Leave |
| Group `parametric/src/features` into folders | 22 | 6 | 10 | 22 | Not there yet | Leave |
| Group `parametric/src/commands` into folders | 17 | 2 | 15 | 7 | Not there yet | Leave |
| Group the editing files in `parametric/src/sketch` | 9 | 1 | 12 | Not there yet | Not there yet | Leave |

"Files moved" is the number on today's `develop`. An older version had fewer, so older columns count fewer moves. Most conflicts are import lines.

Why the last five stay:

- `parametric` is the package Chili3D changes most. Its three groups would cause most of the conflicts of every update, and 36 of 58 files would still sit flat in `features`.
- A new package name says no more than one line in the guide does.

Two other ideas are left out without a trial:

- Merging `element` into `ui` is not possible. `ai`, `app` and `three` use `element`, and `ui` uses `ai`, so the packages would import each other in a circle, which the build forbids.
- Splitting the largest files, such as `sketch/solver.ts` with 3,604 lines, would put every later Chili3D change to them in conflict.

## Packages: `refactor/join-startup-packages`

`builder` puts the app together, `storage` saves to the browser, and `web` starts the page. Only `web` uses `builder`, and only `builder` uses `storage`.

- `packages/builder/src` becomes `packages/web/src/builder`, and `packages/storage/src` becomes `packages/web/src/storage`. Their tests move the same way.
- `storage` stays loaded on demand, as now.
- Each package that stays lists the workspace packages it imports in its `package.json`, and no others. Some list too few today, and `app` lists `wasm`, which only its tests use.
- The package diagram in `README.md` and `CLAUDE.md` changes in the same pull request.

Issue #25 has unmerged branches. A trial merge with its last one gives one conflict, in `ribbon.test.ts`. Whoever merges second solves it.

## Names: `refactor/fix-misspelled-names`

| Now | Becomes |
| --- | --- |
| `packages/app/src/bodys`, `packages/app/test/bodys` | `bodies` |
| `packages/ui/src/property/colorPorperty.module.css` | `colorProperty.module.css` |
| `extenstions` | `extensions` |
| `getComandData` | `getCommandData` |
| `handleApplicaionBuilt` | `handleApplicationBuilt` |
| `readInputedFiles` | `readSelectedFiles` |
| `registed`, `stoped` in log texts | `registered`, `stopped` |
| `totleLength` | `totalLength` |
| `transformdFirstShape` | `transformedFirstShape` |

`snaped` stays. It is in 190 places, and correcting it gave 7 conflicts after 90 days. `cpp/src/helps.cpp` stays, because renaming it would need a new WebAssembly build to prove it.

None of these names is stored in a saved file. The pull request proves it by opening a document saved before the change.
