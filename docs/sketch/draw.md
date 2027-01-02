# Sketch: Draw

These tools draw flat lines in an open sketch. To open one, see [New Sketch](../parametric/sketch.md#new-sketch).

![A sketch: a rectangle of 60 × 40 with one round corner, and a circle](../images/sketch-draw.png)

Three things to know first:

- Zoom in until your part fills the screen. Very short lines are refused when you are far away.
- Click the first point, or type its place in the drawing, such as `#0,0,0` for the origin. The origin is where the red and the green line cross, and Snap helps you hit it. Only Point and Text need a click.
- Type the sizes. A typed size becomes a [dimension](dimensions.md), and you can change it later.

Blue lines can still move. Black lines (almost white in the dark theme) are fixed by sizes and rules. A yellow sign or size is a rule too many. A red one is against another rule. The status bar shows how much can still move, such as "Degrees of freedom: 3". "Fully constrained" means that nothing can move by accident. A sketch does not have to be fully constrained, but it is safer.

To make a solid, the outline must be **closed**: the last line ends exactly where the first one starts.

The option Construction makes helper lines, see [Toggle Construction](other.md#toggle-construction).

## Exit Sketch

**What it does:** closes the sketch and turns the view back.

**When you need it:** the drawing is finished.

**Steps:** click Exit Sketch. Or press Esc once to stop the tool, and once more to leave.

**Example:** leave the sketch of a plate, then click [Extrude](../parametric/create.md#extrude).

## Line

**What it does:** draws straight lines, one after the other.

**When you need it:** for any outline with straight sides.

**Steps:**

1. Click Line and click the start point.
2. Move the pointer in the right direction, type the length and press Enter.
3. Repeat for each line.
4. Click the start point again to close the outline.

For a slanted line, type the sideways and the upward distance, such as `26,84`. The pointer decides left or right, up or down.

**Example:** the side view of the [phone stand](../examples/phone-stand.md) is ten lines.

## Circle

**What it does:** draws a circle.

**When you need it:** round plates, pins and holes.

**Steps:** click Circle, click the center, move the pointer, type the radius and press Enter.

**Example:** radius `8` gives a circle that is 16 mm wide.

**Watch out:** keep the pointer over an empty place while you type. Over another sketch, a typed 10 became 2.95. Check the number in the drawing.

## Ellipse

**What it does:** draws an oval.

**When you need it:** oval signs, handles and openings.

**Steps:**

1. Open the triangle under Circle and click Ellipse.
2. Click the center.
3. Click a point, or type a number, for the long half.
4. Click a point for the short half.

**Example:** long half `20`, then a click 10 mm above the center.

**Watch out:** a typed number for the short half was refused in both of our tries. Click the point, and set the size with a [Dimension](dimensions.md#dimension).

## Arc

**What it does:** draws a part of a circle.

**When you need it:** round ends and bent edges.

**Steps:** click Arc, click the center, click the start and click the end.

**Example:** a half circle at the end of two parallel lines makes a slot for a screw.

## Elliptical Arc

**What it does:** draws a part of an oval.

**When you need it:** soft curves that a circle cannot make.

**Steps:** open the triangle under Arc and click Elliptical Arc. Click the center, the long half, the short half, the start and the end.

**Example:** the curved top of a shampoo bottle, seen from the front.

## Rectangle

**What it does:** draws a rectangle.

**When you need it:** plates, frames and pockets.

**Steps:** click Rectangle, click the first corner, move the pointer, type length and width such as `60,40` and press Enter.

**Example:** start at the origin and type `60,40`. The status bar says "Fully constrained".

## Polygon

**What it does:** draws a shape with equal sides.

**When you need it:** nuts, and holes for hexagon keys.

**Steps:**

1. Open the triangle under Rectangle and click Polygon.
2. Type the Number of Sides in the panel.
3. Choose Inscribed (the corners lie on the circle) or Circumscribed (the sides touch the circle).
4. Click the center, type the radius and press Enter.

**Example:** an M6 nut is 10 mm wide from side to side. Use 6 sides, Circumscribed and radius `5`.

## Spline

**What it does:** draws a smooth curve that bends towards the points you click. Only the first and the last point lie on it.

**When you need it:** free shapes, such as the grip of a tool.

**Steps:** click Spline, click each point and press Enter.

**Example:** four points along the edge of a hand grip.

## Bezier

**What it does:** draws a smooth curve that is pulled towards the points you click, but does not pass through the middle ones.

**When you need it:** soft, even curves with few points.

**Steps:** open the triangle beside Spline and click Bezier. Click each point and press Enter.

**Example:** four points give a soft S-curve.

## Conic

**What it does:** draws one clean bend between two points.

**When you need it:** to join two lines with a bend that is fuller or flatter than an arc.

**Steps:** open the triangle beside Spline and click Conic. Click the start, the end, the corner that pulls the curve, and then how close the curve comes to this corner.

**Example:** the edge between the screen and the side of a phone.

## Point

**What it does:** places a point. A point makes no material.

**When you need it:** to mark the center of a [Hole](../parametric/features.md#hole).

**Steps:** click Point and click each place. Press Esc when you are done.

**Example:** two points on top of a box, used as centers for two holes of 6 mm.

## Text

**What it does:** writes letters as outlines.

**When you need it:** a name or a part number in the product.

**Steps:**

1. Click Text and type your words in the panel.
2. Click where the text starts.
3. Click the top of the letters. This sets their height.

**Example:** to engrave a letter T in a plate, write `T`, leave the sketch and click Extrude. Zoom in and click inside the letter. Choose Operation Cut, tick Opposite Direction, type Depth `1` and press Enter twice.

**Watch out:** each letter is an outline of its own, so engrave them one at a time. A click next to the letter picks the whole face.
