# Example: a phone stand

You draw a phone stand from the side with ten lines and pull it to its full width. Do the [bracket](bracket.md) first: this page does not explain every click again.

![The finished phone stand](../images/stand-3.png)

The stand is 90 mm deep, 90 mm high and 70 mm wide. A phone leans against the slanted wall. The front lip stops it from sliding, and the cable goes through a hole in the lip.

## 1. Draw the side view

1. Start a new drawing and open the tab Parametric.
2. Click New Sketch and click the **red** plane. You now look at the stand from the side.
3. Zoom in until about 100 mm fits on the screen.
4. Click Line and click the origin.
5. Draw the lines in this table. For each one, move the pointer in the direction, type the number and press Enter.

| Line | Pointer | Type | It is |
| --- | --- | --- | --- |
| 1 | Right | `90` | The bottom |
| 2 | Up | `18` | The front of the lip |
| 3 | Left | `6` | The top of the lip |
| 4 | Down | `12` | The back of the lip |
| 5 | Left | `28` | Where the phone stands |
| 6 | Up and left | `26,84` | The slanted wall, front |
| 7 | Left | `6` | The top of the wall |
| 8 | Down and right | `26,84` | The slanted wall, back |
| 9 | Left | `50` | The top of the base |
| 10 | | Click the start point | The back of the base |

![The side view of the stand](../images/stand-1.png)

6. Press Esc to stop the tool, then click Exit Sketch.

If line 10 does not close the outline, press Undo and check that the pointer was on the right side for every line.

## 2. Pull it to full width

1. Click Fit Content.
2. Click Extrude and click inside the outline.
3. Move the mouse a little, type `70` and press Enter.
4. Press Enter again.

![The stand, 70 mm wide](../images/stand-2.png)

Volume: 78120.

## 3. Make the hole for the cable

1. Turn the view until you see the front of the lip.
2. Click Hole and click the front face of the lip.
3. In the panel, type `8` in Diameter and `10` in Depth.
4. Click a place halfway along the lip and about 11 mm above the bottom. That is a little above the middle of its height. Press Enter.

The lip is only 6 mm thick, so this hole goes through it but not into the slanted wall.

Volume: 77818.41. If yours is smaller, the hole is too low and also cuts into the base. Press Undo and make the hole again, a little higher.

## 4. Round the front edge

1. Click Fillet.
2. Click the upper front edge of the lip.
3. Type `2` in the field Radius and press Enter twice.

Volume: 77758.32.

**Watch out:** we once clicked both upper edges of the lip at the same time and got the message "Fillet Error: RuntimeError: Aborted". Nothing was lost. Round one edge at a time.

## 5. Save and export

1. Select the stand and give it the name `Phone stand` under Properties.
2. Click Save To File.
3. Click Export, choose `.step`, click the stand and press Enter.

We imported `Phone stand.step` again, and the volume was the same: 77758.32.

## Make it fit another phone

Open the step Extrude in the [list of steps](../parametric/feature-list.md) and change Depth from 70 to another width. For a thicker phone, open the sketch with [Edit Sketch](../parametric/sketch.md#edit-sketch) and change the 28 mm behind the lip.

Next: [change a part from a customer](imported-part.md).
