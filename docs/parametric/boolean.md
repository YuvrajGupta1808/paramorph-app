# Parametric: Boolean

These three tools combine two bodies. The part you click first is changed. The second part is the tool.

![Left: two blocks that overlap. Right: after Cut, the second block has left a corner-shaped gap in the first](../images/boolean.png)

All examples use two boxes of 40 × 40 × 20 that overlap in a corner of 15 × 15. Each has a volume of 32000, and the shared corner has 4500.

With Remove tools ticked, the second part disappears from the drawing. It stays in the Items list, hidden, because the result needs it. You cannot move or delete it on its own.

## Fuse

**What it does:** makes one body of two.

**When you need it:** you built a part from several blocks and the factory needs one piece.

**Steps:**

1. Click Fuse.
2. Click the first part, then the second.
3. Press Enter.

**Example:** the two boxes become one body of 59500.

**Watch out:** the parts must touch or overlap. If they do not, the result can be empty, without a message. Press Undo and move the parts together.

## Cut

**What it does:** takes the shape of the second part out of the first.

**When you need it:** to make a pocket or a slot with the exact shape of something else.

**Steps:** click Cut, click the part to keep, click the part to cut away with, and press Enter.

**Example:** 27500 is left of the first box, as in the picture.

## Intersect

**What it does:** keeps only the space that both parts share.

**When you need it:** a part that is one shape from above and another from the side.

**Steps:** click Intersect, click both parts and press Enter.

**Example:** only the shared corner of 4500 is left.
