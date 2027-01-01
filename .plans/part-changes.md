# Changing a part in plain words

- Issue: none
- Status: On hold since 2027-01-01, because the AI builds new parts before it changes STEP files
- Started: 2027-01-01

This is the app's part of the work. The order across the repos is in [Core and the first AI change](https://github.com/YuvrajGupta1808/paramorph-studio/blob/develop/.plans/core-and-ai.md).

## Goal

A person types one change to an open STEP part, such as "make the big hole 12 mm", sees the new shape over the old one with a list of what changed, and accepts or rejects it.

## Out of scope

- The preview with Accept, Adjust and Reject. It is [issue 18](https://github.com/YuvrajGupta1808/paramorph-app/issues/18) and has its own plan.
- Parts that were drawn in the app (CHG-9), and corrections by hand (CHG-6).
- The AI chat that came with Chili3D. It stays as it is.
- Moving any code from here to `paramorph-core`. The code here is under the AGPL, and core is under the MIT license.

## Approach

What exists today:

- A STEP file opens as one plain shape for each part, without history.
- The geometry engine has what the two operations need: `pushPull`, `removeFeature`, `booleanCut`, `cylinder` and `simplifyShape` (`packages/core/src/shape/shapeFactory.ts`).
- The preview with Accept, Adjust and Reject has its own plan on the branch `feature/change-preview` and is not built. It takes the part and a new shape.

### Measure and change

New folder `packages/app/src/partChange/`:

| File | Does |
| --- | --- |
| `describePart.ts` | Turns a shape into a part description |
| `findHoles.ts` | Finds the holes among the faces |
| `applyOperations.ts` | Makes the new shape from a change request |
| `partChangeWorker.ts` | Runs these three in a [worker](#the-worker) |

How each operation is made:

| Operation | Steps |
| --- | --- |
| `changeHole`, only larger | Cut a larger cylinder |
| `changeHole`, every other case | Fill the hole, then cut it with its new size at its new place |
| `setFaceDistance` | Push or pull the face that moves |

Rules:

- Each try starts from a new copy of the original, read from saved text. A shape that an earlier operation has used is never used again. The trial below shows what happens otherwise.
- A blind hole keeps the place of its floor. When the face that it opens on moves, it gets deeper or shallower by the same way, and the receipt lists that under "changed along with it". In the tables the blind hole gets 8 mm deep when the top moves up by 3, and 3 mm when it moves down by 2.
- A cylinder that cuts is exactly as long as the hole. A longer one can cut into another wall of the part.
- Afterwards the faces on one surface are merged. The merged shape is taken only when it is valid and has the same volume. Otherwise the unmerged one is taken, which is right too and only shows an extra line.
- A hole is a full circle: all inward cylinder faces with the same axis and the same diameter that also touch each other. Two holes in a line through separate walls are two holes, so a cut never runs through what is between them.
- To fill a blind hole, its wall and its floor are removed together.
- A face is movable when it is flat and every face that touches it is at a right angle to it. Rounded upright corners are fine. A face with a rounded or slanted edge is not movable.
- A face that the engine reports as part of a larger surface (`OccRectangularSurface`) is described by the surface under it.

#### The worker

A worker is a second thread in the browser, and the app can stop it. The preview's plan asks for a time limit, and the Dev Bible wants a hostile STEP file handled where it can be stopped.

- The app gives the part to the worker as BREP text, the geometry engine's own file format. The worker sends the new part back the same way.
- The worker measures the new part after reading its own text again, so what is measured is what the preview shows.
- After 30 seconds the app stops it, and the try counts as `timeLimit`.
- After the time limit, and after every error that the engine throws, the app ends the worker and starts a new one before the next try. An error inside the engine can leave it dead, although it looks like a normal failed result.
- The rest of the code sees only an interface. The tests in CI use one without a second thread, because they run in Node and not in a browser. The real worker is tried by hand in the last step.

A short trial in a temporary folder comes before core's change request is built. If the engine does not run in a worker, this plan changes first.

#### Tried

With the app at commit `f5377e4`. Each part was saved as STEP and opened again, and each change started from a new copy. All results are one valid, closed solid, and each volume agrees with the calculated one within one millionth.

The plate: 60 × 40 × 10 mm, through holes of 6, 6 and 10 mm, and a blind hole of 4 mm, 5 mm deep.

| Change | Volume, mm³ |
| --- | --- |
| None | 22,586.283 |
| Thickness 10 to 13 | 29,343.319 |
| Thickness 10 to 8 | 18,081.593 |
| Length 60 to 67 | 25,386.283 |
| Length 60 to 57 | 21,386.283 |
| Hole 10 to 12 | 22,240.708 |
| Hole 10 to 8 | 22,869.027 |
| Hole moved by 4 | 22,586.283 |

The plate with four corners rounded at 5 mm, one through hole of 10 mm and the blind hole:

| Change | Volume, mm³ |
| --- | --- |
| None | 22,937.168 |
| Top up by 3, down by 2 | 29,799.469 and 18,362.301 |
| Bottom down by 3, up by 2 | 29,837.168 and 18,337.168 |
| Blind hole 4 to 6 | 22,858.628 |

The bracket, L-shaped: base 60 × 40 × 10 mm, upright 10 mm thick and 60 mm high, a hole of 6 mm in the base and one of 10 mm in the upright:

| Change | Volume, mm³ |
| --- | --- |
| None | 42,931.858 |
| Base 10 to 13, 10 to 8 | 48,847.035 and 38,988.407 |
| Upright 10 to 13, 10 to 8 | 48,696.239 and 39,088.938 |
| Height 60 to 70, 60 to 55 | 46,931.858 and 40,931.858 |
| Length 60 to 65 | 44,931.858 |
| Hole in the upright 10 to 14 | 42,177.876 |

What went wrong in the trials, and is now a rule above:

- The end face of the rounded plate was pushed and pulled too. Only the flat strip between two rounded corners moved, which made a tab and not a longer plate: 25,037.168 mm³ instead of 25,737.168 for a length of 67 mm. The engine called it a valid solid. This face runs smoothly into the corners, so it is not movable.
- One shape was used for several changes with merging in between. Some later results were broken or had the wrong volume, such as 12,143.560 instead of 18,337.168 mm³.
- Merging broke 1 of 13 good results, the rounded plate with its top moved up.
- Without merging, the wall of a hole is two faces after "thicker".
- Filling the blind hole failed with its wall alone.

Not tried: parts from other CAD programs, and the worker.

#### Core and app together

Core's tests use descriptions written by hand, and the app's tests do not use core. So after the step "Measure", in a temporary folder, the app measures each part and change in the tables above, and core's quick check reads the result. It has to accept all of them, and has to call the three [wrong results](https://github.com/YuvrajGupta1808/paramorph-core/blob/develop/.plans/part-changes/ai-loop.md#the-quick-check) `fail`. This comes before the panel is started. Nothing from the app is copied into core.

### The panel

New files `partChangeClient.ts` (the requests), `partChangeSession.ts` (one change from start to end) in the same folder, and `packages/ui/src/partChange/partChangePanel.ts`.

- A panel "Change this part" with a text box and one button. It works on the selected part, or on the only one in the file.
- Before anything is sent, the app checks what the preview would refuse later: a part with history, a part with copies, more than one solid, more than 1,000 faces, or a place beyond ±100,000 mm. The person gets the reason, and no credit is used.
- The session keeps the shape it started with. When the part has another shape at the end, because the person changed it meanwhile, no preview opens and the panel says so.
- Under the box, before the first use and always visible: "Your words and the part's sizes go to [the AI company]. The file stays on this computer." (CHG-11) The server [sends the name](https://github.com/YuvrajGupta1808/paramorph-server/blob/develop/.plans/part-changes.md#routes), which comes from its settings. Without a name nothing can be sent. The same answer holds the anti-forgery token for the requests.
- While it runs: "Asking the AI", "Making the change", "Checking", and a button to stop.
- Then the preview opens, and the panel shows the receipt: asked for, kept, and changed along with it. Above them stands: "Not proven yet. This is a quick check by the app."
- Accept and Reject come from the preview. Adjust closes the preview and puts the words back into the box. Sending them again is a new change.
- When it does not work, the panel shows the reason and says that the part was not changed. After three tries it also shows the last receipt, with what moved without being asked. The same holds when the preview refuses the new shape.
- Text from the AI is shown as text, never as HTML.
- Without `PARAMORPH_API_URL` the panel does not exist, and the app sends nothing. The sign-in plan uses the same setting.

The chat panel of Chili3D stays beside it and does not change.

## Steps

- [ ] Worker trial, in a temporary folder: the geometry engine runs in a [worker](#the-worker). If not, this plan changes first
- [ ] Measure: measure a part and make the changes. Needs the release of `paramorph-core` that holds the change request
- [ ] [Core and app together](#core-and-app-together), in a temporary folder: core accepts each result in the tables and finds the three wrong ones
- [ ] Panel: the place where a person types the change and reads the receipt. Needs the steps before and the preview
- [ ] Try: the whole way once in the browser, with the fake AI. Needs the server

## How it is tested

With `npm test`, which uses the real geometry engine:

| Step | Test |
| --- | --- |
| Measure | Each row of the three tables above, with volume, bounding box and leftover volume within named tolerances |
| Measure | The description of each part: the number of holes and surfaces, and the right size and place for each |
| Measure | After a thickness change the part has the same number of holes, each with its diameter and place, and with the new depth |
| Measure | A stepped hole and a countersink are found and are not editable. A face with a rounded edge is not movable, and neither is the end face of the rounded plate |
| Measure | The two holes near another wall in the bracket: the other wall is not touched |
| Measure | A merge that breaks the shape is not taken |
| Measure | Each of the four problems that the app [reports to core](https://github.com/YuvrajGupta1808/paramorph-core/blob/develop/.plans/part-changes/ai-loop.md#tries): `geometryFailed`, `notOneSolid`, `timeLimit` and `tooManyFaces`. After a time limit and after a crash of the engine the next change works |
| Measure | A U-shaped part with two holes in a line, in separate walls: two holes are found, and changing one leaves the other and everything between them as it was |
| Measure | One STEP file from another CAD program, with a license that allows it and its source noted |
| Panel | The app's caller runs against a fake server with core's example files: each step that the server can send, each code, no connection, a wrong answer, and no answer within 130 seconds. That limit is longer than the server's, so the app shows the server's reason and not its own |
| Panel | After Reject, after an error and after stopping, the saved file is the same as before |
| Panel | A part that was changed while the AI worked keeps that change, and no preview opens |
| Panel | Each part that the preview would refuse is refused before a request goes out |
| Panel | An AI text with HTML in it is shown as text. Without the setting there is no panel and no request |
| Panel | Without a name of the AI company from the server, the button is off and no request with the words or the sizes goes out |

The app's CI runs only the tests and no type check of its own. So for "Measure" and "Panel" the builder also runs `npm run build`, which finds a wrong use of core's types.

The last step is by hand, in Chrome, with the fake AI: for a hole, a thickness and a length, open the original plate, make the change, accept it, save it as its own file, open that file and measure it. Then reject one, ask for something impossible, and let the worker run into its time limit.

## What can go wrong

- Real parts have rounded edges almost everywhere, so few faces are movable. The app then says so and changes nothing. How often this happens shows in the first paid requests, and it decides what comes next.
- Finding holes fails on a file from another program, for instance when a hole is made of two half cylinders. The rule looks at the whole circle and not at single faces, and the file from another program in the tests shows whether that is enough.
- The preview of issue 18 takes longer than planned. Measuring and changing does not need it, and the panel does.

## Done when

- Every test above passes in CI.
- With the fake AI, a person changes a hole, a thickness and a length of the STEP plate. Each change starts from the original and is saved as its own file, and each file has the volume in the table above.
- After Reject, the part has the same volume and the saved file is the same as before.

## Decisions

- The browser makes the change. The geometry engine already runs there.
- Each try starts from a fresh copy, because reused shapes gave [wrong results](#tried).
