# English documentation for the app

- Issue: #28
- Status: Done
- Started: 2027-01-01

## Goal

The `docs` folder explains the whole app in simple English. A reader who has never used a CAD app can understand it from there, use it, and explain it to a customer.

## Out of scope

- Any change to what the app does or shows. Faults found on the way are written down, not fixed.
- Chili3D's `LICENSE`, file headers, author fields and credits. They stay as they are.
- A help page inside the app. These files are read on GitHub.
- How the code works. That is for developers and stays in `README.md`.

## Approach

Kind: descriptive, with step-by-step parts. Reader: someone with no CAD knowledge. They must be able to do a task and to explain a tool in their own words.

One short file covers one group of buttons, in the order of the ribbon. An index page links them all. The names of buttons and options are the exact English texts from the app.

Every tool has the same four parts, so a reader can find the same thing in the same place:

1. **What it does**: one or two plain sentences.
2. **When you need it**: the situation that calls for it.
3. **Steps**: numbered, one action each, with the exact button names and with numbers to type.
4. **Example**: a real part and the result to expect.

A tool with a fault or a surprise gets a fifth part, **Watch out**. It says what goes wrong and what to do instead. The fault is described there only. `known-problems.md` lists all of them with links.

A tool that is in two tabs, such as Dimension or Import, is described once. The other page links to it. Move, Rotate, Mirror and Array get a short entry on both pages, because on a parametric part they add a step to the list, and on a basic shape they change it directly.

### How each tool is checked

A script starts a separate Chrome with an empty profile, opens the app at `http://localhost:8080` and moves and clicks a real mouse pointer. For each tool it follows the written steps with the written numbers. The result is checked by number (volume, size or count) where the tool makes a shape, and by looking at the picture in every case. The pictures in the docs come from the same runs, in English and the light theme.

A tool that does not finish is tried a second way before it is called broken. A page says "not tried" for anything that was not run. That holds for the answers of the AI Assistant, which need a paid key, and for the Plugin tab, which exists only in a finished build and never at port 8080.

### Files

| File | Covers |
| --- | --- |
| `docs/README.md` | Index, reading order, credit and license |
| `docs/start/core-idea.md` | What the app is, what a solid is, sketch to solid, STEP |
| `docs/start/screen.md` | Home page and its settings, ribbon, command panel, Items, Properties, document tabs, status bar, no right-click menu |
| `docs/start/parametric-or-basic.md` | The difference, a comparison table, which one to pick |
| `docs/start/view-and-select.md` | View buttons, axis bubbles, display modes, turning, moving and zooming, selecting, snapping, typing exact sizes |
| `docs/start/shortcuts.md` | Keyboard shortcuts and mouse styles |
| `docs/start/files.md` | New, Save Document, Save To File, open, Undo, Redo, Import, Export, dropping a file on the window, file formats, and the two ways to lose work |
| `docs/parametric/sketch.md` | Parametric tab, Sketch: New Sketch, Edit Sketch |
| `docs/parametric/create.md` | Create: Plane, Box, Cylinder, Sphere, Cone, Extrude, Revolve, Loft, Sweep, Thicken, Rib, Helix |
| `docs/parametric/features.md` | Features: Press Pull, Fillet, Chamfer, Modify Fillet, Modify Chamfer, Draft, Shell, Offset Face, Split, Hole, Remove Feature, three patterns, Mirror |
| `docs/parametric/boolean.md` | Boolean: Fuse, Cut, Intersect |
| `docs/parametric/node.md` | Node: Move, Rotate, Mirror, Detach, Delete Node, Paint Bucket, Array on a parametric part |
| `docs/parametric/feature-list.md` | The list of steps: change, rename, reorder, suppress, suppress by variable, reselect, rollback bar |
| `docs/parametric/variables.md` | Other: Variable |
| `docs/sketch/draw.md` | Sketch tab: Exit Sketch, and the 12 drawing tools |
| `docs/sketch/constraints.md` | The 13 constraints |
| `docs/sketch/dimensions.md` | The 7 dimension tools |
| `docs/sketch/modify.md` | Fillet, Chamfer, Offset, Trim, Extend, Break, Mirror, Transform, Array |
| `docs/sketch/other.md` | Constraint List, Driving / Driven, Project Edges, Toggle External, Toggle Construction |
| `docs/basic/draw-lines.md` | Basic tab, Sketch: Line, Rectangle, Circle, Ellipse, Regular Polygon, Arc, 2-Point Arc, 3-Point Arc, Arc TTR, Point, Pline, Bezier, Helix, Text |
| `docs/basic/draw-solids.md` | Basic tab, Sketch: Box, Sphere, Cylinder, Cone, Pyramid, Extrude, Loft, Gordon Surface, Sweep, Revolve, Pipe |
| `docs/basic/move-and-copy.md` | Modify: Move, Rotate, Mirror, Array |
| `docs/basic/edit-shapes.md` | Modify: Trim, Extend, Break, Split, Fillet, Chamfer, Shell, Sew, Simplify, Explode |
| `docs/basic/delete-and-paint.md` | Modify: Delete Node, Remove Shapes, Remove Feature, Paint Bucket, three brushes, the material editor |
| `docs/basic/converter.md` | Converter: To Wire, To Compound, To Face, To Shell, To Solid |
| `docs/basic/boolean.md` | Boolean: Intersect, Cut, Join |
| `docs/basic/working-plane.md` | Working Plane: Toggle, Set, Align, Section |
| `docs/basic/tools.md` | Tools: Projection, Group, Section, Offset, Copy Shape, Repair Shape, Check Shape |
| `docs/basic/measure.md` | Measure: Length, Angle, Select |
| `docs/basic/annotation.md` | Annotation and Act: Dimension, Radius, Diameter, Angle, Text, Align Camera |
| `docs/other/ai-assistant.md` | The AI Assistant panel |
| `docs/other/extras.md` | Performance Test (tab Manager), Plugin tab, Wechat, Language, Community Videos |
| `docs/examples/bracket.md` | Parametric: L-shaped bracket with holes and rounded corners, then one size changed |
| `docs/examples/phone-stand.md` | Parametric: phone stand from one side view, with a cable opening |
| `docs/examples/imported-part.md` | Basic: open the STEP file of the bracket as if a customer had sent it, add a hole with Cylinder and Cut, save it again |
| `docs/known-problems.md` | List of every fault, with a link to its page |
| `docs/words.md` | CAD words in plain English |
| `docs/images/` | Our own pictures |

### Files this removes

Nothing in the app uses these files. On `develop`, no source file, build script, workflow or service worker names them. The build copies only the `public` folder, and no source file imports from `docs` or `screenshots`. Two mentions exist outside the app: `.gitignore` names the manual's own build folder, and `README.md` shows the four pictures in `screenshots/`. Both lines change in the same pull request.

Unmerged branches do name the manual. `refactor/remove-plugins` (pull request #26) and the two branches built on it add a link to it in `README.md`. The plans on `feature/change-preview` and `feature/never-lose-work` intend to edit it. Whichever is merged second drops its mention.

`screenshots`, 4 files. They show Chili3D Pro, which is not our app. Pictures of our own take their place in `README.md`:

- `screenshots/ai-modeling.gif`
- `screenshots/direct-modeling.gif`
- `screenshots/parametric-modeling.gif`
- `screenshots/screenshot.png`

`docs/manual`, 47 files:

- `docs/manual/01-getting-started.md`
- `docs/manual/02-interface.md`
- `docs/manual/03-view-navigation-selection.md`
- `docs/manual/04-direct-modeling.md`
- `docs/manual/05-modify-convert-measure.md`
- `docs/manual/06-parametric-modeling.md`
- `docs/manual/07-sketch.md`
- `docs/manual/08-document-files.md`
- `docs/manual/09-ai-assistant.md`
- `docs/manual/10-settings-plugins.md`
- `docs/manual/11-faq.md`
- `docs/manual/12-workflows.md`
- `docs/manual/13-pro-direct-editing.md`
- `docs/manual/README.md`
- `docs/manual/SUMMARY.md`
- `docs/manual/appendix-commands.md`
- `docs/manual/appendix-glossary.md`
- `docs/manual/appendix-shortcuts.md`
- `docs/manual/book.toml`
- `docs/manual/images/00-overview.png`
- `docs/manual/images/01-home.png`
- `docs/manual/images/02-sketch-plane-pick.png`
- `docs/manual/images/03-sketch-session.png`
- `docs/manual/images/04-sketch-constraints.png`
- `docs/manual/images/05-extrude-panel.png`
- `docs/manual/images/06-feature-list.png`
- `docs/manual/images/07-parametric-tab.png`
- `docs/manual/images/08-basic-tab.png`
- `docs/manual/images/09-variables.png`
- `docs/manual/images/10-material-editor.png`
- `docs/manual/images/11-export.png`
- `docs/manual/images/12-manager-tab.png`
- `docs/manual/images/13-ai-panel.png`
- `docs/manual/images/14-ai-settings.png`
- `docs/manual/images/15-direct-modeling.png`
- `docs/manual/images/16-display-modes.png`
- `docs/manual/images/17-measure-volume.png`
- `docs/manual/images/18-ai-modeling-result.png`
- `docs/manual/images/19-parametric-result.png`
- `docs/manual/images/20-imported-model.png`
- `docs/manual/images/21-pro-convert-dialog.png`
- `docs/manual/images/22-pro-edit-mode.png`
- `docs/manual/images/23-pro-face-drag.png`
- `docs/manual/images/24-pro-pushpull-input.png`
- `docs/manual/images/25-pro-offset-face.png`
- `docs/manual/images/26-pro-split-auxiliary.png`
- `docs/manual/print.css`

## Steps

- [x] Write this outline and have it checked
- [x] Try every tool in the running app and take the pictures
- [x] Write the pages and the three examples
- [x] Remove `docs/manual` and `screenshots`, change `.gitignore`, and give `README.md` our pictures and a link to `docs`
- [x] After every rebase on `develop`, search again for both folder names
- [x] Have the finished pages checked against the app, then open a draft pull request
- [x] Owner agrees to the merge
- [x] Move this plan to the archive

## Done when

- Every button has an entry. A script outside the repo takes each tab, group and command from `packages/builder/src/ribbon.ts` and `packages/parametric/src/sketch/ribbon.ts`, translates it through `packages/i18n/src/en.ts`, and looks for that heading in the file of its group. The title bar and the two plugin buttons are compared by hand.
- Every entry was tried in the app at `http://localhost:8080`, or says that it was not.
- The bracket and the phone stand were followed from an empty document to a STEP file, and the third example from the bracket's file. Each page states the volume. The exported file, opened again, has that volume within 0.1%.
- Every link and every picture in `docs` exists, and every picture is used.
- No Chinese text is left in `docs`, in the pictures either.
- `git grep` finds `docs/manual` and `screenshots/` in `.plans` only.
- `git diff` against `develop` shows changes only in `docs`, `.plans`, `.gitignore` and `README.md`.
- The owner has agreed to the merge.

## Decisions

- `docs/manual` is removed, not kept beside ours. It is in Chinese, chapter 13 and six pictures show Chili3D Pro, and nobody here can keep it correct.
- The four pictures in `screenshots/` go too, because the owner asked for the old screenshots to be replaced. This differs from the plan of pull request #26, which wanted to wait for Paramorph's own name.
- The pages describe `develop` as it runs today, including parts that other pull requests remove. Those parts are described in `extras.md` only. When they go, that file goes, and the pictures of the home page and the whole window are taken again. Other pictures leave these parts out.
- The app still calls itself Chili3D on screen. The index and the first page say why, which also gives the credit.
- The known faults get a page of their own, because someone who shows the app to a customer needs to know them before the meeting.
- The pages were checked by running their steps and example numbers again in the app, after writing. That corrected the steps of Mirror, Helix, Split, Cut, Projection and the converters.
- `README.md` gets still pictures where it had moving ones. Its picture of the AI assistant shows the settings only, because no answer of the assistant was tried.
- The owner first wanted to read the draft before the merge, and then agreed to merge it after the review without reading it.
