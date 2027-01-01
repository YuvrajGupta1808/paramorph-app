# Guides and comments

The repo gets one plain guide to its packages, and every wrong or outdated instruction is corrected. Code does not change.

## New guide

`packages/README.md` comes with the pull request that joins the packages. It says for each package, in plain words, what it does, when you would open it, and which packages it uses. It also groups the files of the three large folders in `parametric`, so they can be found without moving them. `README.md` and `CLAUDE.md` link to it instead of each having their own list and diagram.

## Corrections

| File | Problem | Correction |
| --- | --- | --- |
| `CLAUDE.md` | One paragraph of about 960 words holds the rules of the C++ code | Move it to `cpp/README.md`, split under headings, with no fact lost. One line stays: read that file before changing `cpp/` |
| `CLAUDE.md` | The Git section asks for emoji commits and a `dev` branch, and the code style asks for functions of about 30 lines. The Dev Bible below it says otherwise | Delete both |
| `README.md` | The clone command, the discussions and issues links, and the support address are Chili3D's | Our repo and its issues, with one clear line that credits Chili3D and links to it. No private address replaces the old one |
| `CLAUDE.md` | The C++ paragraph gives OCCT 8.0.0, and `scripts/setup_wasm_deps.mjs` installs 8.0.1 | 8.0.1, in `cpp/README.md` |
| `README.md` | It gives Three.js 0.184, and `packages/three/package.json` installs 0.187.0 | 0.187 |
| `cpp/README.md` | It names `packages/chili-wasm/lib`, which does not exist | `packages/wasm/lib` |
| `biome.json` | It ignores `occ-wasm`, which does not exist | Delete the entry |
| Two comments in `parametric` | They point to `docs/parametric.md`, which does not exist | Delete the pointer |
| `packages/parametric/test/sketch/solver.test.ts` | A comment is Chinese | English |
| `packages/wasm/src/shape.ts`, `cpp/src/factory.cpp` | A `TODO` without an issue number | Delete it, as the Dev Bible asks |
| Comments that tell what the code "used to" do, listed below | History belongs in git | Say what holds now, and keep the reason |

The offer of commercial licenses in `README.md` keeps its address and names Chili3D's author. Only the copyright holder can grant one.

Chili3D keeps the C++ rules in its own `AGENTS.md`, which this repo does not have. Its later changes to them are copied by hand, as they are today.

The comments are in these files:

- `ai`: `chatPanel.ts`, `llm/agent.ts`, `llm/anthropic.ts`, `llm/responses.ts`
- `app`: `commands/create/converter.ts`, `services/commandService.ts`
- `core`: `foundation/transaction.ts`, `foundation/utils/download.ts`, `modelManager.ts`, `text/contourRegions.ts`
- `parametric`: `commands/extrudeCommand.ts`, `commands/pressPullStep.ts`, `features/feature.ts`, `sketch/commands/sketchTransform.ts`, `sketch/editor/sketchEventHandler.ts`
- `three`: `threeView.ts`, `threeVisualContext.ts`
- `ui`: `mainWindow.ts`, `permanent.ts`, `property/featureListProperty.module.css`, `property/material/materialEditor.ts`, `ribbon/commandContext.module.css`
- `cpp/src/factory.cpp`

Only the lines of the comment change, so a later Chili3D change conflicts only when it touches the same lines. The pull request shows a trial merge with Chili3D's `dev`.

## What stays

- The entry for `packages/chili-wasm/lib` in `tsconfig.json`. It does no harm, and issue #25 changes the line above it.
- The long comments in `parametric`. They explain why the geometry code does what it does.
- Most comments with "no longer". They describe the running app, not the past.
- The Chinese texts in `public/index.html`, `commandContext.ts` and `nodeSelectionEventHandler.ts`. Issue #25 has already translated them on its branches.
