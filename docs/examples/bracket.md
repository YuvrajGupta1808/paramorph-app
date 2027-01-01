# Example: a bracket

You make an L-shaped bracket with two screw holes, from an empty drawing to a STEP file. It takes about ten minutes the first time.

![The finished bracket](../images/bracket-4.png)

The sizes: a plate of 60 × 40 × 5 mm, a wall that is 5 mm thick and 45 mm high on top of it, an inner round of 5 mm, and two holes of 6 mm.

Each step gives the volume after it. To check yours, use [Measure, Select](../basic/measure.md#select) with the Type Volume.

## 1. Start

1. On the home page, click New Document.
2. If the AI Assistant panel is open, click Cancel and then its `×`.
3. Click the tab Parametric.
4. Zoom in with the mouse wheel over the point where the coloured lines cross. Stop when the three planes in the next step are easy to see.

## 2. Draw the plate

1. Click New Sketch.
2. Click the blue plane. This is the floor.
3. Zoom in until about 100 mm fits on the screen.
4. Click Rectangle.
5. Click the origin, where the red and the green line cross.
6. Move the pointer to the upper right, type `60,40` and press Enter.
7. Press Esc until the view turns back.

![The sketch with a rectangle of 60 × 40](../images/bracket-1.png)

## 3. Give it thickness

1. Click Extrude.
2. Click inside the rectangle.
3. Move the mouse a little, type `5` and press Enter.
4. Press Enter again to finish.

![The plate, 5 mm thick](../images/bracket-2.png)

Volume: 12000.

## 4. Draw the wall

1. Click New Sketch.
2. Click the top face of the plate.
3. Click Rectangle and click the corner of the plate that lies on the origin.
4. Move the pointer to the upper right, type `5,40` and press Enter.
5. Press Esc until the view turns back.

## 5. Pull the wall up

1. Click Extrude.
2. Click inside the narrow rectangle.
3. In the panel, set Operation to **Join**. This makes the wall and the plate one part.
4. Move the mouse a little over the drawing, type `45` and press Enter.
5. Press Enter again.

![The wall, 45 mm high, with Operation set to Join](../images/bracket-3.png)

Volume: 21000.

## 6. Round the inner corner

A round inner corner makes the bracket stronger.

1. Click Fillet.
2. Click the edge where the wall meets the plate.
3. In the panel, type `5` in the field Radius.
4. Press Enter.

Volume: 21214.60.

## 7. Drill two holes

1. Click Hole.
2. Click the top of the plate once. This only chooses the face.
3. In the panel, type `6` in the field Diameter. Leave Depth empty.
4. Click the two places for the holes. Ours are 45 mm from the outside of the wall, 10 mm and 30 mm from the side.
5. Press Enter.

Volume: 20931.86. The exact place of the holes does not change it.

If a hole must be at an exact place, draw two [points](../sketch/draw.md#point) in a sketch on the plate first, and click those.

## 8. Save and export

1. Click the bracket and type `Bracket` in the field Name under Properties.
2. Click Save To File in the title bar. This file keeps all the steps.
3. In the group Import/Export, click Export.
4. Set the Format to `.step`, click the bracket and press Enter.

![The Export panel](../images/export.png)

Your browser downloads `Bracket.step`. We imported this file again, and the volume was the same: 20931.86.

## 9. Change your mind

Now you see why Parametric is useful. The customer wants a thicker plate.

1. Click the bracket.
2. Under Properties, Features, open the first step Extrude.
3. Change Depth from `5` to `8` and press Enter.

The plate gets thicker, and the wall, the round and the holes are made again.

Volume: 27962.21.

Next: [a phone stand](phone-stand.md).
