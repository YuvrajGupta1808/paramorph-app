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

### Tools that keep a button

| Tools | Place in the Parametric tab |
| --- | --- |
| Move, Rotate, Mirror, Array, Delete Node, Paint Bucket | Node, where they are today |
| The five annotation tools, Import, Export, AI Assistant | Annotation, Import/Export and Other, where they are today |
| Measure: Length, Angle, Select | New group Measure |
| Working plane: Toggle, Set, Align, Section | New group Working Plane |
| Section, Group, Copy Shape | New group Tools |
| Align Camera, Curve Projection, the five converters, Sew, Simplify, Explode, Remove Shapes, Repair, Check | New group Tools, behind its arrow |
| Pyramid, Pipe, Gordon | Create, behind its arrow |
| The three face brushes | Node, behind its arrow |

"Section" means two tools. `create.section` draws the outline where two shapes cross, and `workingPlane.fromSection` puts the working plane across a curve. Both move. The app has no tool that cuts the view open.

Measure and Working Plane stand before Annotation, so they are visible in a window 1,440 pixels wide. Tools stands last. The tab is 1,999 pixels wide. It is 1,677 today, and the Basic tab was 2,157. In a smaller window the ribbon scrolls sideways, as it does today.

Simplify, Sew, Repair, Remove Shapes, Explode and the converters replace a part with a plain shape, which drops its steps without a warning. They did so before. The guide says it beside each of them.

### Tools that lose their button

| Basic tool | Twin | What the twin does not do |
| --- | --- | --- |
| Line, Pline | Sketch: Line | |
| Rectangle, Circle, Ellipse, Regular Polygon, Point | Sketch: the same name | |
| Arc, in four kinds | Sketch: Arc | The other three kinds need the rules for a point on the arc and for tangents |
| Bezier | Sketch: Bezier | With five or more points it draws several joined curves, not one |
| Text | Sketch: Text | Text along a path |
| Trim, Extend, Break | Sketch: the same name | |
| Offset | Sketch: Offset | Takes only curves of the sketch. The edge of a part comes in with Project Edges first |
| Box, Sphere, Cylinder, Cone, Helix, Loft | Create: the same name | |
| Extrude, Revolve | Create: the same name | Take a sketch, and Extrude also a flat face of a part with steps. They refuse loose lines and curved faces |
| Sweep | Create: Sweep | Needs a closed profile and a path on one object |
| Fillet, Chamfer, Shell, Remove Feature | Features: the same name | |
| Split | Features: Split | Keeps one part and takes one cutting face |
| Common, Cut, Join | Boolean: Intersect, Cut, Fuse | |

Loose curves in space can no longer be drawn by hand. The converters and Curve Projection therefore work on edges that come from Copy Shape, Section or a file.

### Parts from a STEP file

The Features tools refuse an imported part, and the Basic tools that accepted it have no button any more. There is a way around it: draw a Parametric box larger than the part and intersect it with the part. The result has the same shape and a list of steps, so Fillet, Hole, Shell and Split accept it. A new test does this with a real STEP file, and it works in the running app. The guide's example about a customer's part is rewritten to it.

### Shortcut keys

Today most keys start Basic tools, whichever tab is open, and the Basic Fillet drops the steps of a part. In `packages/core/src/command/shortcutProfiles.ts` the key of a tool without a button starts its twin. The keys stay the same in all five mouse styles, with one exception: X, for Explode, goes, because one press would drop the steps of the selected part.

- The keys for Line, Rectangle, Circle, Trim and Offset work in an open sketch. Without one, they show "No active sketch editor".
- The other keys start part tools, also while a sketch is open. Shift+F is the Fillet for parts, not the one for sketches.

### Other places

- `get_ribbon`, the tool that tells the assistant where buttons are, lists the Basic tools as commands without a button. Its description, and the assistant's manual, now say never to send a person to one of those. The manual names the Parametric Remove Feature instead of the Basic one.
- The label `ribbon.tab.basic` stays, so a plugin that adds a button to that tab gets a tab with a name.
- `README.md` and `packages/README.md` say that many Basic tools have no button.
- The guide of #30 changes in the same pull request, so this waits until #30 is merged. In `docs/basic/`, `draw-lines.md` and `boolean.md` go. The other pages lose the sections of the tools without a button and join the Parametric part. `start/parametric-or-basic.md` goes. Every other page that names the tab or its keys is corrected, `start/shortcuts.md` and `known-problems.md` included.
- In `paramorph-studio`, FORK-7 (direct modeling) in `docs/product-requirements.md` changes in its own pull request.

### How to take it back

The change is one commit on `develop`, so `git revert <commit>` brings the tab back. This plan has its own pull request, because a commit that holds a plan cannot be reverted cleanly once the plan is archived. The change removes the Basic copy of the group that held the WeChat button. To bring WeChat back after this, revert this commit first.

## Steps

- [x] This plan
- [ ] Ribbon, keys, tests, assistant's texts, both READMEs and the guide, in one pull request after the six changes of `own-name-and-first-cuts.md`
- [ ] FORK-7 in `paramorph-studio`
- [ ] New pictures for the guide, together with those of `own-name-and-first-cuts.md`, and this plan to `.plans/archive/`

## Done when

- A test lists all 77 tools of the former Basic tab. Each one has a button, or a named twin that has one and stands alone.
- A test checks that every key of every mouse style starts a drawing tool with a button, or one of the commands for saving, opening, undo, redo and repeat.
- The type check and all tests pass.
- In the running app, the first tab is Parametric, the moved tools start from their buttons, and the keys start the twins.
- No page of the guide names the Basic tab.

## Decisions

- **A tool without a twin keeps a button, even a rare one.** Yuvraj asked that only the tab and its double buttons go.
- **The keys follow the buttons.** A key that starts a tool nobody can see, and that drops the steps of a part, is a trap.
- **An imported part takes the way around through a box.** Yuvraj chose that the assistant builds new parts first and changes STEP files later. Keeping the Basic tools for it would keep the double buttons.
- **`modify.sew` keeps its button although the code has `feature.sew`.** The second one works on a single part with steps and cannot join the loose faces of an imported file.
