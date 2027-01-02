# Layout and names

The app goes from 12 packages to 10, and misspelled names are corrected. The large folders in `parametric` stay as they are.

## What a move costs

A move was applied to an older Chili3D version, then all later Chili3D work up to 2026-12-23 was merged. The numbers are files in conflict. Chili3D's `dev` branch holds work it has not released, and that column shows a merge with it today.

| Move | Files moved | After 45 days | After 60 days | After 90 days | After 180 days | `dev` today | Decision |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `builder` and `storage` into `web` | 11 | 0 | 2 | 4 | 3 | 6 | Do |
| `bodys` to `bodies` | 49 | 0 | 0 | 2 | 8 | 0 | Do |
| Names inside one file, and log texts | 0 | Not tried | 0 | 1 | 2 | 1 | Do |
| `three` to `viewer` | 47 | 0 | 0 | 3 | 25 | Not tried | Leave |
| `wasm` to `geometry` | 45 | 2 | 6 | 7 | 33 | Not tried | Leave |
| Group `parametric/src/features` into folders | 22 | 6 | 10 | 22 | Not there yet | Not tried | Leave |
| Group `parametric/src/commands` into folders | 17 | 2 | 15 | 7 | Not there yet | Not tried | Leave |
| Group the editing files in `parametric/src/sketch` | 9 | 1 | 12 | Not there yet | Not there yet | Not tried | Leave |

"Files moved" is the number on today's `develop`. An older version had fewer, so older columns count fewer moves. Most conflicts are import lines.

Joining the packages has a small cost that comes back. Every Chili3D release writes its version into `packages/builder/package.json` and `packages/storage/package.json`, so git asks each time whether those two files stay deleted. On `dev`, the six are `packages/builder/package.json`, `package-lock.json`, `packages/web/src/index.ts` and three new files that git wants placed in the new folder. All are quick to answer, and this is the only move that leaves fewer packages.

Why the last five stay:

- `parametric` is the package Chili3D changes most. Its three groups would cause most of the conflicts of every update, and 36 of 58 files would still sit flat in `features`.
- A new package name says no more than one line in the guide does.

Two other ideas are left out without a trial:

- Merging `element` into `ui` is not possible. `ai` uses `element`, and `ui` uses `ai`, so the two would import each other in a circle, which the build forbids.
- Splitting the largest files, such as `sketch/solver.ts` with 3,604 lines, would put every later Chili3D change to them in conflict.

## Packages: `refactor/join-startup-packages`

`builder` puts the app together, `storage` saves to the browser, and `web` starts the page. Only `web` uses `builder`, and only `builder` uses `storage`.

- `packages/builder/src` becomes `packages/web/src/builder`, and `packages/storage/src` becomes `packages/web/src/storage`. Their tests move the same way.
- `storage` stays loaded on demand, as now.
- Each package that stays lists in its `package.json` the workspace packages that its source or its tests import by name, and no others. Two tests of `wasm` import files of `parametric` by their path, as before, so `wasm` does not list it. `web` takes over what `builder` listed.
- `npm install` writes `package-lock.json` again.
- `npm run build:types` prepares the types of every package for publishing, so a TypeScript project outside this repo can import `@chili3d/builder` or `@chili3d/storage`. It has to drop that import, so this pull request is marked as breaking.
- The new guide, `packages/README.md`, comes with this pull request. `guides.md` describes it.

Issue #25 has unmerged branches. Trial merges give conflicts in `ribbon.test.ts`, and in `README.md` and `CLAUDE.md`, where the package lists become a link to the new guide.

## Names: `refactor/fix-misspelled-names`

| Now | Becomes |
| --- | --- |
| `packages/app/src/bodys`, `packages/app/test/bodys` | `bodies` |
| `packages/ui/src/property/colorPorperty.module.css` | `colorProperty.module.css` |
| `ActivedRibbonTabConverter` | `ActiveRibbonTabConverter` |
| `axies` | `axes` |
| `caclueZoomFactor` | `calculateZoomFactor` |
| `caculePerspectiveCameraMouse` | `calculatePerspectiveCameraMouse` |
| `cancleProp` | `cancelProp` |
| `conioc` | `conic` |
| `defination` | `definition` |
| `extenstions` | `extensions` |
| `filetShape` | `healedShape`, because it is the body after its faces are removed |
| `getAxiesAtPlane` | `getAxesAtPlane` |
| `getDetcedtingIndex` | `getDetectingIndex` |
| `getNearstPointAndDirection` | `getNearestPointAndDirection` |
| `getSubShapeFromInsection` | `getSubShapeFromIntersection` |
| `handleApplicaionBuilt` | `handleApplicationBuilt` |
| `heigth` | `height` |
| `indiceStart`, `indiceEnd` | `indexStart`, `indexEnd` |
| `initCommet` | `initComment` |
| `isDisposabled` | `isDisposed` |
| `isEuqals` | `areEqual` |
| `lineWith` | `lineWidth` |
| `MIN_CARME_TO_TARGET` | `MIN_CAMERA_TO_TARGET` |
| `neareast1`, `neareast2` | `nearestOnThis`, `nearestOnRight` |
| `newMaterisl`, `oldMaterisl`, and `oldMaterial`, which holds the same value | `newMaterialId`, `oldMaterialId` |
| `nodel` | `node` |
| `nodeMatiralMape` | `nodeMaterialMap` where the brush adds a material, `nodeFaceIndexMap` where it removes one |
| `offseted` | `offsetShape` in `packages/wasm/src/shape.ts`, `offsetEdge` in `factory.test.ts` |
| `readInputedFiles` | `readSelectedFiles` |
| `registed`, `stoped` in log texts | `registered`, `stopped` |
| `SnapeInfo` | `SnapInfo` |
| `snapeInvisible` | `snapInvisible` |
| `splitedShape` | `splitShape` |
| `surfaceSnape` | `surfaceSnap` |
| `totleLength` | `totalLength` |
| `totleMatrix` | `totalMatrix` |
| `totleTransform` | `totalTransform` |

Each code name is a local variable, a parameter, a private member, or a constant, function or class that its file does not export, so no plugin or macro depends on it. The one exception is `getAxiesAtPlane`, which three files of `core` share. Plugins cannot reach it either, because `core` does not export its class. The cost table counts only `extensions`, `handleApplicationBuilt`, `height`, `readSelectedFiles`, `totalLength` and the log texts. The pull request gives the cost of all of them. The style file is also named in `colorProperty.test.ts`, which changes with it. None is stored in a saved document. The pull request proves it by opening a document saved before the change.

All other misspellings stay. The main ones, with the reason:

- `getComandData`, which a plugin or macro can call.
- `snaped`, in 190 places. Correcting it gave 7 conflicts after 90 days.
- `canExcute`, `transformdFirstShape` and `transformdShapes`, protected methods in `core` that a plugin's command can use or override.
- `excute`, in the names of undo steps. It stands in 33 places in `app` and `parametric`.
- `hilightEdgeMaterial`. Chili3D's `dev` uses it in a new file, so a new name here would break the build after that update.
- `reserve` of a shape, which means `reverse`: it turns the shape around. Plugins, macros and the AI assistant can call it.
- `ThreeVisulFactory`, which `three` offers to other packages.
- `contenxtPanel`, `deserialValue`, `facePreviewOpion`, `highlighState`, `RefelectData`, `snapeType` (it means `shapeType`) and `updateCameraPosionTarget`, which a plugin can use or override in `core` or `element`.
- `transfrom`, `removeTemperaryMaterial`, and `setEdgesMateiralTemperary`, `setFacesMateiralTemperary` and `setVertexsMateiralTemperary`, which several files share.
- `actived`, `activedTab`, `bubbleSizeSeconday`, `lineDats` and `navigatioMap`, left alone to keep later Chili3D updates easy. The pull request gives the trial merge.
- `body.bolean`, `toast.command.{0}excuting` and `toast.excuting{0}`, keys that `en.ts`, `ru.ts` and `zh-cn.ts` name. `pt-br.ts` takes them over from `en.ts`.
- `Performace` in the title of the speed test's document, because the manual in `docs/manual` quotes that title and is out of scope here.
- Irregular forms such as `datas`, `detecteds`, `matrixs`, `faceIndexs` and `vertexs`. They read as what they mean, and there are too many to change.
- `SweepedNode`, because saved documents hold that class name.
- `cpp/src/helps.cpp`, because renaming it would need a new WebAssembly build to prove it.
