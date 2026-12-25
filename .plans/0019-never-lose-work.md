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

- It checks the outer structure: an object of class `Document`, a version string, a string `name`, an `id` of 1 to 128 characters, the lists `components`, `nodes` and `materials` inside `models`, the lists `acts` and `variables`, and a `userData` object. `variables` and `userData` may be missing, as today.
- It refuses an empty `nodes` list, and a node whose `parentId` names no earlier node. The app never writes either. Today the first opens as an empty document and the second drops the node with only a console warning.
- It keeps an ordered table of upgrade steps, each from one document version to the next. The table starts empty, because `0.7.1` is the oldest supported version and the current one. A future format change adds one step.
- It refuses a newer version and an unsupported older version, each with its own message. The file is left as it was.

`Document.load` loads inside a guard. On any failure it disposes the partial document, removes it from `application.documents` and reports the reason through `displayError`, in place of `alert`.

The open command, a dropped file and `?url=` share one function that checks the file size before reading. The limit is 536,870,888 bytes, the longest string Chrome's engine can hold, so the app cannot write a larger file itself. A download for `?url=` stops as soon as it passes the limit.

A file whose id is already stored in the browser or already open gets a new id. A file from someone else can then never replace a stored one.

`occShapeDeserialize` in `packages/wasm/src/shape.ts` refuses shape text that lacks its header or does not end in a reference to shape 1, such as `+1 0`. Cut-off shape text freezes or aborts the kernel today.

### Closing files (BASE-3)

`History` gets a `currentState` getter: a token that identifies the top of the undo stack and stays correct after the 50-record limit drops old records. It also gets observers, told when the state changes and when a long transaction is about to start.

`Document` remembers the state that was last saved or loaded, or the state right after `newDocument` adds its two materials. An untouched new file therefore has no unsaved changes. `IDocument.hasUnsavedChanges` compares the two, so undoing back to the saved state counts as unchanged. Three changes bypass the history, so they mark the document through a new `IDocument.markModified()`: saved views (`acts`), edits to one of them, and the AI chat in `userData`. The chat panel marks it when a message is added or a conversation is deleted, and not in `writeConversations`, which also runs on every tab switch.

`Document.close()` becomes the only place that closes a document:

1. With no unsaved changes, it closes.
2. Otherwise it shows Save, Don't save and Cancel through the existing `showDialog` event. Pressing `×` again while the question is open does nothing.
3. Cancel leaves the views, the undo history and the running command as they were.
4. Save and Don't save first cancel a running command, so a half-made step is rolled back. If the command has not ended after 10 seconds, the file stays open and a message says why. Save closes only when the save worked and nothing changed meanwhile. Otherwise the file stays open and the error is shown.

`ThreeView.close()` stops marking and removing the last view itself and calls `document.close()`, which removes and disposes the views once the answer allows it.

The question needs four keyboard fixes, because keys pressed in a dialog also reach the app behind it:

- Enter on a focused button runs only that button. Today it also runs the first one, so Enter on "Don't save" would save too.
- A native cancel of the dialog counts as Cancel.
- `showDialog` stops a key that it acts on, so the Escape or Enter that closes the dialog goes no further.
- `HotkeyService` treats an open modal dialog like a focused text box: no key reaches the viewport, and no shortcut runs except Save. This covers every modal dialog, including the busy indicator. The check does not depend on the focus, because a click on the dialog's text moves the focus to the page. Today Enter and Space repeat the last command, and Escape cancels the running one.

The browser's own question on leaving the page appears only when a document has unsaved changes.

### Automatic saving (BASE-4)

Automatic saving never writes to the saved file. It writes a recovery copy to a new `recoveries` table in the existing browser database. `createDBIfNeeded` already adds missing tables. Each opened document gets its own copy id, separate from the document id. A copy left waiting with Later is then never overwritten when its document is opened and edited again. Each copy also records the `saveId` of the saved file it is based on.

Every Save puts a new random `saveId` into the stored document record, in the same write as the document. It is not part of `serialize()`, so `.cd` files do not contain it.

`AutoSaveService` implements `IService`, is registered in `AppBuilder.getServices()`, and watches each open document:

- The first change that is not in a snapshot yet starts a 15 second timer, even while an earlier write is still running. Later changes do not restart it.
- When the timer ends, it writes `document.serialize()` through `RecoveryCopyStore`. One write runs at a time for each document.
- It also writes when the page is hidden or about to unload, before a long transaction starts, and before any file is opened or imported. Opening waits up to 10 seconds for that write, because a bad shape can stop the kernel, and `serialize()` needs the kernel. While the page is hidden it writes after each change, because browsers slow timers there. It acts once the current call has finished, because `Transaction.commit()` adds the undo record before it clears the open transaction.
- It never takes a snapshot while a transaction is open, because that state may hold a half-made step.
- A write that fails or takes over 10 seconds is retried 15 seconds later. The person sees one message, not one per retry, and the previous copy stays. The retry takes a new snapshot, or writes the failed one again when a transaction is open.

With one failed attempt the worst case is 15 + 10 + 15 + 10 = 50 seconds, inside the 60 second limit.

`Trim` holds one transaction open while the person cuts any number of edges. It changes to one transaction per cut, so finished cuts reach the recovery copy.

A successful save deletes the recovery copy. A Save made while a transaction is open still writes the file, but the document stays marked as unsaved and keeps its copy. "Don't save" stops the timer and deletes the copy after any write in progress, so a late write cannot bring it back.

### Recovery and two tabs (BASE-4)

Two kinds of lock use the browser's Web Locks, through one small class. The browser releases a lock when its tab closes, reloads or crashes.

- The document lock is named after the document id. A document that is open in another tab opens as a copy with a new id, and a message says so. Two tabs never save over each other.
- The copy lock is named after the recovery copy's own id. An open document holds it from the moment it opens, so exactly one tab writes, restores or deletes a given copy.

A dialog lists every recovery copy whose copy lock is free, past the 20 that one `page()` call returns. It appears when startup has finished: the window is ready, and the `?plugin=` and `?url=` files have loaded or failed. It does not matter that a `?url=` file has locked the same document id again, because its new copy has a different id.

Each row shows a name and a time, and offers Restore and Discard. Later closes the list and keeps every copy for the next start. Nothing is restored without a click, so a copy that crashes the app cannot crash it on every start.

Restore and Discard both take the copy lock first and then read the copy again:

- If the lock is taken, another tab uses the copy. A message says so and nothing changes.
- If the copy is gone, its row disappears.
- If Discard finds a newer copy than the one listed, it updates the row and asks again. Discard always asks once before deleting.

A restored copy passes the same checks as an opened file. It opens as a document with unsaved changes, and the tab keeps the copy and its lock. The document keeps its id only when both of these hold, and otherwise opens under a new id, named "(recovered)":

- The document lock is free.
- The stored document has the same `saveId` as the copy, or neither the copy nor the browser has a saved document. A stored document without a `saveId` never matches.

A copy that cannot be opened stays stored until the person discards it.

## Shared files

| Files | Change |
| --- | --- |
| `packages/app/src/document.ts`, `application.ts` | Load guard, close question, unsaved state |
| `packages/core/src/document.ts` | `hasUnsavedChanges`, `markModified()` |
| `packages/core/src/foundation/history.ts`, `transaction.ts`, `pubsub.ts` | State token, observers, two events |
| `packages/core/src/constants.ts` | Table name |
| `packages/core/src/i18n/keys.ts`, `packages/i18n/src/*.ts` | New messages |
| `packages/core/test-utils/`, `packages/storage/test/fakeIndexedDB.ts` | `TestDocument.close()` closes its views. An aborted write in the fake database is rolled back |
| `packages/three/src/threeView.ts`, `packages/ui/src/dialog.ts`, `packages/app/src/services/hotkeyService.ts` | Closing, dialog keys |
| `packages/ai/src/chatPanel.ts`, `packages/ai/src/skills/appGuide.ts` | Marks chat changes. The assistant is told today that there is no automatic saving |
| `packages/builder/src/appBuilder.ts`, `packages/web/src/index.ts` | Registers the service and the table, and shows the recovery list after startup |
| `docs/manual/` | See Steps. Pull request #17 changes another line of `09-ai-assistant.md` |

The plan for issue #18 shares only the message files. It keeps its preview outside the document and holds no transaction open, so Save, Save To File and recovery copies contain the original, and an open preview does not delay them. Its preview is a running command: Cancel leaves it open, and Save or Don't save rejects it. Whichever feature finishes second merges `develop` and runs both plans' closing and saving tests again.

## Steps

Line counts are estimates and include tests. Each step is one pull request. Steps 1 to 3 say "Part of #19", and step 4 says "Closes #19".

- [ ] Step 1, open older files safely (about 1,000 lines): the format module, the load guard, the size limit, new ids for clashing files, the shape text check, the version fixtures, and the `documentVersion` rule in the repo notes of `CLAUDE.md`
- [ ] Step 2, ask before closing (about 1,300 lines): the state token, unsaved changes, the three-button question, the four keyboard fixes and the leave-page question
- [ ] Step 3, write recovery copies (about 1,500 lines): the store, the service, both locks, `saveId`, copies for a second tab, and one transaction per trim cut
- [ ] Step 4, offer recovery (about 1,100 lines): the dialog, Restore and Discard under the copy lock, the browser scenario, and moving this plan to the archive

Each step corrects the documents whose rules it changes. The manual says today that files never save by themselves, that other versions are always refused and that Cancel closes the file. Those rules are in `08-document-files.md` and are repeated in `01-getting-started.md`, `09-ai-assistant.md`, `11-faq.md`, `12-workflows.md`, `13-pro-direct-editing.md` and `README.md` under `docs/manual/`, and in `appGuide.ts`.

## Done when

`npm test` and `npm run build` pass on Node 24, and the tests below exist. They use a fake clock, fake browser storage and a fake lock. Volume tests use the real kernel, with a named relative tolerance of 1e-6.

### Closing

1. Closing with one unsaved change shows exactly three choices. After Cancel the document, its view, its undo count and its running command are the same, and 0 writes happened.
2. Save writes the document once, then closes it. Don't save makes 0 document writes, leaves 0 recovery copies, and the saved file is identical to before.
3. When the save fails while closing, the document stays open with its changes, and the error is shown.
4. A change made while the save runs keeps the document open.
5. Untouched new, unchanged, saved and undone-to-saved documents close without a question. Switching tabs with a chat open does not mark a document. A new saved view and a new chat message each cause the question. Undoing 50 of 51 changes still causes it.
6. Enter on each focused button runs only that button. Escape and a native cancel both count as Cancel. A second `×` opens no second dialog, and `×` after Cancel asks again.
7. With `HotkeyService` and `CommandService` running, a command in progress and Undo as the last command, Enter, Space and Escape in the question run 0 commands, change the undo count by 0 and send 0 keys to the viewport. The same holds with the focus on the page behind the dialog.
8. A running command that never ends its cancel keeps the document open after 10 seconds, with a message.
9. The browser is asked to confirm leaving only when a document has unsaved changes, including one that is not the active tab.

### Automatic saving and recovery

1. With one change per second for 180 seconds, stopping the app at every second in turn loses at most 15 seconds of changes. With one failed write it loses at most 50 seconds, including when that write takes the full 10 seconds and changes arrive during it, and when a long transaction starts right after it fails. Both are checked against the 60 second limit.
2. Twenty automatic saves change the saved file 0 times.
3. A hidden page writes a change made by `Transaction.execute` without waiting for the timer. An open transaction causes 0 new snapshots and is preceded by one. Two finished trim cuts are in the next copy.
4. Full storage, refused storage, a write that never ends and a `serialize()` that throws each keep the previous copy, show one message over 10 attempts, and recover on the next good write.
5. A crash in the middle of a write leaves the previous copy complete.
6. Don't save during a slow write leaves 0 copies once that write ends.
7. A restored 10 × 20 × 30 mm box measures 6,000 mm³ and has unsaved changes. The saved file changes only after Save.
8. A copy that is cut off, has the wrong types or comes from a newer version is refused with a message. It stays stored, and 0 documents are left behind.
9. The same document in two tabs gives two ids, and saving both keeps both. A running tab's copy is not offered.
10. After Later, the saved file is opened, changed and saved, and the write to the recent-files table is refused. Restoring the old copy then gives a document with a new id. Saving it leaves the newer saved file identical. The waiting copy is identical until it is restored.
11. Two tabs list one copy and both press Restore. One gets the document, and the other gets a message and 0 documents. The first tab saves, changes the part again and crashes, and the next start offers that last change.
12. Discard in one tab on a copy that another tab has restored deletes nothing. Discard on a copy that changed since it was listed deletes nothing before a second confirmation.
13. A tab opened with `?url=` changes the part and crashes. Reopened with the same `?url=`, it offers the copy, and restoring it gives a second document with a new id and the changed volume.

A scenario in `packages/parametric/test/scenarios/` repeats the PRD's own test in Chrome: draw a box, wait 20 seconds, kill the page without unload events, open the app again, press Restore and measure 6,000 mm³. The runner gets one new step kind for the kill. CI does not run scenarios, so the pull request for step 4 records the result.

### Older and hostile files

1. A file from each of Chili3D 0.7.0, 0.7.1 and 0.8.0 opens with the volumes calculated from its shapes: 6,000 mm³, 785.398 mm³ and 875 mm³. The 0.8.0 set adds a part with history of 8,000 mm³.
2. A test fails when no fixture carries the current `documentVersion`, or when a listed version cannot reach it through the upgrade steps.
3. An added test upgrade step runs in order, and a step that fails leaves the input unchanged.
4. Versions `0.6`, `0.8.1`, a missing version and a non-string version are each refused with the right message, and 0 documents are left behind.
5. Refused the same way: text that is not JSON, a missing `models`, each list inside it replaced by a string, an empty `nodes` list, a node with an unknown parent, an `id` that is empty, a number or 129 characters long, a `userData` list, an unknown class, nesting 100,000 levels deep, and shape text cut at 2,000 characters, in the middle and 30 characters before its end.
6. A file of 536,870,888 bytes is read, and one byte more is refused before reading. The test uses a fake file size. A `?url=` download without a stated size stops at the limit, which the test lowers.
7. A file carrying the id of a stored or open document gets a new id, and the stored document is identical after saving.
8. A file name containing HTML appears as text in both dialogs.

## Test files from older versions

The fixtures go in `packages/app/test/fixtures/saved-files/`, named for the release and content, such as `chili3d-0.7.0-solids.cd`. They are made by running each release's own code from its git tag on shapes we define. No third-party model is copied, and they carry the repo's AGPL-3.0 license. A README beside them records the commands and the expected volumes.

Each Paramorph release adds its own file when it is tagged, and the same README says so.

## Known limits

- A `.cd` file built to attack the kernel can still freeze the tab it is opened in, because the kernel runs on the page's own thread. The shape text check stops cut-off files, not crafted ones. Other open documents are copied before the file opens, so their work survives.
- Web Locks need `https` or `localhost`. On a plain `http` address the app works, but it cannot tell that another tab has the same document or recovery copy.
- Copying blocks the page while the document is serialized: 56 ms for 1.0 MB and 543 ms for 10.4 MB, measured in the test runner on this Mac. By that rate a 50 MB file would pause for about 2.6 seconds at each copy.
- Ctrl+S while a dimension is being placed saves it half-placed, as today. The document then stays marked as unsaved.
- A folder with 10,000 items directly in it cannot be serialized, so it can be neither saved nor copied, as today. The person sees the error. 2,000 items work.
- When browser storage is refused before the app starts, the app does not start, as today. No work exists at that point.
- Saving stays in one browser. Clearing the site's data removes saved files and copies.

## Decisions

- Settled on 2026-12-25, agreed by the owner: "any earlier public version" means every released Paramorph version, plus Chili3D 0.7.0, 0.7.1 and 0.8.0. Older files are refused with a clear message. The PRD uses "First public version" for a Paramorph milestone, and none is released yet. The three Chili3D releases are included because the fork inherits their document version `0.7.1`. Shape files made with each, and a 0.8.0 part with history, opened on `develop` with equal volumes.
- Chili3D 0.6 and older are left out because their files use another outer structure (`classKey` and `properties`), 0.7.0 already refused them, and Paramorph never wrote one.
- The file format keeps its own version number. It changes only when the saved shape changes, so most releases need no upgrade step.
- Settled on 2026-12-25 by the lead, not the owner, who may still change it: "save by itself" writes a separate recovery copy and never updates the saved file. This passes the PRD's own test for BASE-4. The last deliberate Save stays the version a person can go back to, and "Don't save" can discard for real.
- Settled on 2026-12-25, agreed by the owner: closing asks Save, Don't save or Cancel only when something is unsaved. Asking about an unchanged file teaches people to dismiss the question.
- Save To File does not count as saved, because the app cannot see whether the download was kept.
- 15 seconds leaves room for one failed write within the minute.
- Undo now reverts one trim cut at a time. The alternative, copying during an open transaction, could store a half-made step.
- A crash between a save and the deletion of its copy leaves a copy that is no newer than the saved file. Its `saveId` no longer matches, so restoring it opens a separate document.
- A file opened twice from disk becomes two documents. That costs a duplicate in the recent files and prevents an overwrite.
- The first plan review changed three things:
  - Restoring compares `saveId` in the stored document, not the date in the recent-files table. That date is written second and its failure is only logged, so an old copy could have replaced newer saved work.
  - Each recovery copy has its own lock. With only a document lock, two tabs could have restored one copy and overwritten or deleted each other's work.
  - Keys pressed in a dialog no longer reach the app behind it. A trial showed Enter on a button undoing a step of the open document. Stopping keys inside the dialog alone was not enough, because in Chrome an Escape pressed with the focus on the page still reached the app.
