# Guides and comments

The repo gets one plain guide to its packages, and every wrong or outdated instruction is corrected. Code does not change, except for one message shown in Chinese.

## New guide

`packages/README.md` says for each package, in plain words, what it does, when you would open it, and which packages it uses. It also groups the files of the three large folders in `parametric`, so they can be found without moving them. `README.md` and `CLAUDE.md` link to it instead of each having their own list and diagram.

## Corrections

| File | Problem | Correction |
| --- | --- | --- |
| `CLAUDE.md` | One paragraph of about 960 words holds the rules of the C++ code | Move it to `cpp/README.md`, split under headings, with no fact lost |
| `CLAUDE.md` | The Git section asks for emoji commits and a `dev` branch, and the code style asks for functions of about 30 lines. The Dev Bible below it says otherwise | Delete both |
| `README.md` | The clone command, links, and contact address are Chili3D's | Ours, with one clear line that credits Chili3D and links to it |
| `cpp/README.md`, `tsconfig.json` | They name `packages/chili-wasm/lib`, which does not exist | `packages/wasm/lib` in the guide. The `tsconfig.json` entry goes, if the type check stays the same |
| `biome.json` | It ignores `occ-wasm`, which does not exist | Delete the entry |
| Two comments in `parametric` | They point to `docs/parametric.md`, which does not exist | Delete the pointer |
| `public/index.html` | Description and keywords are Chinese | English. The author's name stays |
| `packages/ui/src/ribbon/commandContext.ts` | An error message is Chinese | "Unsupported type" |
| Comments in `nodeSelectionEventHandler.ts` and `solver.test.ts` | Chinese | English |
| About 15 comments that tell what the code "used to" do | History belongs in git | Say what holds now, and keep the reason |

`public/index.html`, `commandContext.ts` and `nodeSelectionEventHandler.ts` also change on the branches of issue #25. The pull request checks each against those branches first.

## Comments that stay

The long comments in `parametric` explain why the geometry code does what it does. Most comments with "no longer" describe the running app, not the past. No commented-out code was found.
