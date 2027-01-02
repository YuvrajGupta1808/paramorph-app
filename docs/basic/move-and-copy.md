# Basic: Move and copy

These tools are in the group Modify of the tab Basic.

The option **Clone** is in the first three. Ticked, it leaves the original where it is and makes a copy. The copy is linked: when the original changes, the copy changes too. To break this link, use [Detach](../parametric/node.md#detach).

## Move

**What it does:** puts parts somewhere else.

**When you need it:** two parts must fit together, or a tool must be in the right place before a [Cut](boolean.md#cut).

**Steps:**

1. Click Move, click the part and press Enter.
2. Click a point to hold the part by, such as a corner.
3. Move the pointer, type the distance and press Enter. Or click the new place.

**Example:** hold a box by its corner, point along the red line and type `30`.

## Rotate

**What it does:** turns parts.

**When you need it:** a part lies down and must stand, or must be at an angle.

**Steps:**

1. Click Rotate, click the part and press Enter.
2. Click the center to turn around.
3. Click a second point for the start direction.
4. Type the angle and press Enter.

**Example:** `90` for a quarter turn.

## Mirror

**What it does:** flips parts as in a mirror.

**When you need it:** a left and a right version of the same part.

**Steps:**

1. Click Mirror and tick Clone to keep the original.
2. Click the part and press Enter.
3. Click two points on the mirror line.

**Example:** a left bracket becomes a pair.

## Array

**What it does:** makes many copies with equal distances.

**When you need it:** rows of pins, steps of a ladder, holes in a circle.

**Steps:**

1. Click Array and choose the Pattern Type.
2. Type the Count in the panel.
3. Click the part and press Enter.
4. Follow the status bar, as in this table.

| Pattern Type | After step 3 |
| --- | --- |
| Linear | Click the start, move the pointer, type the distance to the next copy |
| Circular | Click the center, then the start, and type the angle between two copies |
| Along Curve | Click the curve |
| Rectangular | Click four points: the start and one for each direction, upward too |

![A cube repeated three times in a row](../images/array.png)

**Example:** a 20 mm cube with Linear, Count `3` and a distance of `30` gives three cubes with 10 mm of air between them.

**Watch out:**

- For Circular, the angle is from one copy to the next. For 6 copies in a full circle type `60`. Typing `360` makes no copies that you can see.
- For Rectangular, the fourth point is needed even when Number Z is 1.
- Along Curve with Count 5 gave 5 copies and the original, so 6 parts.
- With Group ticked, the message "Linked instances and the bodies they read cannot be grouped" appears. The copies are made anyway.
