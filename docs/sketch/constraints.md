# Sketch: Constraints

A constraint is a rule for lines, such as "these two are parallel". The app keeps the rule when you change a size.

**When you need them:** most of the time the app adds them for you while you draw. Add your own when a line moves and should not.

![A selected line with the small sign of a constraint on it](../images/sketch-free.png)

Small signs next to a line show its rules. To remove a rule, use the [Constraint List](other.md#constraint-list).

Every tool works in the same way:

1. Click the button.
2. Click the lines or points that the status bar asks for.
3. The tool stops by itself. Click the button again for the next rule. Do not press Esc now: that closes the sketch.

If the message "Constraint already exists" appears, the rule is already there and you can go on.

## Coincident

**What it does:** puts two points in the same place.

**When you need it:** an outline has a small gap and Extrude does not accept it.

**Steps:** click Coincident and click the two points.

**Example:** join the end of the last line with the start of the first.

## Fix Point

**What it does:** keeps a point where it is.

**When you need it:** everything else may move, but not this corner.

**Steps:** click Fix Point and click the point.

**Example:** fix the lower left corner of a plate before you change its length. The plate then grows to the right.

## Horizontal

**What it does:** makes a line level, parallel to the red line.

**When you need it:** a line looks level but is slightly slanted.

**Steps:** click Horizontal and click the line.

**Example:** the bottom line of an outline drawn by hand.

## Vertical

**What it does:** makes a line upright, parallel to the green line.

**When you need it:** a side wall must be exactly upright.

**Steps:** click Vertical and click the line.

**Example:** the left side of an outline drawn by hand.

## Parallel

**What it does:** makes two lines run in the same direction.

**When you need it:** the two sides of a slanted wall.

**Steps:** click Parallel and click both lines.

**Example:** the front and back of the slanted wall in a phone stand.

## Perpendicular

**What it does:** puts two lines at 90 degrees.

**When you need it:** a square corner on a slanted shape.

**Steps:** click Perpendicular and click both lines.

**Example:** the short top end of a slanted wall.

## Equal

**What it does:** makes two lines the same length, or two circles the same size.

**When you need it:** you want to change one size and have the others follow.

**Steps:** click Equal and click both.

**Example:** four screw holes of the same size. Change one, and all four change.

## Tangent

**What it does:** lets a line and a circle touch smoothly, without a corner.

**When you need it:** round ends on a straight part.

**Steps:** click Tangent, click the line and click the circle or arc.

**Example:** the two long sides of a slot and its round ends.

## Symmetric

**What it does:** makes two points mirror each other across a line.

**When you need it:** the left side must always be like the right side.

**Steps:** click Symmetric and follow the status bar: two points and the line in the middle.

**Example:** two holes at the same distance from the middle of a plate.

## Midpoint

**What it does:** puts a point in the exact middle of a line.

**When you need it:** something must sit in the center of an edge.

**Steps:** click Midpoint, click the point and click the line.

**Example:** the center of a cable hole in the middle of the bottom edge.

## Point On Entity

**What it does:** keeps a point on a line or circle. It may slide along it.

**When you need it:** a line must always end on another line.

**Steps:** click Point On Entity, click the point and click the line or circle.

**Example:** the foot of a support that always stands on the base.

## Align Horizontally

**What it does:** puts two points at the same height.

**When you need it:** two holes side by side.

**Steps:** click Align Horizontally and click both points.

**Example:** the centers of the left and the right screw hole.

## Align Vertically

**What it does:** puts two points exactly above each other.

**When you need it:** two holes one above the other.

**Steps:** click Align Vertically and click both points.

**Example:** the upper and the lower screw hole of a wall bracket.
