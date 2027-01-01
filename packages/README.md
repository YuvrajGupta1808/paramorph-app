# Guide to the packages

The app is built from ten packages. Each one has a single job, its code in `src`, and its tests in `test`.

| Package      | What it does                                                                                        | Open it to change                                | Uses                            |
| ------------ | --------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ------------------------------- |
| `ai`         | The chat assistant that can build and edit parts                                                    | What the assistant knows, or what it can do      | `core`, `element`, `parametric` |
| `app`        | The Basic tools, such as box, cut, fillet and measure. It also opens, saves and closes documents    | A tool in the Basic tab                          | `core`, `element`               |
| `core`       | The shared base: documents, undo, math, commands, snapping, and the description of a shape          | Something that every other package relies on     | Nothing                         |
| `element`    | Small building blocks for the screen, such as lists and radio buttons                               | A building block that several panels use         | `core`                          |
| `i18n`       | Every text on the screen, in each language                                                          | A text                                           | `core`                          |
| `parametric` | The Parametric and Sketch tools, whose steps stay editable                                          | A sketch tool, or a step such as extrude or hole | `core`                          |
| `three`      | The 3D view: camera, colors, highlights                                                             | How a part looks on the screen                   | `core`, `element`               |
| `ui`         | The window around the 3D view: ribbon, panels, dialogs, start page                                  | A panel, a dialog or the ribbon                  | `ai`, `core`, `element`         |
| `wasm`       | The link to OpenCascade, the C++ library that calculates shapes                                     | How a shape is calculated, imported or exported  | `core`                          |
| `web`        | Starts the app: puts all packages together, arranges the ribbon, and saves documents in the browser | The start, the ribbon's layout, or storage       | All others                      |

The tests of `app` and `parametric` also use `wasm`, because they calculate real shapes. Many of them load `wasm/lib/chili-wasm.wasm` by its path. Two tests of `wasm`, `edgeRefRepro` and `parametricBooleanUndo`, load files of `parametric` by their path. Moving one of these files breaks the tests that load it.

Apart from these, a package imports another by its name, for example `import { XYZ } from "@chili3d/core"`, and lists it in its own `package.json`. The code in `src` of two packages never imports each other: the build stops on such a circle. It does not look at tests.

## More about each package

- **`ai`**: the chat panel, the providers (`src/llm`), the tools it acts through (`src/tools`) and the guidance it loads when it needs it (`src/skills`). Its `run_program` tool runs through `src/tools/capabilityEngine.ts`. It loads `parametric` only when it first builds a parametric part. With `?bridge=<port>` in the address, `src/bridge` gives the same tools to a program on the same computer.
- **`app`**: `Application`, the shapes of the Basic tools (`src/bodies`), the commands (`src/commands`), and the services that run commands and react to shortcut keys (`src/services`).
- **`core`**: mostly descriptions that other packages fill in, such as `IShape` and `IShapeFactory`. It also holds the math types, `Observable` data, `Result`, transactions with undo and redo, saving, plugins and the screen's interfaces. The shortcut keys are set in `src/command/shortcutProfiles.ts`, and the mouse buttons that move the view in `src/navigation.ts`. Fakes for tests are in `test-utils`.
- **`element`**: functions that create HTML elements (`src/elements.ts`), lists that follow their data (`src/collection.ts`), radio buttons, foldable sections (`src/expander`), and the converters between a value and the text in a field (`src/converters`).
- **`i18n`**: one file for each language. The keys are in `core/src/i18n/keys.ts`. `en` and `zh-cn` have a text for every key. `pt-br` and `ru` have only some, and the app shows the others in English.
- **`parametric`**: described below.
- **`three`**: the view, the camera, the visible objects, the highlighter, the view gizmo and the mesh export, built on Three.js. Most default colors are set in `core/src/config.ts`.
- **`ui`**: one folder for each part of the window: `home`, `project`, `property`, `ribbon`, `statusbar`, `toast`, `viewport`. The mouse pointers are in `cursor`.
- **`wasm`**: `ShapeFactory` and the shape classes call the C++ code, and `initWasm()` loads it. The built C++ module is in `lib`, and its source is in `cpp/` at the root of the repo.
- **`web`**: `src/index.ts` is where the app starts. `src/builder` puts it together step by step: `.useIndexedDB().useWasmOcc().useParametric().useThree().useUI().build()`. It also holds the ribbon layout, where `mergeRibbonProfiles` adds the Parametric and Sketch tabs, and `defaultDataExchange.ts`, which sets the file types for import and export. `src/errorCapture.ts` catches errors that nothing else handles. `src/storage` saves documents in the browser's IndexedDB and loads on demand. The rest is the loading screen, updates, and the address options `?plugin=`, `?url=` and `?model=`.

## Inside `parametric`

A parametric part saves no finished shape. It saves an ordered list of steps, called features, and replays them from top to bottom after each change. An edit to an early step therefore rebuilds everything after it. A part outside the object tree, such as a deleted one, is not rebuilt unless an instance of it is still in the tree. It catches up when it comes back, for example through undo.

Most of the package answers one question: after a rebuild, which face or edge is the one the user picked before? The kernel's history gives a face or an edge a stable ID where it can. An `EdgeRef` or a `ProfileRef` stores its geometry, and the ID when there is one. Without an ID, the later step finds the face or edge by its geometry. The timeline decides which version of a shape such a reference means.

`src/parametricBodyNode.ts` is the part itself: it holds the steps and replays them. Next to it, `src/plane` holds the planes that a user adds, and `src/program` builds sketches and steps from a list in JSON, which is how the assistant makes a parametric part. `src/variableSync.ts` and `src/nodeWatch.ts` notice when a variable or another object changes that a part depends on.

Three folders are large. Their files belong together like this:

### `src/features`: the steps

| Group                                   | Files                                                                                                                                                                                 |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The base of every step                  | `bodyTimeline`, `feature`, `featureDependencies`                                                                                                                                      |
| Used by several steps                   | `hostSpace`, `neutralPlane`, `operation`, `sweepGeometry`, `sweepTracked`                                                                                                             |
| Extrude                                 | `extrude`, `extrudeDraft`, `extrudeEnd`, `extrudeToFace`, `pressPull` (an extrude that starts from a face)                                                                            |
| Other steps that add or cut material    | `boolean`, `helix`, `hole`, `holeStandards`, `loft`, `primitive`, `revolve`, `rib`, `ribChain`, `sweep`, `thicken`, `thickenTracked`                                                  |
| Steps that change what is already there | `draft`, `draftTracked`, `edgeCorner` (fillet and chamfer), `offsetFace`, `removeFeature`, `sew`, `shell`, `shellTracked`, `split`                                                    |
| The step that moves the part            | `transform`                                                                                                                                                                           |
| Copies                                  | `mergeCopies`, `mirror`, `nodeRefRemap`, `pattern`, `patternPath`                                                                                                                     |
| Sketch outlines used by a step          | `profileBuilder`, `profileEntities`, `profileGeometry`, `profileMatcher`, `profileRef`, `profileSeeds`                                                                                |
| Finding the same face or edge again     | `annotationAssociation`, `bodyTracking`, `edgeMatcher`, `edgeRef`, `historyCompletion`, `idDiagnostics`, `operationIds`, `refGeometry`, `sourceFaceMatcher`, `trackedId`, `vertexRef` |

### `src/commands`: the tools that create the steps

A file whose name ends in `Command` is a tool. Most tools create the step in their name. These do something else:

- `detachCommand` turns an instance into a copy of its own.
- `modifyCornerCommand` changes the size of a fillet or chamfer.
- `planeCommand` adds a plane.
- `pressPullCommand` starts the tool that fits what the user picked.
- `reselectCommand` lets the user pick a lost face or edge again.
- `variableCommand` opens the variables.

The other files help the tools:

| Group                             | Files                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------------------------ |
| Dragging and preview              | `axisDragHandler`, `draftDrag`, `extrudeDragStep`, `previewConfirmHandler`                 |
| Cut, join and intersect           | `booleanPreview`, `booleanTargets`, `intersectingBody`                                     |
| Holes                             | `holeCenterPickHandler`, `holeFace`                                                        |
| Patterns                          | `patternSession`, `patternSources`                                                         |
| Picking                           | `bridgedRound`, `primitivePick`, `profileFaceSort`, `selectBodyFacesStep`, `splitToolStep` |
| Press-pull                        | `pickSettled`, `pressPullStep`, `sketchPressPull`                                          |
| Picking a lost face or edge again | `reselectSession`                                                                          |

### `src/sketch`: 2D sketches

The tools are in `commands`, and the editor is in `editor`. The other files:

| Group                   | Files                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The sketch and its data | `entityLayout`, `sketchError`, `sketchModel`, `sketchNode`, `sketchRollback`                                                                                  |
| Solving rules and sizes | `autoConstraints`, `dimensionInference`, `garlic` (loads the constraint solver, whose built files are in `lib`), `solver`, `solverEntities`, `typedDimension` |
| Edits                   | `arrayOps`, `breakOps`, `cornerOps`, `entityEditOps`, `extendOps`, `mirrorOps`, `offsetOps`, `previewTypes`, `transformOps`, `trimOps`                        |
| Curves                  | `curveEval`, `curveGeometry`, `curveMesh`                                                                                                                     |
| Links to other parts    | `externalEntities`, `externalRef`, `planeRef`, `shapeSource`, `sourceTimeline`                                                                                |
| Text                    | `sketchText`, `textFusion`                                                                                                                                    |
| The Sketch tab          | `ribbon`                                                                                                                                                      |
