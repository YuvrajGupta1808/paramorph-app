# Parametric or Basic

Use **Parametric** for every new part. Use **Basic** to change a file from somebody else, or for a quick shape you will not change again.

## The difference

In Parametric, the app keeps a list of everything you did: make a box 60 mm long, round this edge, drill that hole. Change the number in the first step, and the app repeats all later steps on the new box.

In Basic, you cut and round the part directly. The app keeps the result and forgets the steps.

![Above: a box of length 60. Below: the same box after typing 90. The hole and the rounded edge are still there](../images/change-length.png)

Here only one number changed: Length, from 60 to 90. The rounded edge and the hole were made again by themselves.

## Side by side

| | Parametric | Basic |
| --- | --- | --- |
| Remembers the steps | Yes, under Properties, Features | No |
| Change a size later | Type a new number in the step | Only on an untouched box, cylinder or similar. After Fillet, Cut and so on, make it again |
| Drawing flat shapes | In a sketch, with rules and sizes | As loose lines in space |
| Works on a STEP file from a customer | Only partly: none of the tools in the group [Features](../parametric/features.md) accepts it | Yes |
| Named sizes (variables) | Yes | No |
| Good for | Parts you design and will change | Imported parts, quick one-off shapes, repairs |

## Four common cases

- "I design a new part." Parametric.
- "The customer may want another size later." Parametric.
- "The customer sent a STEP file and wants one more hole." Basic. See [Change a part from a customer](../examples/imported-part.md).
- "I need a quick block to see how big something is." Basic.

## Same name, different tool

Fillet, Chamfer, Shell, Split, Extrude, Revolve, Loft, Sweep, Mirror, Box and more are in both tabs. They look alike but work differently:

- The Parametric tool adds a step to the list.
- The Basic tool replaces the shape.

**Watch out:** the Basic Fillet on a parametric part deletes all its steps, without a warning. Undo brings them back. Stay in the tab you started in.

The keyboard shortcuts start the **Basic** tools, even while the Parametric tab is open. Only `Q` (Press Pull) starts a Parametric tool. On a parametric part, use the buttons.
