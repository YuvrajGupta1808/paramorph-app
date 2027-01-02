# Files: save, open, import, export

Save your work as a `.cd` file, and export a `.step` file for everybody else. Do both for every finished part.

| You want to | Use | Result |
| --- | --- | --- |
| Go on later in this browser | Save Document | The drawing appears under Recent Projects |
| Keep a safe copy, or move to another computer | Save To File | A `.cd` file with all steps |
| Send the part to a factory | Export | A `.step` file with the shape only |
| Use a part from somebody else | Import | The part in your drawing |

**Watch out:** there are five ways to lose work.

- The app never saves by itself. Press Ctrl+S often.
- Save Document keeps the drawing **inside this browser only**. If you clear the browser data, it is gone. Use Save To File for anything that matters.
- When you close a drawing, the app always asks "Do you want to save the changes to undefined 1?", with the name of your drawing. **Cancel closes it without saving.** Click OK to save.
- The `×` on a card under Recent Projects deletes the saved drawing itself, after one question. It does not only tidy the list.
- A `.cd` file belongs to the drawing it was saved from. If you open an older `.cd` file and click Save Document, it replaces the newer drawing in this browser. Before you open an old file, save the newer drawing with Save To File.

## New Document

Starts an empty drawing. Click New Document on the home page, or the `+` beside the drawing tabs. The drawing is called "undefined 1". This odd name is a fault in the app. Select the top line under Items and type a better name under Properties.

## Save Document

1. Click Save Document in the title bar, or press Ctrl+S.
2. Wait for the message "Document saved".

To open it again, click it on the home page under Recent Projects.

## Save To File

1. Click Save To File in the title bar.
2. Your browser downloads a file such as `undefined 1.cd`.

This file keeps every step, so you can still change sizes later.

## Open Document

1. Click Open Document on the home page, or press Ctrl+O.
2. Choose a `.cd` file.

You can also drag the file from your computer onto the drawing. A file made with an older version of the app may be refused.

## Undo and Redo

Undo takes back your last change. Redo brings it back. Use the two arrows in the title bar, or Ctrl+Z and Ctrl+Y. Undo does not remove measurements, see [Measure](../basic/measure.md).

## Import

**What it does:** puts a part from a file into the open drawing.

**When you need it:** a customer or supplier sends you a part.

**Steps:**

1. Open the tab Parametric or Basic and go to the group Import/Export at the right end of the toolbar.
2. Click Import and choose the file. You can also drag the file onto the drawing.
3. Click Fit Content to see it.

**Example:** we exported a 60 × 40 × 20 mm box and imported the file again. Measure, Select shows a volume of 48000, which is 60 × 40 × 20.

**Watch out:**

- The part arrives in a folder with the file's name. A part keeps the name that is in its file. Only files exported by this app arrive with the part name "Open CASCADE STEP translator", because Export does not write the name of the part into the file. Give such a part a better name under Properties.
- It has no list of steps, so use the tools of the Basic tab on it.
- It can be dark grey. Use Paint Bucket to change that.
- An IGES file arrives as loose faces: our box came in as 6. [Sew](../basic/edit-shapes.md#sew) makes one solid of them again. Or ask for a STEP file.
- A damaged file gives the message "Unsupported file type", even when the type is right.

## Export

**What it does:** saves a part as a file for other programs.

**When you need it:** the part is finished and goes to a factory, a 3D printer or a colleague.

**Steps:**

1. Give the part a good name under Properties. The file gets this name.
2. In the group Import/Export, click Export.
3. Choose the Format.
4. Click the part, then press Enter. Your browser downloads the file.

Hold Shift and click to choose more than one part. The option Merge is ticked at the start. With it, the chosen parts go into one file with the name of the first part. Without it, they come as one `.zip` with a file for each part.

![The Export panel with the format .step and the bracket selected](../images/export.png)

| Format | Use it for |
| --- | --- |
| `.step` | Factories and other CAD apps. The best choice in most cases |
| `.iges` | Older CAD apps that cannot open STEP |
| `.brep` | Programs that use the same 3D engine (OpenCascade) |
| `.stl`, `.stl binary` | 3D printing. Curves become many small flat triangles |
| `.ply`, `.ply binary`, `.obj` | Pictures and animation. This app cannot open them again |

**Example:** the finished [bracket](../examples/bracket.md) exported as `.step` and imported again has the same volume, 20931.86.

**Watch out:** the file gets the name of the part, but the name inside the file is lost. A factory sees "Open CASCADE STEP translator" there.
