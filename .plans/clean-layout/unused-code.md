# Unused code

Nothing in the app, the plugins, the scripts or the build uses what this part deletes.

## What goes

| What | Where | Why it is unused |
| --- | --- | --- |
| Fuse shape and its tests | `packages/app/src/bodys/fuse.ts`, `packages/app/test/bodys/fuse.test.ts` | The Join command uses `boolean.ts` |
| Old outline drawing | `packages/three/src/outlinePass.js` | No import |
| Empty button file and its style | `packages/ui/src/ribbon/ribbonToggleButton.ts`, `.module.css` | No import |
| Script that adds file headers | `scripts/add_copyright.mjs` | No command or workflow runs it |
| Packages `@types/jszip` and `three-mesh-bvh` | `package.json`, `packages/three/package.json` | `jszip` has its own types, and nothing imports the other |
| Exports that no source file uses, listed below | `packages/*/src` | A search finds only the definition, or the definition and its own test |
| Unused imports | The files where Biome's `noUnusedImports` reports one | Reported by Biome |

Exports:

- `app`: `CreateNodeCommand`
- `core`: `AnnotationOptions`, `CollectionAction`, `FaceMeshDataBuilder`, `forgetOutline`, `hideCommandProperty`, `IEditor`, `isVisualGeometry`, `layoutTextTriangles`, `Lazy`, `LinkedList`, `MAX_FONT_BYTES`, `readBinaryFileAsync`, `ResultEqualityComparer`, `ViewportsType`, `VisualGroup`
- `parametric`: `cloneSketchData`, `isGarlicInitialized`, `pointAtLength`, `samplePiece`
- `three`: `hilightDashedEdgeMaterial`
- `wasm`: `getActualShape`, `getSurfaceType`, `OccBoundedSurface`, `toAx1`, `toAx2`, `toVec`

Before an export goes, its definition is read. It stays when it is used inside its own file, when its class is registered by a decorator under a name that a saved file can hold, or when a test needs it to check code that stays. The pull request lists what stayed and why.

## Saved files

A saved document names its classes, and `fuse.ts` registers one. The app opens only documents whose version equals `documentVersion` in `package.json`, now 0.7.1. No command has created a fuse shape since that version began, in this fork or in Chili3D, so no document that opens today can hold one. `git log -S"new FuseNode("` and a search at the commit that set the version show this.

## Cost for updates from Chili3D

When Chili3D changes a deleted file, git reports one conflict for it, and the answer is to delete it again.
