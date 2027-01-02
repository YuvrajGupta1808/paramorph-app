# Example: change a part from a customer

A customer sends a STEP file and wants one more hole and two round corners. You do this in the tab Basic, because a STEP file has no list of steps.

![The result: the bracket with a third hole and round corners](../images/import-3.png)

Use the file `Bracket.step` from the [bracket example](bracket.md) as the customer's file.

## 1. Open the file

1. Start a new drawing and click the tab Basic.
2. Click [Toggle](../basic/working-plane.md#toggle) in the group Working Plane, to switch the automatic plane off.
3. Drag `Bracket.step` from your computer onto the drawing. Or click Import in the group Import/Export.
4. Click Fit Content.

The part is dark grey and is called "Open CASCADE STEP translator". Both are normal. The file was exported by this app, which does not write the name of the part into it.

Volume: 20931.86.

## 2. Make a tool for the hole

There is no Hole tool in Basic. You make a cylinder and cut it out.

1. Open the triangle under Box and click Cylinder.
2. Move the pointer over the drawing, type `#30,20,-5` and press Enter. This is the center, 5 mm below the plate.
3. Move the pointer to an **empty place**, type the radius `4` and press Enter.
4. Move the pointer up, type `20` and press Enter.

![The cylinder stands in the plate](../images/import-1.png)

The cylinder sticks out below and above the plate. That is what you want.

## 3. Cut the hole

1. Click Cut in the group Boolean.
2. Click the bracket. This is the part to keep.
3. Click the cylinder. This is the part to cut away with.
4. Press Enter.

Volume: 20680.53. The hole is 8 mm wide.

## 4. Round two corners

1. Click Fillet.
2. In the panel, type `5` in the field Radius.
3. Click the two upright edges at the free end of the plate.
4. Press Enter.

![Two edges chosen for Fillet](../images/import-2.png)

Volume: 20626.88.

## 5. Send it back

1. Select the part and give it a new name, such as `Bracket with 3 holes`.
2. Click Export, choose `.step`, click the part and press Enter.

We imported the new file again, and the volume was the same: 20626.88.

## Limits of this way

This change is fixed. To move the hole later, you go back to the customer's first file and do it again. If they want many versions, build the part once in Parametric.
