# Never lose work

- Issue: #19
- Status: Active
- Started: 2026-12-25

## Goal

Closing a file never discards work unless the person chooses that (BASE-3). A crash or a closed tab loses at most 60 seconds of work (BASE-4). A file saved by any earlier public version opens with the same volume (BASE-5).

## Out of scope

- Accounts and saving online (ACC-6).
- Chili3D files older than 0.7.0. See Decisions.
- Moving the geometry kernel into a worker that can be killed. See Known limits.
- Keeping the undo history in a recovered file. It is not saved today either.
- The home page. Pull request #17 is changing `home.ts` and `ribbon.ts`, and this plan needs neither.

## Current behavior

All of this feature belongs in `app`. A document can close, be replaced or fail to open in these places:

| Path | Code | What happens today |
| --- | --- | --- |
| The `×` on a file tab | `ribbon.ts` calls `ThreeView.close()`, then `Document.close()` | The view is removed first. A browser confirm box then offers save or discard, and both close the file. A failed save leaves the document half closed |
| A plugin, or any caller of `IDocument.close()` | `Document.close()` | The same confirm box |
| Closing, reloading or leaving the tab | `Application.handleWindowUnload` | The browser asks whenever a view is open, even with nothing to save. Leaving loses everything unsaved |
| "Reload" in the update prompt | `updatePrompt.ts` and `pwa.ts` reload every open tab | As above |
| A crash, a killed or a discarded tab | None | Everything since the last Save is lost |
| Opening a `.cd` file by command, drop or `?url=` | `Application.loadDocument` | The file keeps the id written inside it, so a later Save overwrites the stored document with that id |
| The same document in two tabs | `Document.open` | The last tab to save wins without a message |
| A file that fails to load | `Document.load` | It throws after registering itself, so a dead document stays in `application.documents` |

New, Open and the home page add a document beside the open ones and replace nothing.

Nothing records whether a document has unsaved changes. `Document.load` refuses every file whose `version` differs from `documentVersion` in `package.json`, now `0.7.1`.

## Approach

No new package is needed. The saved file format does not change, so `documentVersion` stays `0.7.1`.

### Opening files (BASE-5)

A new module, `packages/app/src/documentFormat/`, turns untrusted JSON into data that `Document.load` may use. It returns a `Result` and never throws for a bad file.

- It checks the outer structure: an object of class `Document`, a version string, a string name, a `models` object, and the lists `acts` and `variables`. `variables` may be missing, as today.
- It keeps an ordered table of upgrade steps, each from one document version to the next. The table starts empty, because `0.7.1` is the oldest supported version and the current one. A future format change adds one step.
- It refuses a newer version and an unsupported older version, each with its own message. The file is left as it was.

`Document.load` loads inside a guard. On any failure it disposes the partial document, removes it from `application.documents` and reports the reason through `displayError`, in place of `alert`.

The open command, a dropped file and `?url=` share one function that checks the file size before reading. The limit is 512 MiB, because Chrome's engine cannot hold a longer string, so the app cannot write a larger file itself.

A file whose id is already stored in the browser or already open gets a new id. A file from someone else can then never replace a stored one.

`occShapeDeserialize` in `packages/wasm/src/shape.ts` refuses shape text that lacks its header or its closing root line. Cut-off shape text freezes or aborts the kernel today.

### Closing files (BASE-3)

`History` gets a `currentState` getter: a token that identifies the top of the undo stack and stays correct after the 50-record limit drops old records. It also gets observers, told when the state changes and when a long transaction is about to start.

`Document` remembers the state that was last saved or loaded. `IDocument.hasUnsavedChanges` compares the two, so undoing back to the saved state counts as unchanged. Three changes bypass the history, so they mark the document through a new `IDocument.markModified()`: saved views (`acts`), edits to one of them, and the AI chat in `userData`.

`Document.close()` becomes the only place that closes a document:

1. With no unsaved changes, it closes.
2. Otherwise it shows Save, Don't save and Cancel through the existing `showDialog` event. Pressing `×` again while the question is open does nothing.
3. Cancel leaves the views, the undo history and the running command as they were.
4. Save and Don't save first cancel a running command, so a half-made step is rolled back. Save closes only when the save worked and nothing changed meanwhile. Otherwise the file stays open and the error is shown.

`ThreeView.close()` stops removing the last view itself and calls `document.close()`, which removes and disposes the views once the answer allows it.

`showDialog` needs two fixes for this question. Enter on a focused button runs both that button and the first one, so pressing Enter on "Don't save" would also save. A native cancel of the dialog must count as Cancel.

The browser's own question on leaving the page appears only when a document has unsaved changes.

### Automatic saving (BASE-4)

Automatic saving never writes to the saved file. It writes a recovery copy to a new `recoveries` table in the existing browser database. `createDBIfNeeded` already adds missing tables. Each opened document gets its own copy id, separate from the document id. A copy left waiting with Later is then never overwritten when its document is opened and edited again.

`AutoSaveService` implements `IService`, is registered in `AppBuilder.getServices()`, and watches each open document:

- The first unsaved change starts a 15 second timer. Later changes do not restart it.
- When the timer ends, it writes `document.serialize()` through `RecoveryCopyStore`. One write runs at a time for each document.
- It also writes when the page is hidden or about to unload, before a long transaction starts, and before any file is opened or imported. Opening waits for that write, because a bad shape can stop the kernel, and `serialize()` needs the kernel. While the page is hidden it writes after each change, because browsers slow timers there.
- It never writes while a transaction is open, because that state may hold a preview.
- A write that fails or takes over 10 seconds is retried 15 seconds later. The person sees one message, not one per retry, and the previous copy stays.

With one failed attempt the worst case is 15 + 10 + 15 + 10 = 50 seconds, inside the 60 second limit.

`Trim` holds one transaction open while the person cuts any number of edges. It changes to one transaction per cut, so finished cuts reach the recovery copy.

A successful save deletes the recovery copy. A Save made while a transaction is open still writes the file, but the document stays marked as unsaved and keeps its copy. "Don't save" stops the timer and deletes the copy after any write in progress, so a late write cannot bring it back.

### Recovery and two tabs (BASE-4)

`DocumentLock` wraps the browser's Web Locks. Each open document holds a lock named after its id, and the browser releases it when the tab closes or crashes.

- A document that is open in another tab opens as a copy with a new id, and a message says so. Two tabs never save over each other.
- A recovery copy whose document is locked belongs to a running tab, so it is not offered.

After the app starts, a dialog lists every remaining copy, past the 20 that one `page()` call returns, with its name and time, and offers Restore, Discard and Later. Nothing is restored without a click, so a copy that crashes the app cannot crash it on every start. Discard asks once more. Later keeps every copy for the next start.

A restored copy passes the same checks as an opened file. It opens as a document with unsaved changes and keeps using the same recovery copy. It keeps its id only when the lock is free and the saved file is the one the copy was based on, judged by the date in the recent-files table. Otherwise it opens under a new id, named "(recovered)". A copy that cannot be opened stays stored until the person discards it.

## Shared files

| Files | Change |
| --- | --- |
| `packages/app/src/document.ts`, `application.ts` | Load guard, close question, unsaved state |
| `packages/core/src/document.ts` | `hasUnsavedChanges`, `markModified()` |
| `packages/core/src/foundation/history.ts`, `transaction.ts`, `pubsub.ts` | State token, observers, two events |
| `packages/core/src/constants.ts` | Table name |
| `packages/core/src/i18n/keys.ts`, `packages/i18n/src/*.ts` | New messages |
| `packages/core/test-utils/`, `packages/storage/test/fakeIndexedDB.ts` | `TestDocument.close()` closes its views. An aborted write in the fake database is rolled back |
| `packages/three/src/threeView.ts`, `packages/ui/src/dialog.ts` | Closing, dialog keys |
| `packages/builder/src/appBuilder.ts` | Registers the service and the table |

Issue #18 is likely to touch the document, history and message files too. This plan writes files only through `Document.serialize()`, so one guard there keeps an unaccepted preview out of Save, Save To File and recovery copies. A preview held in an open transaction is never written by automatic saving.

## Steps

Line counts are estimates and include tests. Each step is one pull request. Steps 1 to 3 say "Part of #19", and step 4 says "Closes #19".

- [ ] Step 1, open older files safely (about 900 lines): the format module, the load guard, the size limit, new ids for clashing files, the shape text check, the version fixtures, and the `documentVersion` rule in the repo notes of `CLAUDE.md`
- [ ] Step 2, ask before closing (about 1,100 lines): the state token, unsaved changes, the three-button question, the dialog key fixes and the leave-page question
- [ ] Step 3, write recovery copies (about 1,300 lines): the store, the service, the document lock, copies for a second tab, and one transaction per trim cut
- [ ] Step 4, offer recovery (about 900 lines): the dialog, restoring, the browser scenario, and moving this plan to the archive

Each step updates `docs/manual/08-document-files.md`, which today says that files never save by themselves, that other versions are always refused and that Cancel closes the file.

## Done when

`npm test` and `npm run build` pass on Node 24, and the tests below exist. They use a fake clock, fake browser storage and a fake lock. Volume tests use the real kernel, with a named relative tolerance of 1e-6.

### Closing

1. Closing with one unsaved change shows exactly three choices. After Cancel the document, its view, its undo count and its running command are the same, and 0 writes happened.
2. Save writes the document once, then closes it. Don't save makes 0 document writes, leaves 0 recovery copies, and the saved file is identical to before.
3. When the save fails while closing, the document stays open with its changes, and the error is shown.
4. A change made while the save runs keeps the document open.
5. Unchanged, saved and undone-to-saved documents close without a question. A new saved view and a new chat message each cause the question. Undoing 50 of 51 changes still causes it.
6. Enter on each focused button runs only that button. Escape and a native cancel both count as Cancel. A second `×` opens no second dialog.
7. The browser is asked to confirm leaving only when a document has unsaved changes, including one that is not the active tab.

### Automatic saving and recovery

1. With one change per second for 180 seconds, stopping the app at every second in turn loses at most 15 seconds of changes. With one failed write it loses at most 50 seconds. Both are checked against the 60 second limit.
2. Twenty automatic saves change the saved file 0 times.
3. A hidden page writes a change without waiting for the timer. An open transaction causes 0 writes and is preceded by one. Two finished trim cuts are in the next copy.
4. Full storage, refused storage, a write that never ends and a `serialize()` that throws each keep the previous copy, show one message over 10 attempts, and recover on the next good write.
5. A crash in the middle of a write leaves the previous copy complete.
6. Don't save during a slow write leaves 0 copies once that write ends.
7. A restored 10 × 20 × 30 mm box measures 6,000 mm³ and has unsaved changes. The saved file changes only after Save.
8. A copy that is cut off, has the wrong types or comes from a newer version is refused with a message. It stays stored, and 0 documents are left behind.
9. The same document in two tabs gives two ids, and saving both keeps both. A running tab's copy is not offered. When two tabs restore one copy, two documents result and no work is lost.
10. If the saved file changed after the copy was made, the restored document has a new id and the saved file is untouched. Reopening and editing the saved file after choosing Later leaves the waiting copy identical.

A scenario in `packages/parametric/test/scenarios/` repeats the PRD's own test in Chrome: draw a box, wait 20 seconds, kill the page without unload events, open the app again, press Restore and measure 6,000 mm³. The runner gets one new step kind for the kill. CI does not run scenarios, so the pull request for step 4 records the result.

### Older and hostile files

1. A file from each of Chili3D 0.7.0, 0.7.1 and 0.8.0 opens with the volumes its own release reported: 6,000 mm³, 785.398 mm³ and 875 mm³. The 0.8.0 set adds a part with history of 8,000 mm³.
2. A test fails when no fixture carries the current `documentVersion`, or when a listed version cannot reach it through the upgrade steps.
3. An added test upgrade step runs in order, and a step that fails leaves the input unchanged.
4. Versions `0.6`, `0.8.1`, a missing version and a non-string version are each refused with the right message, and 0 documents are left behind.
5. Refused the same way: text that is not JSON, a missing `models`, an unknown class, nesting 100,000 levels deep, and shape text cut at 2,000 characters, in the middle and 30 characters before its end.
6. A file of 512 MiB is read, and one byte more is refused before reading. The test uses a fake file size.
7. A file carrying the id of a stored or open document gets a new id, and the stored document is identical after saving.
8. A file name containing HTML appears as text in both dialogs.

## Test files from older versions

The fixtures go in `packages/app/test/fixtures/saved-files/`, named for the release and content, such as `chili3d-0.7.0-solids.cd`. They are made by running each release's own code from its git tag on shapes we define. No third-party model is copied, and they carry the repo's AGPL-3.0 license. A README beside them records the commands and the expected volumes.

Each Paramorph release adds its own file when it is tagged, and the same README says so.

## Known limits

- A `.cd` file built to attack the kernel can still freeze the tab it is opened in, because the kernel runs on the page's own thread. The shape text check stops cut-off files, not crafted ones. Other open documents are copied before the file opens, so their work survives.
- Web Locks need `https` or `localhost`. On a plain `http` address the app works, but it cannot tell that another tab has the same document.
- When browser storage is refused before the app starts, the app does not start, as today. No work exists at that point.
- Saving stays in one browser. Clearing the site's data removes saved files and copies.

## Decisions

- "Any earlier public version" means every released Paramorph version, plus Chili3D 0.7.0, 0.7.1 and 0.8.0. The PRD uses "First public version" for a Paramorph milestone, and none is released yet. The three Chili3D releases are included because the fork inherits their document version `0.7.1`. Shape files made with each, and a 0.8.0 part with history, opened on `develop` with equal volumes.
- Chili3D 0.6 and older are refused with a message. Their files use another outer structure (`classKey` and `properties`), 0.7.0 already refused them, and Paramorph never wrote one.
- The file format keeps its own version number. It changes only when the saved shape changes, so most releases need no upgrade step.
- Automatic saving writes a separate copy. The last deliberate Save stays the version a person can go back to, and "Don't save" can discard for real.
- Closing asks only when something would be lost. Asking about an unchanged file teaches people to dismiss the question.
- Save To File does not count as saved, because the app cannot see whether the download was kept.
- 15 seconds leaves room for one failed write within the minute. Serializing a plate with 1,000 holes took 56 ms and 1.0 MB in the test runner on this Mac.
- Undo now reverts one trim cut at a time. The alternative, copying during an open transaction, could store a preview.
- A crash between a save and the deletion of its copy leaves a copy that is no newer than the saved file. The dialog offers it, and the saved file changes only if the person restores the copy and saves it.
- A file opened twice from disk becomes two documents. That costs a duplicate in the recent files and prevents an overwrite.
