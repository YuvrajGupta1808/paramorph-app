# Sketch: Modify

These tools change lines that are already in the sketch.

## Fillet

**What it does:** rounds a corner of the outline.

**When you need it:** a plate with round corners.

**Steps:** click Fillet and type the Radius in the panel. Click both lines of the corner and press Esc.

**Example:** the upper right corner of a 60 × 40 rectangle gets a radius of 10, as in the [picture of a sketch](draw.md).

**Watch out:** do not use it on the corner that lies on the origin. The whole sketch then moves by the radius. Round that corner later with [Fillet in Features](../parametric/features.md#fillet).

## Chamfer

**What it does:** cuts a corner of the outline off at a slant.

**When you need it:** a plate with slanted corners.

**Steps:** open the triangle under Fillet and click Chamfer. Type the length in the panel, click both lines of the corner and press Esc.

**Example:** cut 5 mm off a corner, so that everybody sees which way round the plate goes in.

**Watch out:** the corner on the origin has the same fault as with Fillet.

## Offset

**What it does:** draws the same outline again, a little larger or smaller.

**When you need it:** the wall of a box, or a gap around a part.

**Steps:**

1. Click Offset.
2. Click every line of the outline.
3. Type the Distance in the panel. The red line shows where the new outline will be. If it is on the wrong side, put a minus in front of the number.
4. Press Enter twice.

![Offset of a rectangle by 5 mm. The new outline is red](../images/sketch-offset.png)

**Example:** a 60 × 40 rectangle with Distance `5` gets a 70 × 50 rectangle around it. Extrude the space between the two by `5`, and you have a frame with a volume of 5500.

## Trim

**What it does:** cuts away the piece of a line that sticks out.

**When you need it:** lines cross and you want only a part of them.

**Steps:** click Trim, click the piece that must go, and press Esc.

**Example:** draw a circle over the end of a rectangle and trim the inner pieces. The rectangle now has a round end.

## Extend

**What it does:** makes a line longer until it meets another line.

**When you need it:** a line ends too early.

**Steps:** click Extend, click the line near its short end, then click the line it must reach. Press Esc when you are done.

**Example:** close the gap in an outline.

**Watch out:** with Modify boundary ticked, the second line is cut to fit too. Remove the tick if it must stay as it is.

## Break

**What it does:** cuts one line into two. Nothing disappears.

**When you need it:** two halves of a line need different sizes.

**Steps:** click Break and click the line at the place of the cut. A circle needs a second click. Press Esc when you are done.

**Example:** break the long side of a plate where a step begins.

## Mirror

**What it does:** draws the mirror image of lines.

**When you need it:** the outline is the same on both sides.

**Steps:**

1. Draw half of the outline and a line in the middle.
2. Click Mirror and click the middle line.
3. Click each line that must be mirrored.
4. Press Esc.

**Example:** draw the left half of a vase and mirror it.

## Transform

**What it does:** moves, turns or resizes lines with handles.

**When you need it:** a shape sits in the wrong place.

**Steps:**

1. Click Transform and click the lines.
2. Drag an arrow or the small square to move, the round knob to turn, or the triangle to make the lines larger or smaller. You can type a number in the small box.
3. Click the green check.

**Example:** move a circle `10` to the right.

## Array

**What it does:** repeats a shape in a row, a circle or along a curve.

**When you need it:** many equal holes.

**Steps:**

1. Click the shape, then click Array.
2. Choose the Pattern Type in the panel.
3. Double-click the small numbers in the drawing to change the distance or the count.
4. Press Enter.

![A circle repeated three times around the origin](../images/sketch-array.png)

| Pattern Type | Result | It starts with |
| --- | --- | --- |
| Linear | A row | 3 copies, 60 mm apart |
| Circular | A circle around the origin | 3 copies over 360° |
| Along Curve | Along a line or curve. Click the curve first, then the shape | 3 copies, 20 mm apart |

**Example:** one screw hole with Circular and a count of 4 gives the holes of a round flange.

**Watch out:** click the shape itself and not the small sign of a constraint on it. Otherwise nothing appears.
