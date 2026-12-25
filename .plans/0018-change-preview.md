# Preview a change, then accept, adjust or reject it

- Issue: #18
- Status: Active
- Started: 2026-12-25

## Goal

A proposed new shape is shown over the current part with its changed faces colored, and the part in the file stays the same until Accept is pressed (CHG-3). The person chooses Accept, Adjust or Reject. An accepted change is one undo step, and after Reject or undo nothing differs from the original (CHG-5).

A person cannot reach this feature until feature 7 of the build approach (CHG-1) hands it a change. Until then only the automated tests start it, with a made-up change. No ribbon button, debug switch or test-only entry is added.

## Out of scope

- Making the change from words, and refusing an impossible request (CHG-1, CHG-2, CHG-8, CHG-10).
- The receipt, retries, and corrections by hand (CHG-4, CHG-6, CHG-7).
- The connection to Gemini (AI-7).
- Parts with history (CHG-9). The preview refuses them. See Decisions.
- Changes to several parts at once.
- Proof that nothing else moved. The checker owns that (CHK). The face colors here are a visual aid.

## Current behavior

The PRD lists CHG-5 as "Partly" there. These pieces exist:

| Piece | Code | Use here |
| --- | --- | --- |
| One undo step for many edits, rolled back on an error | `Transaction.execute`, `History` in `packages/core/src/foundation/` | Reused for Accept |
| The part itself | `EditableShapeNode` in `packages/core/src/model/shapeNode.ts`. A STEP import creates one for each shape in the file | Its `shape` setter is undoable and serialized |
| A temporary mesh with the original ghosted behind it | `PreviewVisual` in `packages/core/src/visual/previewVisual.ts` | Reused as is |
| A color for each vertex of a mesh | `ThreeGeometryFactory.setColor` in `packages/three/src/` | Reused as is |
| Labelled buttons for a running command | `CommandContext` in `packages/ui/src/ribbon/` draws a button for each method marked `@property` | Reused as is |
| Starting a command that needs arguments | `ReselectFeatureCommand.start` in `packages/parametric/src/commands/` | Same pattern |
| Cancelling the running command when another one starts or the view changes | `CommandService` in `packages/app/src/services/` | Reused, with one addition for Undo |

The AI assistant applies each `run_program` call straight to the document in one transaction. It can be undone, but it offers no preview and no choice beforehand.

## Approach

The feature lives in `app`. It uses no shared format from the `core` repo and no new package. New code goes in `packages/app/src/changePreview/`, plus one command in `packages/app/src/commands/modify/`.

### The proposed change

`ProposedChange` holds two values: the `EditableShapeNode` to change, and the new `IShape` in the same local coordinates as the node's current shape. It carries no text, so there is no title or message from an AI to escape or obey.

The caller hands over ownership of the new shape. The preview frees it on every outcome except Accept.

### Checks before anything is shown

`checkProposedChange` returns a `Result` with a translated reason. Cheap checks run first. It refuses the change when:

1. The node is not an `EditableShapeNode`, has left the document, or another node is an instance of it (`instanceSourcesInUse`).
2. The new shape is null, or is the same object as the current shape.
3. Either shape has more than `MAX_FACE_COUNT` (1,000) faces.
4. Either shape is not exactly one solid with closed shells, or has faces outside that solid. A part cut in two is refused here.
5. A coordinate is not finite, or lies outside ±100,000 mm. Beyond that, the 32-bit display mesh moves in steps of 0.0078 mm or more, too coarse to show a 0.01 mm change, the smallest one the PRD suggests counting.
6. The kernel's `checkShape()` fails, or the volume is not a finite number above zero.
7. No face differs from the original.

A refusal frees the new shape, shows the reason through `displayError`, and leaves any open preview alone.

### Finding the changed faces

`compareFaces` takes the unmerged face meshes of both shapes. A new face is unchanged when an unused original face matches it in all of these:

- area, within `FACE_AREA_TOLERANCE_RATIO` (1e-6)
- bounding box, within 0.01 mm, as a fast filter
- up to 64 points spread over its mesh, each on the original face within `FACE_POINT_TOLERANCE_MILLIMETRES` (0.001), tested with `IFace.containsPoint`
- the side its outward normal points to

Every other new face is changed. The result maps each unchanged new face to its original index.

The original's faces must come from `node.unmergedFaceMesh`. Painting a face reorders `shape.mesh.faces`, and a trial that read the reordered mesh matched no face at all.

### Showing the preview

`ChangePreview` owns one open preview. It colors a mesh of the new shape, placed with the node's `worldTransform()`: changed faces in a new `VisualConfig.changedFaceColor` (orange), the rest in the neutral default face color. `PreviewVisual` shows it and ghosts the original, so a removed boss stays visible as a ghost.

The new shape is never put in a node, the model tree or `userData`, and no transaction is open while the preview is shown. Two results follow:

- `Document.serialize()` cannot contain the preview, so no guard is needed there. Save and Save To File both write `.cd` files through it, and so will the recovery copies of issue #19. STEP and the other exports read document nodes, so they get the original too.
- The automatic saving planned in issue #19 pauses only during a transaction, so an open preview does not delay it.

### Accept, Adjust and Reject

Each preview ends once, with one of four outcomes: `accepted`, `adjust`, `rejected` or `outdated`. Every later call does nothing and adds no history.

- Accept checks that the node still holds the shape the preview was built from. It clears the selection, then replaces the shape inside one `Transaction.execute`. The node keeps its id, name, placement and material. Unchanged faces keep their paint, and changed faces get the part's base material.
- Accept clears the face paint before it sets the new shape, and adds the kept paint afterwards. Setting the shape first throws when a painted face index no longer exists, which a trial confirmed. Undo runs the same steps backwards, so the order is safe both ways.
- An error during Accept rolls the transaction back, shows the error and ends as `rejected`.
- Adjust closes the preview, leaves the part unchanged and returns `adjust` to the caller, which can propose a revised shape. The revised shape opens a new preview against the same original.
- Reject closes the preview and leaves the part unchanged.

### The command

`PreviewChangeCommand.start(change)` checks the change, cancels a running command, shows the preview and returns a promise with the outcome. It is a `CancelableCommand` with three `@property` methods, so the existing panel shows Accept, Adjust and Reject. A start without a change, such as a stray `executeCommand` event, ends at once and does nothing.

While the preview is open, the viewport can still be turned and zoomed but selects nothing. Escape and the panel's `×` mean Reject. Enter does nothing, so only a press on Accept accepts.

### Edits and closing while a preview is open

| Event | Result |
| --- | --- |
| Another command starts, or the active view changes | The preview is rejected first, as `CommandService` does for any running command today |
| Undo is pressed | The preview is rejected and nothing else is undone. Without this, Undo would also take back the import and remove the part |
| Save or Save To File | The original is written and the preview stays open |
| The part's shape or placement, or the placement of a group around it, changes by another route, such as the property panel or an AI tool | The preview closes as `outdated`, with a message |
| The part, or a folder that holds it, is removed | The same |
| The part is renamed or repainted, or another part changes | The preview stays open. Accept reads the name and paint as they are then |
| The document closes | The preview is rejected before the document is disposed |

An open preview does not count as unsaved work, because nothing in the file has changed. Closing an otherwise saved document therefore asks nothing, under the rule planned in issue #19. If that question does appear, Cancel leaves the preview open, and Save writes the original.

For Undo, `ICancelableCommand` gets an optional `isUndoCancelOnly` flag. `CommandService` reads it when `edit.undo` arrives, cancels the running command and stops there. No existing command sets it.

### Hostile input

A later feature feeds this one from an AI, so every proposal is treated as hostile. The checks above bound its type, size and range before it is compared or drawn. The preview runs no code and builds no path from it. A kernel call on the page's own thread cannot be stopped once it runs, so the face limit comes before every slow call. Feature 7 must build the new shape under its own time limit.

## Shared files

| Files | Change here | Also changed by |
| --- | --- | --- |
| `packages/core/src/i18n/keys.ts`, `packages/i18n/src/en.ts`, `pt-br.ts`, `ru.ts`, `zh-cn.ts` | One command name, three button labels, the refusal and `outdated` messages | #19 |
| `packages/core/src/config.ts` | `changedFaceColor` | None |
| `packages/core/src/command/command.ts`, `packages/app/src/services/commandService.ts` | `isUndoCancelOnly` | None |
| `packages/app/src/index.ts`, `packages/app/src/commands/modify/index.ts` | Exports | None |
| `docs/manual/appendix-commands.md` | The command's entry | None |

The message files are the only ones both plans change. This plan also depends on behavior #19 changes without editing the files: closing in `packages/app/src/document.ts` and `packages/three/src/threeView.ts`, and history in `packages/core/src/foundation/history.ts` and `transaction.ts`. Whichever feature finishes second merges `develop` and runs the closing and saving tests below again. Pull request #17 shares no file with this plan.

## Steps

Line counts are estimates and include tests. Each step is one pull request. Steps 1 and 2 say "Part of #18", and step 3 says "Closes #18". None of them changes what a person sees in the app.

- [ ] Step 1, check and compare shapes (about 800 lines): `ProposedChange`, `checkProposedChange`, `compareFaces`, their messages, and the test builders for the made-up changes
- [ ] Step 2, preview and accept (about 900 lines): `ChangePreview`, the face color, Accept in one transaction, paint, and closing as `outdated`
- [ ] Step 3, the three buttons (about 700 lines): `PreviewChangeCommand`, Escape, Undo, the tests for saving and closing, the command's entry in `docs/manual/appendix-commands.md`, which already lists commands without a button, and moving this plan to the archive

## Done when

`npm test` and `npm run build` pass on Node 24, and the tests below exist. They use the real geometry kernel, except where they only count calls.

The made-up change is built by test code. The original is a 60 × 40 × 10 mm plate with two 6 mm holes and one 10 mm hole. It is written to STEP and imported, so the test part is an `EditableShapeNode` inside a group. It has 9 faces and measures 24,000 - 430π = 22,649.115 mm³. The main change widens the 10 mm hole to 12 mm, which gives 24,000 - 540π = 22,303.540 mm³.

Named tolerances: `VOLUME_TOLERANCE_RATIO` 1e-6, and `LENGTH_TOLERANCE_MILLIMETRES` 1e-6 for bounding boxes. "Leftover volume" is what remains when one shape is cut from the other, measured in both directions on copies, because a boolean operation changes the saved text of its first input. "Identical file" means `JSON.stringify(document.serialize())` is equal, taken after the part is first drawn, because the saved shape includes its display mesh.

### Preview (CHG-3)

1. With the preview open, the part holds the same shape object, the file is identical, the undo count is unchanged and the model has 0 new nodes. Saving during the preview writes the original, at 22,649.115 mm³. A STEP export of the part has the same volume.
2. The 12 mm hole colors exactly 3 of 9 faces: top, bottom and hole wall. Making the plate 61 mm long colors 5. Removing the 10 mm hole colors 2 of 8.
3. The same plate built again from nothing has 0 changed faces, and so has a STEP round trip. Making the hole radius 0.01 mm larger, moving the hole 0.01 mm and making the plate 0.01 mm thicker each color their changed faces: 3, 3 and 8.
4. Spheres, cones and fillets compared with their copies give 0 changed faces. Moved by 0.01 mm, every face counts as changed. A face in the same place with its normal reversed counts as changed.
5. In a real `ThreeVisualContext`, only the vertices of the changed faces carry the changed color. For a part in a group moved by 5 mm, the preview's bounding box is moved by 5 mm too.
6. A painted original gives the same changed faces as an unpainted one.

### Accept, Adjust, Reject and undo (CHG-5)

1. Accept adds exactly 1 undo step. The part measures 22,303.540 mm³, its bounding box is unchanged, and the leftover volumes are 110π = 345.575 mm³ and 0. Its id, name, placement and material are the same.
2. One undo gives back the same shape object, an identical file, and leftover volumes of 0 mm³ both ways. Redo gives 22,303.540 mm³ again. A second undo gives an identical file again.
3. Reject and Adjust each give an identical file, 0 new undo steps and leftover volumes of 0 mm³. Adjust returns `adjust`. A second preview opened after it and then accepted still adds 1 undo step.
4. Accept pressed twice, and Accept followed by Reject, add 1 undo step in total.
5. With paint on an unchanged face, a changed face and both, unchanged faces keep their paint after Accept. Undo gives an identical file.
6. A dimension attached to the 10 mm hole reads 10 mm again after undo, within `LENGTH_TOLERANCE_MILLIMETRES`.
7. An error thrown inside the Accept transaction leaves an identical file, 0 new undo steps and 1 error message.
8. After every outcome 0 preview meshes remain, the ghost is gone and a hidden part is still hidden. The new shape is freed exactly once unless it was accepted.

### Bad input

1. Each of these is refused with its own message, an identical file and 0 meshes: a null shape, an empty result of a boolean operation, an open shell, a single face, a solid with a loose face beside it, a plate cut in two, two overlapping solids, a solid turned inside out, the current shape itself, and an unchanged copy.
2. 1,000 faces pass and 1,001 are refused before `checkShape()` is called. A coordinate of 100,000 mm passes. 100,001 mm, `NaN` and infinity are refused.
3. A parametric body, a box with parameters, an instance, a part that has an instance, and a part already removed are each refused.

### Edits and closing during a preview

1. Moving the part, moving its group, replacing its shape, and removing the part or its folder each close the preview once as `outdated`. A later Accept adds 0 undo steps. Renaming or painting the part, or editing another part, leaves the preview open.
2. Starting another command rejects the preview before that command runs. Undo rejects it and leaves the undo count unchanged, and the imported part is still there.
3. Closing the document during a preview frees the new shape, leaves 0 listeners behind and throws nothing. The saved file has the original volume.
4. The panel shows exactly three labelled buttons in the order Accept, Adjust, Reject, in all four languages. Escape and `×` reject. Enter accepts nothing. `executeCommand` without a change does nothing.

Before the pull request for step 3, the builder runs the made-up change once in Chrome on port 8081 through a temporary local edit that is never committed. The pull request records what was seen. This checks legibility only, since the Dev Bible does not accept a screenshot as proof.

## Known limits

- The checks and the comparison block the page while they run. In the test runner on this Mac, comparing and checking a drilled plate, after meshing, took 0.4 seconds at 246 faces, 2.9 seconds at 1,006 and 8.9 seconds at 2,006. The limit of 1,000 faces follows from that. A larger imported part cannot be previewed.
- An added detail that changes a face's area by less than one millionth leaves that face uncolored. The new faces of the detail are still colored.
- On parts with coordinates beyond about 16,000 mm, rounding in the display mesh can color unchanged faces as changed.
- Saving while a preview is open stores a picture of the viewport in the list of recent files, and that picture shows the preview. The saved file does not contain it, and the next save replaces the picture.

## Decisions

- Adjust means "close the preview, leave the part alone and hand control back to whoever proposed the change". The PRD names Adjust and does not define it. This is the smallest reading that keeps the three choices distinct. It leaves the wording of a new request to CHG-1 and dragging faces to CHG-6.
- Accept replaces the shape inside the same node. Other commands, such as Remove Feature, add a new node and delete the old one. Keeping the node keeps its id, name, paint and attached dimensions, and gives a simpler undo.
- Only plain shapes are accepted. Replacing the shape of a part with history would either be lost at the next rebuild or delete the history, which CHG-9 forbids.
- A part with instances is refused. Its copies would change too, and the preview would not have shown that.
- The preview is a running command. The app then already cancels it when another command starts or the view changes, and its buttons need no new interface code.
- A face counts as changed when its outline changes, even if its surface stays in place. The top of a plate is therefore colored when a hole in it grows.
- Comparing geometry was chosen over the kernel's own change history, because a shape from another program or a STEP file has no such history.
- The changed color is orange, because green already means selected or hovered in the viewport.
- The entry point stays inside `packages/app`. Feature 7 decides whether it calls `PreviewChangeCommand.start` directly or through a `PubSub` event, once it is known which package makes the change.
