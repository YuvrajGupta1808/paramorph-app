# Basic: Converter

These five tools turn simple shapes into higher ones: lines into an outline, an outline into a surface, surfaces into a solid. You need them mostly to repair drawings from other programs.

To Wire asks for the lines after you click it. The other four work on what is **already selected**: select first, then click the button. Without a selection they say "No selected". Hold Shift to click more than one part.

## To Wire

**What it does:** joins separate lines into one outline.

**When you need it:** Extrude takes only one of your lines.

**Steps:** click To Wire, click the first line, hold Shift and click the others, and press Enter.

**Example:** four lines that form a square become one closed outline.

## To Compound

**What it does:** puts parts together in one object. Each part stays a body of its own inside it.

**When you need it:** parts must move together but not become one body.

**Steps:** select the parts and click To Compound.

**Example:** a screw and its nut move as one. [Explode](edit-shapes.md#explode) takes them apart again.

## To Face

**What it does:** fills a closed outline with a surface.

**When you need it:** you have an outline and want to extrude it into a solid.

**Steps:** select the outline and click To Face.

**Example:** a closed outline drawn with Face not ticked becomes a surface.

## To Shell

**What it does:** joins surfaces into one skin.

**When you need it:** before To Solid, when you have separate faces.

**Steps:** select the faces and click To Shell.

**Example:** the six sides of a box become one closed skin.

## To Solid

**What it does:** fills a closed skin with material.

**When you need it:** an imported part is hollow, and [Cut](boolean.md#cut) or the volume does not work on it.

**Steps:** select the skin and click To Solid.

**Example:** the closed skin from To Shell becomes a solid box.

**Watch out:** the skin must be closed. Use [Sew](edit-shapes.md#sew) when there are small gaps.
