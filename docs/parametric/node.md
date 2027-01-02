# Parametric: Node

These tools move, copy, paint or delete a whole part. "Node" is the app's word for one line in the Items list.

Move, Rotate, Mirror and Array work as in the Basic tab. Their pages have more examples: [Move and copy](../basic/move-and-copy.md).

On a parametric part, Move, Rotate and Mirror without Clone add a step called Transform to the [list of steps](feature-list.md). You can change its numbers there later.

## Move

**What it does:** puts a part somewhere else. The steps of the part are kept.

**When you need it:** two parts must fit together.

**Steps:**

1. Click Move, click the part and press Enter.
2. Click a point to hold the part by, such as a corner.
3. Move the pointer, type the distance and press Enter.

Tick Clone to leave the original and move a copy.

**Example:** with Clone ticked and a distance of `80`, a second box stands 80 mm further.

## Rotate

**What it does:** turns a part around a point.

**When you need it:** a part lies flat and must stand, or must sit at an angle.

**Steps:** click Rotate, click the part and press Enter. Click the center to turn around, click a second point for the start direction, and type the angle.

**Example:** type `90` for a quarter turn.

## Mirror

**What it does:** flips a part, or adds a flipped copy with Clone ticked.

**When you need it:** you need a left and a right version.

**Steps:** click Mirror in the group Node, click the part and press Enter. Then click two points on the mirror line.

**Example:** a left bracket with Clone ticked gives you the right bracket.

To keep the part and add its mirror image to it, use [Mirror in Features](features.md#mirror).

## Detach

**What it does:** makes a linked copy independent.

**When you need it:** a copy made with Clone follows the original. When you change the original, the copy changes too. Detach breaks this link.

**Steps:**

1. Click Detach.
2. Click the copy.

**Example:** clone a box, detach the copy, and then change the Length of the original. The copy keeps its old length and has its own list of steps.

Detach works only on linked copies.

## Delete Node

**What it does:** removes a complete part from the drawing.

**When you need it:** you have a part with no further use, such as a test piece.

**Steps and example:** see [Delete Node](../basic/delete-and-paint.md#delete-node) in the Basic tab. It is the same tool.

## Paint Bucket

**What it does:** gives a whole part a colour.

**When you need it:** to tell parts apart, or for a nicer picture.

**Steps and example:** see [Paint Bucket](../basic/delete-and-paint.md#paint-bucket) in the Basic tab. It is the same tool.

## Array

**What it does:** makes many copies in a row, a circle, along a curve or in a grid.

**When you need it:** the same part is needed many times as separate parts. For copies that belong to one body, use [Linear pattern](features.md#linear-pattern).

**Steps and example:** see [Array](../basic/move-and-copy.md#array) in the Basic tab. It is the same tool.
