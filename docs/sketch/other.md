# Sketch: Other

## Constraint List

**What it does:** opens a window with all rules and sizes of the sketch.

**When you need it:** a line does not move and you do not know why, or a sign or size turns yellow or red. Yellow is a rule too many. Red is against another rule.

**Steps:**

1. Click Constraint List.
2. Move the pointer over a rule in the list. The drawing shows in green which line it belongs to.
3. To remove the rule, click the `×` at its right.

![The window Constraints with rules such as Coincident, Horizontal and Point-Line Distance](../images/constraint-list.png)

**Example:** remove the rule Horizontal from a line to slant it.

## Driving / Driven

**What it does:** switches a size between two kinds. A driving size controls the drawing. A driven size only shows the result, in brackets.

**When you need it:** you want to see a size that follows from the others.

**Steps:**

1. Click the number of the size.
2. Click Driving / Driven.

**Example:** in a slanted line with fixed width and height, the length is shown as `(87.93)`.

**Watch out:** click the number first. Otherwise you only get the message "Select a dimension to switch it between driving and driven". A driven size cannot be changed by hand.

## Project Edges

**What it does:** copies an edge of a part into the sketch. The copy is purple and follows the part.

**When you need it:** the new drawing must line up with a part that is already there.

**Steps:**

1. Click Project Edges.
2. Choose the Role: Reference is a helper line, Profile becomes part of the outline.
3. Click the edges and press Enter.

**Example:** sketch on the floor and project the top edge of a box that stands on it.

**Watch out:** the edges of the face you draw on are there already. Clicking them gives "No edges could be projected".

## Toggle External

**What it does:** switches a projected edge between Reference and Profile.

**When you need it:** you chose the wrong role in Project Edges.

**Steps:** click Toggle External, click the purple line once and press Esc. The change is made when you press Esc.

**Example:** a projected edge that should close your outline must be a Profile.

## Toggle Construction

**What it does:** turns a line into a dashed helper line, or back.

**When you need it:** you need a middle line or a guide that must not become part of the solid.

**Steps:** click Toggle Construction, click the line and press Esc.

**Example:** the diagonal of a rectangle, used to find its middle.
