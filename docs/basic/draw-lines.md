# Basic: Draw lines

These tools draw lines and flat shapes straight into the 3D drawing. They are in the group Sketch of the tab Basic.

![Flat shapes: a rectangle, a circle, straight lines and a curve](../images/basic-lines.png)

Before you start:

- Turn Toggle off. Click [Toggle](working-plane.md#toggle) in the group Working Plane. Then everything you draw lies on the floor. With Toggle on, the app guesses the surface from the place of the pointer, and it can guess wrong.
- Points can be typed. `#0,0,0` is the origin. See [Type exact sizes](../start/view-and-select.md#type-exact-sizes).
- Face is ticked in most panels. The shape is then a flat surface. Without the tick, it is only an outline.

For a part that you want to change later, use a [sketch](../parametric/sketch.md) in the tab Parametric.

## Line

**What it does:** draws straight lines.

**When you need it:** an edge, a middle line or a path.

**Steps:** click Line, click the start, move the pointer, type the length and press Enter. With Connected ticked, the next line starts where this one ends. Press Esc to stop.

**Example:** start at `#0,0,0`, move along the red line and type `60`.

## Rectangle

**What it does:** draws a rectangle.

**When you need it:** the base of a plate or a frame.

**Steps:** click Rectangle, click the first corner, move the pointer, type `60,40` and press Enter. With Center Rectangle ticked, the first click is the middle.

**Example:** `60,40` and then [Extrude](draw-solids.md#extrude) by 5 gives a plate.

## Circle

**What it does:** draws a circle.

**When you need it:** round plates and the outline of a pipe.

**Steps:** open the triangle under Rectangle and click Circle. Click the center, move the pointer, type the radius and press Enter.

**Example:** radius `20` for a round foot of 40 mm.

## Ellipse

**What it does:** draws an oval.

**When you need it:** oval plates and signs.

**Steps:** open the triangle under Rectangle and click Ellipse. Click the center, then give the first and the second radius.

**Example:** radius `30` and `15` for an oval name plate.

## Regular Polygon

**What it does:** draws a shape with equal sides.

**When you need it:** nuts and hexagon holes.

**Steps:** open the triangle under Rectangle and click Regular Polygon. Type the Number of Sides, click the center, type the radius and press Enter.

**Example:** 6 sides with radius `10`. The corners are 10 mm from the center.

## Arc

**What it does:** draws a part of a circle around a center.

**When you need it:** you know the center and the radius.

**Steps:** click Arc, click the center, click the start and click the end.

**Example:** a quarter circle with radius 20 for a round corner.

## 2-Point Arc

**What it does:** draws an arc between two points, with a height in the middle.

**When you need it:** you know both ends and how far the line bulges.

**Steps:** open the triangle under Arc and click 2-Point Arc. Click the start, click the end, move to one side and give the height.

**Example:** two ends 60 mm apart and a height of `10` for the top of a window.

**Watch out:** do not put the height point exactly on the line between the two ends. The app then shows an error.

## 3-Point Arc

**What it does:** draws an arc through three points.

**When you need it:** you copy a curve and know three points on it.

**Steps:** open the triangle under Arc and click 3-Point Arc. Click the start, a point on the arc and the end.

**Example:** the two ends and the top of a bridge.

**Watch out:** the last point must be a click. Typing it was refused.

## Arc TTR

**What it does:** should round the corner between two lines. TTR stands for tangent, tangent, radius.

**When you need it:** we advise against it, see below.

**Steps:** open the triangle under Arc and click Arc TTR. Click both lines and type the radius.

**Example:** two lines that meet in a corner, radius `10`.

**Watch out:** this tool did not work in our three tries. It draws the long way round the circle and does not shorten the lines. Use [Fillet](edit-shapes.md#fillet) on a solid, or [Fillet](../sketch/modify.md#fillet) in a sketch.

## Point

**What it does:** places a single point.

**When you need it:** as a mark that other tools can snap to.

**Steps:** click the group name Sketch, choose Point, and click the place.

**Example:** mark the middle of a hole at `#30,20,0`.

## Pline

**What it does:** draws a chain of lines as one object. "Pline" is short for polyline.

**When you need it:** an outline with many straight sides.

**Steps:**

1. Click the group name Sketch and choose Pline.
2. Click or type each corner.
3. Click the first point again to close it. With Face ticked you get a surface.

Press Enter instead of step 3 to leave the chain open.

**Example:** `#0,0,0`, `#60,0,0`, `#60,10,0`, `#10,10,0`, `#10,40,0`, `#0,40,0` and a click on the first point give an L shape.

## Bezier

**What it does:** draws a soft curve that is pulled towards your points.

**When you need it:** free shapes.

**Steps:** click the group name Sketch and choose Bezier. Click the points and press Enter.

**Example:** four points give the S-curve in the picture above.

## Helix

**What it does:** draws a line that winds up like a spring.

**When you need it:** as a path for a spring.

**Steps:** click the group name Sketch and choose Helix. Type the Pitch, which is the distance between two turns. Click the center, give the radius, and then the height.

**Example:** Pitch `10`, radius `20` and height `40` give 4 turns. [Sweep](draw-solids.md#sweep) a small circle along it for a spring.

## Text

**What it does:** writes letters as solid shapes.

**When you need it:** a name or a number on a part.

**Steps:**

1. Click the group name Sketch and choose Text.
2. Type the words and the Height in the panel.
3. Click where the text starts, then click the direction in which it runs.
4. Move the pointer up, type the depth and press Enter.

With Place by set to Following a Path, click a curve in step 3 instead, and the letters follow it. The depth comes after that too.

**Example:** "TOP" with Height `10` and a depth of `1` gives letters that stand 1 mm high.
