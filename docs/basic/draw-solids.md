# Basic: Draw solids

These tools make solid bodies. They are in the group Sketch of the tab Basic.

![A box, a cylinder, a cone, a ball and a pyramid](../images/basic-solids.png)

Turn [Toggle](working-plane.md#toggle) off first, so that everything stands on the floor. As long as you have not edited a box or cylinder with another tool, you can still change its sizes under Properties.

## Box

**What it does:** makes a block.

**When you need it:** plates, blocks, or a box-shaped tool for [Cut](boolean.md#cut).

**Steps:**

1. Click Box and click the first corner.
2. Move the pointer, type `60,40` and press Enter.
3. Move up, type `20` and press Enter.

**Example:** this box has a volume of 48000.

## Sphere

**What it does:** makes a ball.

**When you need it:** knobs and round hollows.

**Steps:** open the triangle under Box and click Sphere. Click the center, type the radius and press Enter.

**Example:** radius `20` gives a volume of 33510.32.

## Cylinder

**What it does:** makes a round bar.

**When you need it:** pins and posts. Together with [Cut](boolean.md#cut) it drills holes.

**Steps:** open the triangle under Box and click Cylinder. Click the center, type the radius and press Enter. Move up, type the height and press Enter.

**Example:** radius `20` and height `30` give a volume of 37699.11.

## Cone

**What it does:** makes a cone.

**When you need it:** pointed feet and funnels.

**Steps:** open the triangle under Box and click Cone. Click the center, type the radius and press Enter. Move up, type the height and press Enter.

**Example:** radius `20` and height `30` give a volume of 12566.37.

## Pyramid

**What it does:** makes a pyramid with a rectangular base.

**When you need it:** pointed tops, such as the cap of a fence post.

**Steps:** open the triangle under Box and click Pyramid. Click the first corner, type `40,40` and press Enter. Move up, type the height and press Enter.

**Example:** base `40,40` and height `30`.

**Watch out:** the shape is right, but the app shows the wrong volume. For this example it says 8000, and the right number is 16000. Work it out by hand: length × width × height ÷ 3.

## Extrude

**What it does:** pulls a flat shape into a solid.

**When you need it:** to turn a drawn outline into a plate or a post.

**Steps:** click Extrude, click the flat shape, move the pointer, type the height and press Enter. With Delete Objects ticked, the flat shape disappears afterwards.

**Example:** a rectangle of 60 × 40 pulled up by `20` has a volume of 48000.

## Loft

**What it does:** makes a body from one outline to the next.

**When you need it:** a shape that changes along its height.

**Steps:**

1. Draw two or more outlines at different heights.
2. Click Loft.
3. Tick Solid in the panel.
4. Click the outlines in order and press Enter.

**Example:** a square of 40 × 40 on the floor and one of 20 × 20 at a height of 30 give a foot with a volume of 28000. Type the first corner of the upper square as `#10,10,30`.

**Watch out:** Solid is not ticked at the start. Without it you get a hollow skin and no solid.

## Gordon Surface

**What it does:** lays a smooth skin over a net of lines. Named after a mathematician.

**When you need it:** free curved surfaces, such as a car body or a boat. Most parts never need it.

**Steps:**

1. Open the triangle beside Loft and click Gordon Surface.
2. Click at least two curves in one direction and press Enter.
3. Click at least two curves that cross them and press Enter.

**Example:** two bent lines at the ends and two lines that join them give a curved sheet. It is a surface without thickness.

## Sweep

**What it does:** pulls an outline along a path.

**When you need it:** handles, rails and springs.

**Steps:** click Sweep, click the outline and press Enter. Then click the path and press Enter.

**Example:** a circle with radius 3 along a [Helix](draw-lines.md#helix) gives a spring.

## Revolve

**What it does:** spins an outline around a line.

**When you need it:** round parts such as cups, wheels and knobs.

**Steps:** click Revolve, type the Angle in the panel, click the outline and click the line to spin around.

**Example:** a small rectangle next to a line, turned by `360`, becomes a ring.

## Pipe

**What it does:** makes a round bar along the points you click.

**When you need it:** frames, railings and cables.

**Steps:**

1. Click the group name Sketch and choose Pipe.
2. Type the Radius in the panel.
3. Click each point.
4. Click the **green check**.

**Example:** four points in a U shape with Radius `5` give a handle.

**Watch out:** only the green check keeps the pipe. Enter and Esc both throw it away.
