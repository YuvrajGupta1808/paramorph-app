# Parametric: Create

These tools make a new body or add to one. Extrude is the one you will use most.

## The option Operation

Most tools on this page have the option Operation. It decides what happens to the part that is already there.

| Operation | Result |
| --- | --- |
| New Body | A separate part |
| Join | The new shape is added to the part |
| Cut | The new shape is cut out of the part |
| Intersect | Only the space that both share is left |

## Plane

**What it does:** makes an extra flat surface to draw on. It is a helper and not part of the product.

**When you need it:** you want to sketch where there is no face, for example 30 mm above a plate.

**Steps:**

1. Click Plane.
2. Choose the Plane type.
3. Click what the status bar asks for.
4. Type the distance or angle in the panel, then press Enter twice.

| Plane type | Click | The plane is |
| --- | --- | --- |
| Offset | A face | Parallel to the face, at a distance |
| Plane point | A face, then a corner | Parallel to the face, through the corner |
| Line angle | An edge, then a face | Through the edge, turned by an angle |
| Point normal | An edge, then a corner | Square to the edge, through the corner |
| Three point | Three corners | Through all three |
| Mid plane | Two faces | In the middle between them |
| Curve point | An edge, then a corner | Square to the edge at that corner |

**Example:** on a box, choose Offset, click the top face, type Distance `30` and press Enter twice. Now New Sketch accepts this plane.

## Box

**What it does:** makes a block.

**When you need it:** the part starts as a simple block and needs no sketch.

**Steps:**

1. Click Box.
2. Click the first corner.
3. Move the pointer, type length and width such as `60,40` and press Enter.
4. Move the pointer up, type the height and press Enter.

**Example:** `60,40` and then `20` gives a block with a volume of 48000.

## Cylinder

**What it does:** makes a round bar.

**When you need it:** pins, feet, round posts. With Operation Cut it makes a round hole.

**Steps:**

1. Open the triangle under Box and click Cylinder.
2. Click the center.
3. Move the pointer, type the radius and press Enter.
4. Move up, type the height and press Enter.

**Example:** radius `15` and height `30` give a volume of 21205.75.

## Sphere

**What it does:** makes a ball.

**When you need it:** knobs and round ends.

**Steps:** open the triangle under Box, click Sphere, click the center, type the radius and press Enter.

**Example:** radius `15` gives a volume of 14137.17.

## Cone

**What it does:** makes a cone. With a Top radius it has a flat top, like a cup upside down.

**When you need it:** tapered feet and funnels.

**Steps:**

1. Open the triangle under Box and click Cone.
2. Click the center, type the radius and press Enter.
3. Move up, type the height and press Enter.

**Example:** radius `15` and height `30` give a volume of 7068.58.

## Extrude

**What it does:** pulls a closed sketch into a solid.

**When you need it:** for almost every part. It turns an outline into a plate, a rib or a cut-out.

**Steps:**

1. Click Extrude.
2. Click inside the outline of the sketch.
3. Move the mouse a little over the drawing, type the depth and press Enter.
4. Choose the Operation if the shape must join or cut a part.
5. Press Enter, or click the green check.

![Extrude with a depth of 5 mm](../images/bracket-2.png)

The option End condition decides how far it goes:

- Blind: as far as the number you type.
- Through all: through the whole part. Use it with Cut.
- Up to face: until it reaches a face you click.
- Up to vertex: until it reaches a corner you click. We did not try this one.

More options: Symmetric pulls the full depth to both sides, so `5` gives 10 mm in total. Start Offset starts at a distance from the sketch. Draft angle makes the sides slope.

**Example:** a sketch of 60 × 40 with a depth of `5` gives a plate with a volume of 12000.

**Watch out:** if Cut with Through all removes nothing, the arrow points away from the part. Tick Opposite Direction.

## Revolve

**What it does:** spins a sketch around a line.

**When you need it:** round parts such as knobs, bottles, wheels and bushes.

**Steps:**

1. Draw half of the outline, and a line for the middle.
2. Click Revolve.
3. Click inside the outline.
4. Click the middle line. The part is made at once.

**Example:** a rectangle 5 mm wide, turned 360° around a line next to it, becomes a ring. Use a smaller Angle, such as `180`, for half a ring.

## Loft

**What it does:** makes a smooth body from one outline to another.

**When you need it:** the shape changes along the way, such as a square bottom that becomes a round top.

**Steps:**

1. Draw two or more closed sketches at different heights. Use Specify Plane Offset in [New Sketch](sketch.md#new-sketch).
2. Click Loft.
3. Click inside each outline, in order from bottom to top.
4. Press Enter.

**Example:** a large square on the floor and a small square 30 mm higher make a foot for a lamp.

## Sweep

**What it does:** pulls an outline along a path.

**When you need it:** handles, pipes and wires.

**Steps:**

1. Draw the path in one sketch.
2. Draw the outline in a second sketch, square to the start of the path.
3. Click Sweep and click the outline.
4. Click every line of the path, one after the other.
5. Press Enter.

**Example:** a circle with radius 3 pulled along a U-shaped path becomes a drawer handle.

## Thicken

**What it does:** gives a face thickness and makes it a body of its own.

**When you need it:** you want a cover or a pad that fits exactly on a face.

**Steps:**

1. Click Thicken and click the face.
2. Type the Thickness in the panel.
3. Press Enter twice.

**Example:** the 60 × 40 top of a box with Thickness `5` gives a new plate with a volume of 12000.

## Rib

**What it does:** makes a thin support wall from a single sketch line.

**When you need it:** to make a corner stronger with little material.

**Steps:**

1. Draw one slanted line between two walls in a sketch.
2. Click Rib and click the line.
3. Type the Thickness in the panel.
4. Press Enter twice.

**Example:** a line from the upright wall of a bracket down to its plate, with Thickness `4`, becomes a triangle that keeps the wall from bending.

## Helix

**What it does:** draws a line that winds up like a spring. It is a line and not a solid.

**When you need it:** as the path for a [Sweep](#sweep), for a spring or a thread.

**Steps:**

1. Click Helix and type the Pitch in the panel. This is the distance between two turns.
2. Click the center.
3. Move the pointer, type the radius and press Enter.
4. Move up, type the length and press Enter.

**Example:** radius `10`, length `40` and Pitch `10` give a line with 4 turns.
