# The core idea

The app draws solid parts with exact sizes, in your web browser. You draw a flat shape, give it thickness, and then cut, round and drill it until it is the part you want. At the end you save a file that a factory or a 3D printer can use.

This kind of app is called CAD, short for "computer-aided design". It differs from a picture app in one way: everything has an exact size. A 60 mm plate is exactly 60 mm.

## From a flat drawing to a part

Most parts are made in the same four moves:

1. Sketch: draw the outline of the part on a flat surface, like on paper.
2. Extrude: pull the flat outline up, so it gets thickness. A rectangle becomes a plate.
3. Shape: add details: round an edge, drill a hole, hollow it out.
4. Export: save the result as a STEP file.

![A finished bracket: a plate with two holes and an upright back](../images/bracket-4.png)

This bracket is two rectangles, pulled up, with one rounded inner corner and two holes. The [bracket example](../examples/bracket.md) shows every click.

## Corners, edges, faces and solids

A box has all of these:

| Word | What it is | On a box |
| --- | --- | --- |
| Vertex | A corner point | 8 |
| Edge | A line where two surfaces meet | 12 |
| Face | A flat or curved surface | 6 |
| Solid | The whole closed body, filled with material | 1 |

Many tools ask you to click one of these. "Please select edges" means: click the lines where surfaces meet. More words are explained in [CAD words in plain English](../words.md).

## Directions and sizes

- The red line is X, the green line is Y and the blue line is Z. Z points up.
- The point where they cross is the origin. It is the point `0,0,0`.
- All lengths are in millimetres. All angles are in degrees.

## STEP files

A STEP file (`.step` or `.stp`) is the common language of CAD apps. It holds the exact shape, so almost every factory and CAD app can open it. It does not hold the steps you took to make the part. To keep those, also save the app's own file. See [Files](files.md).

## Two ways of working

The app has two main tabs, Parametric and Basic. In Parametric, the app remembers every step and you can change a size later. In Basic, you change the shape directly and the app forgets how it was made. [Parametric or Basic](parametric-or-basic.md) explains which one to pick.

## Explaining it to a customer

> "We draw your part in the browser with exact sizes. If you want it 10 mm longer next week, we change one number and the holes and rounded corners are made again for the new length. You get a STEP file that any factory can open."

This is true for parts made in the Parametric tab. It is not true for a STEP file that the customer sends, because such a file holds no steps.

## The name Chili3D

The app is built on [Chili3D](https://github.com/xiangechen/chili3d), an open-source CAD app. It still shows that name and logo.
