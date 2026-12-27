# Remove plugins, extra languages and Chili3D's extras

- Issue: #25
- Status: Active
- Started: 2026-12-27

## Goal

The app no longer contains three groups of features that Paramorph does not need: plugins with their two editors, every interface language except English, and Chili3D's own extras. Everything else works as it does in the inventory on issue #25.

## Out of scope

- The link to outside AI tools (`?bridge=`). Its Basic tools and its history tools both stay.
- The Chinese manual in `docs/manual`. After this plan it still describes plugins, languages, the Manager tab, the WeChat button, the performance test, the videos and the Bilibili link. Whether the manual stays at all is a separate decision. `README.md` says what the app no longer has.
- Chili3D's copyright, author and license notices, including every `LICENSE` file, the file headers, and the author fields in `package.json` and `public/index.html`.
- Opening a file from a link (`?url=` and `?model=`).
- Chinese characters in 3D text: the fonts, the text code and their tests.
- The patterns in `packages/ai/src/llm/agent.ts` that recognise Chinese and Portuguese model replies. They read what a model writes, not the interface.
- The four pictures in `README.md`. They still show the Plugin and Manager tabs and the WeChat button. They get replaced when the app carries Paramorph's own name and icon (BASE-9). Until then a line under the first picture says so.
- Problems the inventory found in features that stay.

## Approach

Three pull requests into `develop`, one after the other. Each one deletes the feature, its tests, its text keys and its mentions in `README.md`, `CLAUDE.md` and the assistant's manual, so no half-removed feature reaches `develop`. A test file that also covers features that stay is trimmed, not deleted.

The order keeps repeated edits few. Plugins go first, because they carry their own Chinese and Russian texts and the example plugins use the Manager tab. Languages go second, so the third pull request removes text keys from one language file instead of four.

The three branches build on each other, and each pull request is squashed into `develop`. So after each merge the next branch is moved onto the new `develop` with `git rebase --onto`, and its checks run again before its pull request opens. A plain merge would conflict.

Code that only the removed feature called goes with it. Code that has another caller stays, and so does code that a later language needs.

This file is the plan. Each area has its own file in the folder `0025-remove-plugins-languages-extras/` beside it, linked under "Steps". The files for the three app pull requests say what goes, what depends on it, what stays, what users lose and how the change is tested.

### Other plans that name these features

Two plans on unmerged branches build on what goes: `0018-change-preview.md` adds texts in all four languages, and `0019-never-lose-work.md` covers closing a document from a plugin and starting with `?plugin=`. Their branches belong to other work, so this plan does not edit them. A note on issues #18 and #19 says what changed.

## Steps

- [x] [Remove plugins and both editors](0025-remove-plugins-languages-extras/plugins.md): `refactor/remove-plugins`
- [ ] [Remove Chinese, Russian and Portuguese](0025-remove-plugins-languages-extras/languages.md): `refactor/remove-extra-languages`
- [ ] Post the note on issues #18 and #19, once the first two pull requests are merged
- [ ] [Change the product requirements](0025-remove-plugins-languages-extras/product-requirements.md): `docs/remove-unused-app-features` in `paramorph-studio`
- [ ] Post the final measurements on issue #25, taken from the build of the last pull request
- [ ] [Remove Chili3D's extras](0025-remove-plugins-languages-extras/extras.md), and move this plan and its folder to the archive: `refactor/remove-chili3d-extras`

## Done when

Each app pull request, on its final commit:

- `npm test` and `npm run build` pass on Node 24, and `npm run test:scenarios` passes.
- `npx biome check .` reports no more errors than before the change.
- A search finds none of the names that the pull request removes: its deleted files, commands, text keys, exports and address parameters. The search leaves out `docs/manual`, `.plans` and the tests that prove a removed name is ignored.
- Drawing, saving, opening, STEP import and export, undo and the AI chat still work in a browser.

The plugins and the extras pull requests change the service worker, which no automated test runs. Both also pass this update check in a browser: visit the build of the released `main`, serve the new build at the same address, accept the update, then start without a network. The app starts, only the new cache is left, and the list of cached files names nothing that was removed.

The final measurements stand beside those of the inventory:

| Measure | Inventory |
| --- | --- |
| Build | 43 files, 19.03 MB, 6.80 MB compressed |
| First start | 540 ms (median of 5) |
| Repeat start | 202 ms (median of 5) |
| Packages | 223, 370 MB on disk |
| Tests | 10,000: 9,999 passed, 1 skipped, 0 failed |

The number of tests falls, because tests of removed features go. Each pull request states how many went and why.

## Decisions

- The code is deleted, not switched off. A switch would leave code that runs any script a link names in every build. The cost is that later merges from Chili3D conflict wherever Chili3D changes a deleted file.
- Three pull requests in this repo instead of one, so each can be reviewed alone. They can be reverted in the opposite order only, because each builds on the one before.
- The plugins and the languages pull requests are marked as breaking, because a `?plugin=` link and a chosen language stop working.
- Macros saved in the browser are not deleted. Removing a user's data needs their consent, and the data does nothing.
- The Chinese manual stays unchanged until its future is decided. The cost is that it describes removed features until then, and only `README.md` says so.
- The areas have files of their own, so each one can be read and checked alone.
