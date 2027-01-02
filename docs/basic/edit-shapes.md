# Basic: Edit shapes

These tools change a shape directly. They also work on parts from a STEP file. They are in the group Modify of the tab Basic.

They do not remember what you did. To take a change back, use Undo. Do not use them on a parametric part: [it loses its steps](../start/parametric-or-basic.md#same-name-different-tool).

## Trim

**What it does:** cuts away the piece of a line that sticks out.

**When you need it:** lines cross and you need only a part of them.

**Steps:** click Trim and click the piece that must go.

**Example:** two crossing lines become a corner.

## Extend

**What it does:** makes a line longer until it meets another.

**When you need it:** a line ends too early.

**Steps:** click Extend, click the line near its short end, then click the line it must reach.

**Example:** close a gap between two walls in an outline.

**Watch out:** with Modify boundary ticked, the second line is cut to fit as well. Remove the tick if it must stay.

## Break

**What it does:** cuts a line into two pieces. Nothing disappears.

**When you need it:** you want to move or delete only one half.

**Steps:** click the group name Modify and choose Break. Click the line, then click the place of the cut.

**Example:** a line of 60 mm broken in the middle becomes two lines of 30 mm.

## Split

**What it does:** cuts a body in two with a surface.

**When you need it:** a part is too large for the printer.

**Steps:**

1. Put a flat shape, such as a [Rectangle](draw-lines.md#rectangle), through the part. It must be larger than the part.
2. Click Split and click the part.
3. Click the flat shape and press Enter.

**Example:** a large upright circle through the middle of a 60 × 40 × 20 box gives two halves of 24000. To draw upright, use [Set](working-plane.md#set).

**Watch out:** only a surface can cut a solid. A line can divide a flat shape.

## Fillet

**What it does:** rounds edges.

**When you need it:** sharp edges, or softer corners on an imported part.

**Steps:** click Fillet, type the Radius in the panel, click the edges and press Enter.

**Example:** two upright edges of the imported [bracket](../examples/imported-part.md) with Radius `5`.

## Chamfer

**What it does:** cuts edges off at a slant.

**When you need it:** a part must slide into another.

**Steps:** click Chamfer, type the Length in the panel, click the edges and press Enter.

**Example:** Length `2` around the end of a pin.

## Shell

**What it does:** hollows out a body.

**When you need it:** trays, covers and boxes.

**Steps:** click Shell, type the Thickness in the panel, and click the part. Click the face that must be open and press Enter.

**Example:** a box of 60 × 40 × 20 with Thickness `2` and an open top becomes a tray.

## Sew

**What it does:** joins loose surfaces that touch into one skin. If the skin is closed, you get a solid.

**When you need it:** an IGES file arrives as loose faces.

**Steps:** click Sew, select all the faces and press Enter. You can drag a box around them with the mouse.

**Example:** the 6 loose faces of an imported box become one solid with a volume of 48000.

## Simplify

**What it does:** removes lines that divide one flat face into pieces.

**When you need it:** after [Join](boolean.md#join), when you still see the seam between two parts.

**Steps:** click Simplify and click the part.

**Example:** two boxes joined side by side lose the line between them.

## Explode

**What it does:** takes an object apart, one level at a time.

**When you need it:** you need only one side of a body, or one line of an outline.

**Steps:** click Explode, click the part and press Enter.

**Example:** a [compound](converter.md#to-compound) becomes separate parts again. A solid box first becomes a closed skin. Explode the skin to get its faces.
