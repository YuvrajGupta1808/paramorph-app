# Basic: Boolean

These three tools combine bodies. "Boolean" is the technical word for adding and subtracting shapes.

![Left: two boxes that overlap. Right: after Cut](../images/boolean.png)

The option Keep Tools leaves the second part in the drawing. Without it, the second part disappears.

After these tools, the result is one plain shape. You cannot change the sizes of the old parts any more. If you may need that, use [Boolean in Parametric](../parametric/boolean.md).

The examples use two boxes of 40 × 40 × 20 that overlap in a corner of 15 × 15.

## Intersect

**What it does:** keeps only the space that both parts share.

**When you need it:** to make a shape that fits two outlines at once. Also to see whether two parts collide.

**Steps:** click Intersect, click both parts and press Enter.

**Example:** the shared corner of 15 × 15 × 20 is left, with a volume of 4500.

## Cut

**What it does:** takes the second part out of the first.

**When you need it:** holes, slots and pockets, also in imported parts.

**Steps:** click Cut, click the part to keep, click the part to cut away with, and press Enter.

**Example:** the first box loses its corner, and 27500 of the 32000 is left. In [this example](../examples/imported-part.md), a cylinder drills a hole.

**Watch out:** let the tool stick out on both sides of the part. Then it is clear that the hole goes right through.

## Join

**What it does:** makes one body of several parts.

**When you need it:** the part is built from several blocks, and the factory needs one body.

**Steps:** click Join, click the parts and press Enter.

**Example:** the two boxes become one body with a volume of 59500. [Simplify](edit-shapes.md#simplify) removes lines that are left over.
