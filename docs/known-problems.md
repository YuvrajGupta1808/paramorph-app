# Known problems

Read this page before you show the app to somebody. We found these problems when we tried every tool at `http://localhost:8080`. The linked pages say what to do instead.

## You can lose work

- The app never saves by itself: [Files](start/files.md)
- Save Document keeps the drawing in this browser only, and Cancel at the question when you close a drawing throws your changes away: [Files](start/files.md)
- The `×` under Recent Projects deletes a saved drawing, and an older `.cd` file can replace a newer drawing: [Files](start/files.md)
- The Basic Fillet deletes all steps of a parametric part without a warning: [Parametric or Basic](start/parametric-or-basic.md#same-name-different-tool)
- Pipe is thrown away when you press Enter: [Pipe](basic/draw-solids.md#pipe)
- Undo after a measurement takes back your real work: [Measure](basic/measure.md#length)

## Tools that do not work

- Arc TTR draws the wrong arc: [Arc TTR](basic/draw-lines.md#arc-ttr)
- Dragging a step to another place does nothing: [The list of steps](parametric/feature-list.md#the-rollback-bar)
- None of the tools in the group Features accepts an imported part: [Features](parametric/features.md)
- R then O in the Revit style starts the wrong tool: [Shortcuts](start/shortcuts.md#mouse-styles)

## Wrong numbers

- The volume of a pyramid is half of the right number: [Pyramid](basic/draw-solids.md#pyramid)
- A typed radius can change when the pointer is over another part: [Type exact sizes](start/view-and-select.md#type-exact-sizes)
- Numbers typed in the drawing are ignored by Fillet, Hole and similar tools in Parametric: [Features](parametric/features.md)
- Fillet and Chamfer in a sketch move the whole sketch when used on the origin corner: [Sketch, Modify](sketch/modify.md#fillet)

## Surprises

- A new drawing starts far away, and the AI panel covers a part of it: [The screen](start/screen.md#good-to-know)
- New drawings are called "undefined 1": [Files](start/files.md#new-document)
- An error appears when you type at once after a click: [Type exact sizes](start/view-and-select.md#type-exact-sizes)
- A large radius gives the message "RuntimeError: Aborted": [Fillet](parametric/features.md#fillet)
- Cut with Through all can remove nothing: [Extrude](parametric/create.md#extrude)
- Fuse of parts that do not touch can give an empty part: [Fuse](parametric/boolean.md#fuse)
- Some points must be clicked and cannot be typed: [3-Point Arc](basic/draw-lines.md#3-point-arc), [Ellipse](sketch/draw.md#ellipse)
- A 2-Point Arc with no height gives an error: [2-Point Arc](basic/draw-lines.md#2-point-arc)
- Export loses the name of the part inside the file: [Export](start/files.md#export)
- IGES files arrive as loose faces, and damaged files give a misleading message: [Import](start/files.md#import)
- The app cannot open its own `.ply` and `.obj` files: [Export](start/files.md#export)
- The app still says Chili3D, and some parts are in Chinese: [Extras](other/extras.md)
- The AI chat is saved in the `.cd` file, so everybody who gets the file can read it: [AI Assistant](other/ai-assistant.md)
- Array with Group ticked, which is how it starts, shows a message about linked instances, and Along Curve makes one part more than the Count: [Array](basic/move-and-copy.md#array)
- After you tick a box in the command panel, a typed number is ignored until you click the field or the drawing: [Type exact sizes](start/view-and-select.md#type-exact-sizes)

## Not tried

- The answers of the AI Assistant, because they need a paid key: [AI Assistant](other/ai-assistant.md)
- The Plugin tab, because it does not appear when the app is started with `npm run dev`: [Extras](other/extras.md#plugin-tab)
- The option Up to vertex of Extrude: [Extrude](parametric/create.md#extrude)
- Repair Shape on a broken file: [Repair Shape](basic/tools.md#repair-shape)
- The mouse buttons of the Creo and Solidworks styles: [Shortcuts](start/shortcuts.md#mouse-styles)
