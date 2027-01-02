# Parametric: Features

These tools change a parametric body. Each one adds a step to the [list of steps](feature-list.md), so you can change the number later.

![Four blocks with, from left to right: Chamfer, Hole, Shell, Fillet](../images/features.png)

Two rules hold for the whole page:

- Type the number in the **field in the panel** at the top, not in the drawing. Numbers typed in the drawing are ignored, and Enter then uses the number in the panel. These tools are exceptions: Press Pull, Draft (a typed number changes the Angle), Linear pattern (a typed number changes the Spacing) and Circular pattern (a typed number changes the Angle). The Count must be typed in the panel.
- After you type a number in the panel, press Enter **twice**. The first Enter takes the number, the second finishes the tool. The green check works too.
- These tools do not accept a part from a STEP file. Use the [Basic tools](../basic/edit-shapes.md) for that.

All examples start from a box of 60 × 40 × 20 mm with a volume of 48000.

## Press Pull

**What it does:** pushes a face in or pulls it out.

**When you need it:** the part must get a little thicker or thinner on one side.

**Steps:**

1. Click Press Pull, or press `Q`.
2. Click the face.
3. Type the distance and press Enter. A plain number makes the part thicker. To cut into the part, put a minus in front. You can also drag the arrow.
4. Press Enter again, or click the green check, to finish.

**Example:** pull the top of the box up by `10`. The volume becomes 72000.

## Fillet

**What it does:** rounds an edge.

**When you need it:** to remove a sharp edge that could cut a hand, or to make an inner corner stronger.

**Steps:**

1. Click Fillet.
2. Click one or more edges.
3. Type the Radius in the panel.
4. Press Enter.

**Example:** one 40 mm edge with Radius `5` gives 47785.40.

**Watch out:** the radius must fit. A radius of 50 on the 20 mm high box was refused with the message "Fillet Error: RuntimeError: Aborted". If several edges fail together, round them one by one.

## Chamfer

**What it does:** cuts an edge off at a slant.

**When you need it:** to help a part slide into another one, or for a technical look.

**Steps:** open the triangle beside Fillet and click Chamfer. Click the edges, type the Length in the panel and press Enter.

**Example:** one 40 mm edge with Length `5` gives 47500.

## Modify Fillet

**What it does:** changes the radius of a rounded edge by clicking it in the drawing.

**When you need it:** you see a round that is too small and do not want to search for its step.

**Steps:** open the triangle beside Fillet and click Modify Fillet. Click the rounded face, type the new Radius in the panel and press Enter.

**Example:** from radius 5 to `8` the volume goes from 47785.40 to 47450.62.

## Modify Chamfer

**What it does:** changes the size of a slanted edge by clicking it.

**When you need it:** the same as Modify Fillet, for a chamfer.

**Steps:** open the triangle beside Fillet and click Modify Chamfer. Click the slanted face, type the new Length in the panel and press Enter.

**Example:** from 5 to `8` the volume goes from 47500 to 46720.

## Draft

**What it does:** makes upright faces lean a little.

**When you need it:** parts made in a mould. They come out of the mould only when the sides lean.

**Steps:**

1. Click Draft.
2. Click the face that keeps its size, such as the bottom or the top.
3. Click the side faces that must lean.
4. Type the Angle in the panel and press Enter.

**Example:** click the bottom of the box, then its four sides, with Angle `3`. The box becomes slightly narrower or wider at the top. Tick Opposite Direction to swap the two.

## Shell

**What it does:** hollows out a body and leaves a wall.

**When you need it:** boxes, covers, trays and housings.

**Steps:**

1. Click Shell.
2. Click the face that must be open.
3. Type the Thickness of the wall in the panel.
4. Press Enter.

Tick Shell Outward to put the wall on the outside, so that the inside keeps the old size.

**Example:** open the top with Thickness `3`. The box becomes a tray, and 16788 of the 48000 is left.

## Offset Face

**What it does:** moves one or more faces in or out by the same distance.

**When you need it:** several faces must move at once, such as both ends.

**Steps:** click Offset Face, click the faces, type the Distance in the panel and press Enter.

**Example:** one 40 × 20 end face with Distance `5` gives 52000.

## Split

**What it does:** cuts a body in two along a flat surface.

**When you need it:** the part is too large for the printer, or you need only half of it.

**Steps:**

1. Click Split and click the part.
2. Click a plane or a flat face to cut along.
3. Choose Keep side: Both sides, Normal side or Opposite side.
4. Press Enter.

**Example:** make a [Plane](create.md#plane) in the middle of the box: type Offset, the 40 × 20 end face, Distance `30`, Opposite Direction ticked. Split along it with Normal side leaves one half of 24000. With Both sides, you get two halves that stay one line in the Items list.

**Watch out:** the three coloured main planes appear too. Click your own plane where no coloured plane covers it.

## Hole

**What it does:** drills a round hole.

**When you need it:** for screws, pins and cables.

**Steps:**

1. Click Hole.
2. Click the face to drill into. This click only chooses the face.
3. Click each place where a hole must be.
4. In the panel, type the Diameter. Leave Depth empty to drill right through.
5. Press Enter.

| Type | Shape | Use |
| --- | --- | --- |
| Simple | A plain hole | Most screws |
| Counterbore | A wider flat step at the top | Hides the head of a cylinder screw |
| Countersink | A cone at the top | Makes a flat-head screw level with the surface |

To place holes exactly, first draw points in a sketch on the face, and then click those points.

**Example:** in the [bracket](../examples/bracket.md), two holes with Diameter `6` through a 5 mm plate.

**Watch out:** a hole that does not go through ends in a cone, like a real drill. Depth is measured to the tip of that cone, so the straight part is shorter than the number.

## Remove Feature

**What it does:** removes a round, a hole or another detail by clicking its faces, and closes the gap.

**When you need it:** you want one detail gone and do not know which step made it.

**Steps:** click Remove Feature, click the faces of the detail and press Enter.

**Example:** click the rounded face of the Fillet example. The volume is 48000 again.

This adds a step. It is often cleaner to [delete the step](feature-list.md) that made the detail.

## Linear pattern

**What it does:** repeats a part in a straight row.

**When you need it:** a row of pins, teeth or slots.

**Steps:**

1. Click Linear pattern and click the part.
2. Click a straight edge that runs in the right direction.
3. Type Count and Spacing in the panel.
4. Press Enter.

Tick Pattern direction 2 for rows and columns. With Merge ticked, the copies become one body with the original.

**Example:** a pin with Count `3` and Spacing `30` gives three pins, 30 mm apart.

## Circular pattern

**What it does:** repeats a part in a circle.

**When you need it:** the spokes of a wheel or the blades of a fan.

**Steps:** open the triangle beside Linear pattern and click Circular pattern. Click the part, click an edge that is the middle line, type the Count and press Enter.

**Example:** one blade with Count `6` and Angle `360` gives a fan with six blades.

## Curve pattern

**What it does:** repeats a part along a curve.

**When you need it:** posts along a bent rail.

**Steps:** open the triangle beside Linear pattern and click Curve pattern. Click the part, click the curve, type the Count and press Enter.

**Example:** a small post with Count `5` along an arc gives a round fence.

## Mirror

**What it does:** adds the mirror image of a part.

**When you need it:** the product is the same on the left and on the right. Draw one half and mirror it.

**Steps:**

1. Click Mirror in the group Features and click the part.
2. Click the plane or flat face that works as the mirror. The mirrored half appears at once.

With Merge ticked, both halves become one body.

**Example:** mirror the box at its 40 × 20 end face. The body is now 120 mm long, with a volume of 96000.
