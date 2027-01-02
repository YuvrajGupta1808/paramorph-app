# Basic: Tools

Click the group name Tools to find Repair Shape and Check Shape.

## Projection

**What it does:** copies a line onto a face, straight in the direction you choose.

**When you need it:** a line or a text must follow a curved surface.

**Steps:**

1. Click Projection.
2. Check the Direction in the panel. `0,0,-1` means straight down.
3. Click the line.
4. Click the face. The new line appears at once.

**Example:** a circle above a ball leaves a round line on the ball.

## Group

**What it does:** puts several parts together under one name.

**When you need it:** parts belong together, and you want to move them in one go.

**Steps:** click Group, click the first part, hold Shift and click the others, and press Enter. Give the group a name in the window and click Confirm.

**Example:** four table legs in a group "Legs".

**Watch out:** linked copies cannot be in a group. Use [Detach](../parametric/node.md#detach) on them first.

## Section

**What it does:** draws the line where two shapes cut through each other.

**When you need it:** to see or measure the inside of a part at one place.

**Steps:** click Section in the group Tools, click the part, then click the surface that goes through it.

**Example:** an upright rectangle through a tray gives the outline of its wall.

## Offset

**What it does:** draws an outline again, a little smaller or larger.

**When you need it:** the inner edge of a frame, or a gap around a part.

**Steps:** click Offset and click the outline or face. Move the pointer to the side where the new outline must be, then type the distance and press Enter.

**Example:** a 60 × 40 rectangle, the pointer outside it and `5` give a 70 × 50 outline with round outer corners. To keep the corners sharp, set Join Type to Intersection in the panel before you click the outline. With the pointer inside, the new outline is 50 × 30.

## Copy Shape

**What it does:** makes a loose copy of a face or an edge of a part.

**When you need it:** you need the exact outline of a face for a second part.

**Steps:** click Copy Shape, click the face or edge and press Enter.

**Example:** copy the top face of a box and extrude it by 2. You have a lid that fits exactly.

## Repair Shape

**What it does:** tries to close small gaps and errors in a shape.

**When you need it:** Check Shape reports a problem in an imported part.

**Steps:** choose Repair Shape, click the part and press Enter.

**Example:** run it on an imported part before you cut a hole in it.

We ran it on healthy shapes only, and had no broken file to test.

## Check Shape

**What it does:** checks whether a shape is healthy.

**When you need it:** before you send a part to a factory, or when a tool fails without a clear reason.

**Steps:** choose Check Shape and click the part. A window shows the result.

**Example:** a normal box has no errors.
