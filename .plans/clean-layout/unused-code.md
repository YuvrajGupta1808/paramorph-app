# Unused code

Nothing in the app, the plugins, the scripts or the build uses what this part deletes.

## What goes

| What | Where | Why it is unused |
| --- | --- | --- |
| Fuse shape and its tests | `packages/app/src/bodys/fuse.ts`, `packages/app/test/bodys/fuse.test.ts` | The Join command uses `boolean.ts` |
| Old outline drawing | `packages/three/src/outlinePass.js` | No import |
| Empty button file and its style | `packages/ui/src/ribbon/ribbonToggleButton.ts`, `.module.css` | No import. The real button is in `ribbonButton.ts` |
| Script that adds file headers | `scripts/add_copyright.mjs` | No command or workflow runs it |
| Dependencies `@types/jszip` and `three-mesh-bvh` | `package.json`, `packages/three/package.json`, `package-lock.json` | `jszip` has its own types, and nothing imports the other |
| Exports listed below | `packages/*/src` | A search finds only the definition, or the definition and its own test |
| Unused imports in source files | 13 files in `packages/*/src` | Biome's `noUnusedImports` reports them |

Exports:

- `app`: `CreateNodeCommand`
- `core`, types only: `AnnotationOptions`, `CollectionAction`, `IEditor`, `SurfaceType`, `ViewportsType`, `VisualGroup`
- `parametric`: `cloneSketchData`, `isGarlicInitialized`, `samplePiece`
- `three`: `hilightDashedEdgeMaterial`
- `wasm`: `getActualShape`, `getSurfaceType`, `OccBoundedSurface`, `toAx1`, `toAx2`, `toVec`

A type does not exist at run time, so no built plugin or macro can call one. Three other exports were offered by the index file of their package: `CreateNodeCommand`, `cloneSketchData` and `isGarlicInitialized`. TypeScript code outside this repo that imports one of these three, or one of the six types, has to drop that import before its next build. So this pull request is marked as breaking.

## What stays

- `pointAtLength` in `parametric`, and `forgetOutline` and `MAX_FONT_BYTES` in `core`: tests use them to check code that stays.
- `IComplexCurve` in `core`: a script names it.
- `packages/three/src/texture_points.jpg`, a picture of dots that no file names. The reviewer cannot read a picture, so its deletion waits for the owner.
- Unused imports in tests and plugins. Removing them in tests gave 5 conflicts after 90 days, and issue #25 deletes the plugins. The import of `AnnotationOptions` in `annotation.test.ts` is the exception, because it goes with the type.

## Saved files

A saved document names its classes, and `fuse.ts` registers one. The app opens only documents whose version equals `documentVersion` in `package.json`, now 0.7.1. No command has created a fuse shape since that version began, in this fork or in Chili3D, so no document that opens today can hold one. `git log -S"new FuseNode("` and a search at the commit that set the version show this.

## Cost for updates from Chili3D

- When Chili3D changes a deleted file, git reports one conflict for it, and the answer is to delete it again.
- The imports gave 1 conflict after 60 days, and 2 after 90 and after 180. Chili3D's `dev` branch gives 1 today, in `shapeNode.ts`.
- The deleted types give 1 more with `dev`, in `packages/core/src/visual/index.ts`, where both sides change neighbouring lines.
