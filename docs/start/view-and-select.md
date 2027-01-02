# Look around and select

Roll the mouse wheel to zoom, hold the wheel to slide the view, and hold Shift and the wheel to turn it. Click a part to select it.

## Move the view

| You want to | Do this |
| --- | --- |
| Zoom in or out | Roll the mouse wheel. The view zooms to where the pointer is |
| Slide the view | Hold the mouse wheel down and move the mouse |
| Turn the view | Hold Shift and the mouse wheel, and move the mouse |
| See everything | Click Fit Content |
| Look from the top | Click the blue ball Z at the top right |
| Look from a side | Click the red ball X or the green ball Y |

Moving the view never changes the part. You need a mouse with a wheel you can press. Another mouse style can be chosen on the home page, see [shortcuts](shortcuts.md).

## View buttons

The buttons at the right edge, from top to bottom:

- Orthographic: parallel lines stay parallel, like in a technical drawing. Good for checking sizes.
- Perspective: things further away look smaller, like in a photo.
- Fit Content: shows the whole drawing.
- Zoom In and Zoom Out.

## Display modes

Click the text at the top left of the drawing, such as "[ Solid And Wireframe ]".

![The menu with Solid, Wireframe, and Solid And Wireframe](../images/view-style.png)

- Solid: surfaces only.
- Wireframe: edges only, so you can see through the part.
- Solid And Wireframe: both. This is the best choice most of the time.

## Select

- Click a part in the drawing or its name under Items. It gets a green outline.
- In the drawing, hold Shift and click to add more parts.
- Under Items, Shift and click selects all lines from the last one you clicked to this one. On Windows and Linux, Ctrl and click adds one part. On a Mac, add parts in the drawing.
- Click an empty place to select nothing.
- While a tool runs, the status bar says what it wants: a part, a face, an edge or a point.

## Snap and Tracking

Snap makes the pointer jump to exact places, such as the end of a line or the middle of a circle. Leave it on. Click the small triangle beside Snap to choose the places.

![The list of snap places: End, Middle, Center, Perpendicular, Intersection, Tangent, On the Curve, On the surface](../images/snap.png)

Tracking shows helper lines when the pointer is in line with a point or an axis.

## Type exact sizes

Do not try to hit a size with the mouse. Click the start, move the pointer in the right direction, and type the number.

| You type | It means | Example |
| --- | --- | --- |
| `60` Enter | 60 mm in the direction of the pointer | Length of a line |
| `60,40` Enter | 60 mm by 40 mm | Size of a rectangle |
| `#0,0,0` Enter | An exact place in the drawing. Works in the Basic tab, and for the first point in a sketch | First corner at the origin |

Some tools ignore numbers typed in the drawing, such as the Parametric Fillet. For those, click the number field in the panel and type there. The rule is on the page [Features](../parametric/features.md).

**Watch out:**

- After a click, move the mouse a little over the drawing before you type. If you type at once, the app can show the error "Cannot read properties of undefined". Nothing is lost: press Esc and start the tool again.
- Use positive numbers and point in the right direction.
- Keep the pointer over an empty place while you type a radius. Over another part, the app can take a slightly different number. A typed 8 became 7.06 in our test. Check the size under Properties or with [Measure](../basic/measure.md).
- After you tick a box in the command panel, click the number field or the drawing before you type. Otherwise the number is ignored.
