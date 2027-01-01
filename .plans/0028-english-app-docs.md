# English documentation for the app

- Issue: #28
- Status: Active
- Started: 2027-01-01

## Goal

The `docs` folder explains the whole app in simple English. A reader who has never used a CAD app can understand it from there, use it, and explain it to a customer.

## Out of scope

- Any change to what the app does or shows. Faults found on the way are written down, not fixed.
- The four pictures in `screenshots/`. `README.md` uses them, and they show Chili3D's own edition. They get replaced when the app carries Paramorph's name (see `0025-remove-plugins-languages-extras.md` on `refactor/remove-plugins`).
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

A tool that is in two tabs, such as Dimension or Import, is described once. The other page links to it.

### How each tool is checked

A script starts a separate Chrome with an empty profile, opens the app at `http://localhost:8080` and moves and clicks a real mouse pointer. For each tool it follows the written steps with the written numbers. The result is checked by number (volume, size or count) where the tool makes a shape, and by looking at the picture in every case. The pictures in the docs come from the same runs, in English and the light theme.

A tool that does not finish is tried a second way before it is called broken. A page says "not tried" for anything that was not run.

### Files

| File | Covers |
| --- | --- |
| `docs/README.md` | Index, reading order, credit and license |
| `docs/start/core-idea.md` | What the app is, what a solid is, sketch to solid, STEP |
| `docs/start/screen.md` | Home page, ribbon, Items, Properties, view, status bar |
| `docs/start/parametric-or-basic.md` | The difference, a comparison table, which one to pick |
| `docs/start/view-and-select.md` | Turning, moving and zooming the view, selecting, snapping, typing exact sizes |
| `docs/start/files.md` | New, save, open, undo, Import, Export, file formats |
| `docs/parametric/sketch.md` | Parametric tab, Sketch: New Sketch, Edit Sketch |
| `docs/parametric/create.md` | Create: Plane, Box, Cylinder, Sphere, Cone, Extrude, Revolve, Loft, Sweep, Thicken, Rib, Helix |
| `docs/parametric/features.md` | Features: Press Pull, Fillet, Chamfer, Modify Fillet, Modify Chamfer, Draft, Shell, Offset Face, Split, Hole, Remove Feature, three patterns, Mirror |
| `docs/parametric/boolean.md` | Boolean: Fuse, Cut, Intersect |
| `docs/parametric/node.md` | Node: Detach, and links for the tools shared with Basic |
| `docs/parametric/feature-list.md` | Changing, suppressing and going back in the list of steps |
| `docs/parametric/variables.md` | Other: Variable |
| `docs/sketch/draw.md` | Sketch tab: Exit Sketch, and the 12 drawing tools |
| `docs/sketch/constraints.md` | The 13 constraints |
| `docs/sketch/dimensions.md` | The 7 dimension tools |
| `docs/sketch/modify.md` | Fillet, Chamfer, Offset, Trim, Extend, Break, Mirror, Transform, Array |
| `docs/sketch/other.md` | Constraint List, Driving / Driven, Project Edges, Toggle External, Toggle Construction |
| `docs/basic/draw-lines.md` | Basic tab, Sketch: lines, flat shapes, arcs, curves, Point, Text |
| `docs/basic/draw-solids.md` | Basic tab, Sketch: Box, Sphere, Cylinder, Cone, Pyramid, Extrude, Loft, Gordon Surface, Sweep, Revolve, Pipe |
| `docs/basic/move-and-copy.md` | Modify: Move, Rotate, Mirror, Array |
| `docs/basic/edit-shapes.md` | Modify: Trim, Extend, Break, Split, Fillet, Chamfer, Shell, Sew, Simplify, Explode |
| `docs/basic/delete-and-paint.md` | Modify: Delete Node, Remove Shapes, Remove Feature, Paint Bucket, three brushes |
| `docs/basic/converter.md` | Converter: To Wire, To Compound, To Face, To Shell, To Solid |
| `docs/basic/boolean.md` | Boolean: Intersect, Cut, Join |
| `docs/basic/working-plane.md` | Working Plane: Toggle, Set, Align, Section |
| `docs/basic/tools.md` | Tools: Projection, Group, Section, Offset, Copy Shape, Repair Shape, Check Shape |
| `docs/basic/measure.md` | Measure: Length, Angle, Select |
| `docs/basic/annotation.md` | Annotation and Act: Dimension, Radius, Diameter, Angle, Text, Align Camera |
| `docs/other/ai-assistant.md` | The AI Assistant panel |
| `docs/other/extras.md` | Manager tab, Plugin tab, Wechat. One file, so it can be deleted whole when those parts go |
| `docs/examples/bracket.md` | Parametric: L-shaped bracket with holes and rounded corners, then one size changed |
| `docs/examples/phone-stand.md` | Parametric: phone stand from one side view, with a cable opening |
| `docs/examples/imported-part.md` | Basic: open a STEP file from a customer, add a hole, save it again |
| `docs/known-problems.md` | List of every fault, with a link to its page |
| `docs/words.md` | CAD words in plain English |
| `docs/images/` | Our own pictures |

### Files this removes

Nothing in the app uses these files. No source file, build script, workflow or `README.md` names `docs/manual`. The only other mention is a line in `.gitignore` for the manual's own build folder, which goes too. The bundler's development server leaves out every `docs` folder, so the pictures are not in the app either.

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

- [ ] Write this outline and have it checked
- [ ] Try every tool in the running app and take the pictures
- [ ] Write the pages and the three examples
- [ ] Remove `docs/manual` and its line in `.gitignore`, and link `docs` from `README.md`
- [ ] Have the finished pages checked against the app, then open a draft pull request
- [ ] Owner reads the draft
- [ ] Move this plan to the archive

## Done when

- Every button in the Basic, Parametric, Sketch and Manager tabs has an entry. A script compares the button names in `packages/builder/src/ribbon.ts` and `packages/parametric/src/sketch/ribbon.ts` with the headings.
- Every entry was tried in the app at `http://localhost:8080`, or says that it was not.
- Each example was followed from an empty document to a STEP file. The exported file was opened again and has the expected volume.
- Every link and every picture in `docs` exists, and every picture is used.
- No Chinese text is left in `docs`.
- `git diff` against `develop` shows changes only in `docs`, `.plans`, `.gitignore` and `README.md`.
- The owner has read the draft and agreed to merge it.

## Decisions

- `docs/manual` is removed, not kept beside ours. It is in Chinese, one chapter and six pictures show Chili3D Pro, and nobody here can keep it correct.
- The pages describe `develop` as it runs today, including parts that other pull requests remove. Those parts sit in one file, so the removal is one deleted file and a few links.
- The known faults get a page of their own, because someone who shows the app to a customer needs to know them before the meeting.
