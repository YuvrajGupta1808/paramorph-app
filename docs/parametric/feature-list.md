# Parametric: the list of steps

Select a parametric part and look under Properties, Features. There you see every step that made it, from first to last. This list is the reason to work in Parametric.

![The menu of a step: Rename, Reselect, Suppress, Suppress by variable, Delete](../images/feature-menu.png)

## Change a size

1. Select the part.
2. Under Features, click the arrow at the right of a step to open it.
3. Type a new number and press Enter.

**Example:** open the step Box and change Length from 60 to 90. The hole and the rounded edge are made again on the longer box.

![The same part with Length 60 and with Length 90](../images/change-length.png)

"Used by" shows which later steps need this one. Click a name to go there.

## The menu of a step

Move the pointer over a step and click the three dots at its right.

| Choice | What it does | When you need it |
| --- | --- | --- |
| Rename | Gives the step a name, such as "Screw holes" | The list gets long |
| Reselect | Lets you click other edges or faces for this step | The round is on the wrong edge |
| Suppress | Switches the step off without deleting it | To see the part without the holes |
| Suppress by variable… | Lets a [variable](variables.md) switch the step on and off | One drawing for two versions of a product |
| Delete | Removes the step | You do not want it any more |

To switch a suppressed step on again, open the same menu and choose Unsuppress.

**Example for Suppress by variable:** make a variable `plain` of the type Unitless with the value `1`. Choose Suppress by variable… in the menu of Fillet, type `plain`, tick "Suppress when the variable is non-zero" and click Confirm. The edge is sharp again.

## The rollback bar

This is the thin line between the steps. Click below a step, and the app shows the part as it was after that step. Later steps turn grey. Click the line at the bottom to get everything back.

![The blue rollback bar under Fillet. The Hole below it is grey and is gone from the part](../images/rollback.png)

**When you need it:** to see how a part was made, or to add a step in the middle.

**Watch out:** you should be able to drag a step to another place in the list. In our four tries nothing moved. Delete the step and make it again at the right place, with the rollback bar there.
