# Basic: Delete and paint

These tools are in the group Modify of the tab Basic. Click the group name Modify to find Paint Bucket and the brushes.

## Delete Node

**What it does:** deletes whole parts.

**When you need it:** a part is no longer needed.

**Steps:** select the part and press Delete. Or click Delete Node, click the part and press Enter.

**Example:** remove the cylinder you used for a test. Undo brings it back.

## Remove Shapes

**What it does:** removes a single face or edge and leaves the gap open.

**When you need it:** to look inside a part, or to replace a bad face in an imported part.

**Steps:** click Remove Shapes, click the part, click the face and press Enter.

**Example:** without its top face, a box is an open carton without wall thickness.

**Watch out:** the part is no longer a closed solid, so its volume has no meaning. To remove a hole or a round and keep the part whole, use Remove Feature.

## Remove Feature

**What it does:** removes a hole, a round or another detail and closes the gap.

**When you need it:** an imported part has a hole that you do not want.

**Steps:** click Remove Feature, click the part, click the faces of the detail and press Enter.

**Example:** click the inside of a hole, and the plate is whole again.

## Paint Bucket

**What it does:** gives a whole part a colour and a surface.

**When you need it:** to tell parts apart, or for a nicer picture.

**Steps:**

1. Choose Paint Bucket.
2. Click the field Material in the panel. The material editor opens.
3. Click `+` and choose Blank or a ready-made surface. Then **click the new square** to choose it.
4. Change the Name and the Color, and click Confirm.
5. Click the part and press Enter. For more parts at once, hold Shift and click them before you press Enter.

![The material editor with two materials, LightGray and DeepGray](../images/material-editor.png)

**Example:** a new material with the name "Red" on the handle of a tool.

**Watch out:** parts share a material. If you change the colour of LightGray, every part with LightGray changes. Always make a new material first.

Useful fields in the editor: Opacity makes a part see-through (`1` is solid, `0.3` is like glass). Metalness and Roughness make it look like metal or plastic.

## Brush Add

**What it does:** paints single faces and not the whole part.

**When you need it:** to show which face is important.

**Steps:**

1. Choose Brush Add.
2. Click the field Material, click the square of a material and click Confirm.
3. Click the faces and press Enter.

![A light box with a dark top face](../images/brush.png)

**Example:** paint the top of a box with DeepGray to show where the glue goes.

## Brush Remove

**What it does:** takes the paint off single faces.

**When you need it:** you painted the wrong face.

**Steps:** choose Brush Remove, click the faces and press Enter.

**Example:** the dark top of the box gets the colour of the box again.

## Brush Clear

**What it does:** takes all face paint off a part.

**When you need it:** to start again.

**Steps:** choose Brush Clear, click the part and press Enter.

**Example:** a box with two painted faces is one colour again.
