# Remove the Basic tab

- Issue: none
- Status: Active
- Started: 2027-01-01

## Goal

The app shows one way to build a part: with steps that stay editable. The Basic tab is gone, and the Parametric tab holds every tool that only Basic had. The app opens on Parametric.

## Out of scope

- The code of the Basic tools stays. The assistant's programs, old drawings and tests use it, and it keeps the way back short.
- The Features tools do not learn to accept a part from a STEP file.
- The Sketch, Manager and Plugin tabs stay as they are.

## Approach

In `packages/web/src/builder/ribbon.ts` the Basic tab leaves `DefaultRibbon`, and its tools without a twin join `ParametricRibbonProfiles`. A twin is a tool in the Parametric or Sketch tab that does the same job for a part with steps. Of the 77 Basic tools, 43 keep a button and 34 have a twin.

A first build on a local branch gave the widths and the results below. Its code, tests and texts come with the second step.

### Tools that keep a button

| Tools | Place in the Parametric tab |
| --- | --- |
| Move, Rotate, Mirror, Array, Delete Node, Paint Bucket | Node, where they are today |
| The five annotation tools, Import, Export, AI Assistant | Annotation, Import/Export and Other, where they are today |
| Measure: Length, Angle, Select | New group Measure |
| Working plane: Toggle, Set, Align, Section | New group Working Plane |
| Section, Group, Copy Shape | New group Tools |
| Align Camera, Projection, the five converters, Sew, Simplify, Explode, Remove Shapes, Repair Shape, Check Shape | New group Tools, behind its arrow |
| Pyramid, Pipe, Gordon Surface | Create, behind its arrow |
| The three face brushes | Node, behind its arrow |

"Section" means two tools. `create.section` draws the outline where two shapes cross, and `workingPlane.fromSection` puts the working plane across a curve. Both move. The app has no tool that cuts the view open.

Measure and Working Plane stand before Annotation, so they are visible in a window 1,440 pixels wide. Tools stands last. The tab is 1,999 pixels wide. It is 1,677 today, and the Basic tab was 2,157. In a smaller window the ribbon scrolls sideways, as it does today.

Simplify, Sew, Repair Shape, Remove Shapes, Explode and the converters replace a part with a plain shape, which drops its steps without a warning. They did so before. The guide says it beside each of them.

### Tools that lose their button

| Basic tool | Twin | What the twin does not do |
| --- | --- | --- |
| Line, Pline | Sketch: Line | |
| Rectangle, Circle, Ellipse, Point | Sketch: the same name | |
| Regular Polygon | Sketch: Polygon | |
| Arc, in four kinds | Sketch: Arc | The other three kinds need the rules for a point on the arc and for tangents |
| Bezier | Sketch: Bezier | With five or more points it draws several joined curves, not one |
| Text | Sketch: Text | Text along a path |
| Trim, Extend, Break | Sketch: the same name | |
| Offset | Sketch: Offset | Takes only curves of the sketch. The edge of a part comes in with Project Edges first |
| Box, Sphere, Cylinder, Cone, Helix, Loft | Create: the same name | |
| Extrude, Revolve | Create: the same name | Take a sketch, and Extrude also a flat face of a part with steps. They refuse loose lines and curved faces |
| Sweep | Create: Sweep | Needs a closed profile and a path on one object |
| Fillet, Chamfer | Features: the same name | Take only the edges of a part with steps. Corners of flat shapes and lines need the Sketch tools |
| Shell, Remove Feature | Features: the same name | |
| Split | Features: Split | The pieces stay in one part instead of becoming separate ones, and it takes one cutting face |
| Intersect, Cut, Join | Boolean: Intersect, Cut, Fuse | The first part picked must have steps. A part from a STEP file can only be the second one |

Loose curves in space can no longer be drawn by hand. Projection also takes the edges of a sketch. To Wire takes a Parametric Helix, and edges that come from Copy Shape, Section or a file.

### Parts from a STEP file

The Features tools refuse an imported part, and the Boolean tools refuse it as the first pick. The Basic tools that accepted it lose their button. There is a way around it: draw a Parametric box larger than the part, click Intersect, and pick the box first and the part second. The result has the same shape and a list of steps, so the Features and Boolean tools accept it. A new test will do this with a real STEP file. In the first build it worked in the running app, with Fillet as the next step. The guide's example about a customer's part will be rewritten to it.

### Shortcut keys

Today most keys start Basic tools, whichever tab is open, and the Basic Fillet drops the steps of a part. In `packages/core/src/command/shortcutProfiles.ts` the key of a tool without a button starts its twin. The keys stay the same in all five mouse styles, with one exception: X, for Explode, goes, because one press would drop the steps of the selected part.

- The keys for Line, Rectangle, Circle, Trim and Offset work in an open sketch. Without one, they show "No active sketch editor". In the Blender style R stays Rotate, as it is today, so Rectangle has no key there.
- The other keys start part tools, also while a sketch is open. Shift+F is the Fillet for parts, not the one for sketches.

### Other places

- `get_ribbon`, the tool that tells the assistant where buttons are, lists the Basic tools as commands without a button. Its description, and the assistant's manual, will say never to send a person to one of those. The manual will name the Parametric Remove Feature instead of the Basic one.
- The label `ribbon.tab.basic` stays, so a plugin that adds a button to that tab gets a tab with a name.
- `README.md` and `packages/README.md` will say that many Basic tools have no button.
- The Chinese manual in `docs/manual` needs no change, because #30 deletes it.
- The guide of #30 changes in the same pull request, so the second step waits until #30 is merged. In `docs/basic/`, `draw-lines.md` and `boolean.md` go. The other pages lose the sections of the tools without a button and join the Parametric part. `start/parametric-or-basic.md` goes. Every other page that names the tab or its keys is corrected, `start/shortcuts.md` and `known-problems.md` included.
- In `paramorph-studio`, FORK-7 (direct modeling) in `docs/product-requirements.md` changes in its own pull request.

### How to take it back

The change is one commit on `develop`, so `git revert <commit>` brings the tab back. This plan has its own pull request, because a commit that holds a plan cannot be reverted cleanly once the plan is archived. The change removes the Basic copy of the group that held the WeChat button. To bring WeChat back after this, revert this commit first.

## Steps

- [x] This plan
- [ ] `refactor/remove-basic-tab`: ribbon, keys, tests, assistant's texts, both READMEs and the guide, after the six changes of `own-name-and-first-cuts.md`. It is not named `feature/`, because such a branch has to change the plan
- [ ] FORK-7 in `paramorph-studio`
- [ ] New pictures for the guide, together with those of `own-name-and-first-cuts.md`, and this plan to `.plans/archive/`

## Done when

- A test lists all 77 tools of the former Basic tab. Each one has a button, or it has none and its named twin has one.
- A test checks that every key of every mouse style starts a drawing tool with a button, or one of the commands for saving, opening, undo, redo and repeat. Another checks that R still starts Rotate in the Blender style.
- A test intersects a Parametric box with a part from a STEP file, compares the volume, and then adds a Fillet.
- A test checks that the assistant's manual names no tool that lost its button.
- The type check and all tests pass.
- In the running app, the first tab is Parametric, the moved tools start from their buttons, and the keys start the twins.
- No page of the guide names the Basic tab.

## Decisions

- **A tool without a twin keeps a button, even a rare one.** Yuvraj asked that only the tab and its double buttons go.
- **The keys follow the buttons.** A key that starts a tool nobody can see, and that drops the steps of a part, is a trap.
- **An imported part takes the way around through a box.** Yuvraj chose that the assistant builds new parts first and changes STEP files later. Keeping the Basic tools for it would keep the double buttons.
- **`modify.sew` keeps its button although the code has `feature.sew`.** The second one works on a single part with steps and cannot join the loose faces of an imported file.
