# Remove plugins, extra languages and Chili3D's extras

- Issue: #25
- Status: Active
- Started: 2026-12-27

## Goal

The app no longer contains three groups of features that Paramorph does not need: plugins with their two editors, every interface language except English, and Chili3D's own extras. Everything else works as it does in the inventory on issue #25.

## Out of scope

- The link to outside AI tools (`?bridge=`). Its Basic tools and its history tools both stay.
- The Chinese manual in `docs/manual`. After this plan it still describes plugins, languages, the WeChat button and the performance test.
- Chili3D's copyright, author and license notices, including every `LICENSE` file, the file headers, and the author fields in `package.json` and `public/index.html`.
- Opening a file from a link (`?url=` and `?model=`).
- Chinese characters in 3D text: the fonts, the text code and their tests.
- The patterns in `packages/ai/src/llm/agent.ts` that recognise Chinese and Portuguese model replies. They read what a model writes, not the interface.
- Problems the inventory found in features that stay.

## Approach

Three pull requests into `develop`, one after the other. Each one deletes the feature, its tests, its text keys and its documentation, so no half-removed feature reaches `develop`. A test file that also covers features that stay is trimmed, not deleted.

The order avoids editing the same lines twice. Plugins go first, because they carry their own Chinese and Russian texts and the example plugins use the Manager tab. Languages go second, so the third pull request removes text keys from one language file instead of four.

Code that only the removed feature called goes with it. Code that has another caller stays.

### Group 1: plugins

What goes:

- `plugins/`: the macro editor, the visual programming editor and two examples.
- `public/plugins/` and `scripts/build-plugins.mjs`.
- `packages/app/src/pluginManager.ts` and `packages/core/src/plugin/`, with their three test files.
- `?plugin=`, `.chiliplugin` drag and drop, and the list of trusted domains with its dialog texts.
- The page globals `Chili3dCore` and `Chili3dElement`, which exist for plugins and macros.
- Helpers only the plugin manager calls: `I18n.combineTranslation`, `I18n.removeTranslation`, `Ribbon.combineRibbonTab`, `toBase64Img` and the `path` icon type.

What depends on it:

| Dependent | Change |
| --- | --- |
| `package.json`, `package-lock.json` | Drop the `plugins/*` workspace, the plugin build step and the packages only plugins use |
| `tsconfig.json`, `scripts/sourceCommit.ts` | Drop the `plugins` folder |
| `packages/core/src/config.ts` | Drop the trusted domains. A saved list is ignored, and the next save of the settings drops it |
| `packages/core/src/application.ts`, `document.ts`, `index.ts` and `test-utils/mockApplication.ts` | Drop the plugin manager and the file extension |
| `packages/app/src/application.ts` and `index.ts` | Drop plugin loading and the plugin file group |
| `packages/builder/src/appBuilder.ts` | Drop default plugins and the page globals |
| `packages/web/src/index.ts` and `startupParams.ts` | Drop `?plugin=`, keep `?url=` and `?model=` |
| `public/sw.js` | Drop the `plugins/` rules |
| `packages/ai/src/skills/appGuide.ts` and the `get_ribbon` description in `packages/ai/src/tools/ribbonTools.ts` | Stop telling the assistant and outside AI tools about plugins |
| `README.md`, `CLAUDE.md` above the managed block, code comments that name plugins | Describe the app without plugins |

What stays: `jszip`, because `packages/app/src/commands/importExport.ts` uses it to export several parts. `AppGuideStore`, because the assistant's manual reads it and it can replace that manual without a change to the `ai` package. `CommandStore.unregisterCommand`, because many tests clean up with it. The `url` icon type and the `hr` element, because they are general parts of the element library with no tie to plugins.

What users lose: the macro editor, the visual programming editor, and loading a plugin from a link or a file. Macros saved in the browser stay in its `chili3d-macros` database, and nothing reads them. Saved documents are not affected, because no plugin adds a document type.

How it is tested:

- Unit tests: `?plugin=` is ignored and `?url=` still opens a file. A dropped `.chiliplugin` file is treated like any unsupported file, and a dropped `.cd` or STEP file still opens. The assistant's manual names no plugins. Settings saved with trusted domains still load.
- In a browser: the start makes no request for `plugins/` and logs no error, the Plugin tab is gone, a dropped `.chiliplugin` file does not run, exporting several parts still gives a zip file, and `?bridge=` still lists 30 tools.
- The update check described under "Done when".

### Group 2: languages

What goes: `zh-cn.ts`, `ru.ts` and `pt-br.ts` in `packages/i18n/src`, their registration and tests, and the language selector on the home page with its text and tests. A selector with one language has no use.

What depends on it, changed before the files are deleted:

- `I18n.isI18nKey` in `packages/core/src/i18n/i18n.ts` looks keys up in the Chinese texts. Without them every tool with a dropdown would fail. It reads the list of keys instead.
- `Config.language` is saved in the browser. A user who chose Chinese, Russian or Portuguese would see raw text keys. `I18n.changeLanguage` uses English when the saved language is not registered.
- `packages/ui/src/ribbon/commandContext.ts` throws one error in Chinese. It becomes English.
- `packages/ai/src/skills/appGuide.ts` tells users about a Language setting on the start screen. That goes.
- `public/index.html` describes the app partly in Chinese, in its description and keywords. Both become English. The author stays.
- `packages/ui/test/selectors.test.ts` also tests the theme and navigation selectors, so only its language part goes.
- `README.md` and `CLAUDE.md` list the languages.

What stays: the text key system, the `language` setting and `I18n.addLanguage`, so a language can be added later as one file.

What users lose: the interface in Chinese, Russian and Portuguese. Those users see English.

How it is tested:

- Unit tests: `isI18nKey` with only English registered, and every key has an English text. A saved `zh-CN` shows English and keeps the saved theme and navigation settings. The assistant's manual names no Language setting.
- In a browser: start with `zh-CN`, `ru` and `pt-BR` saved in turn and see English with no raw keys. Start in a browser set to Chinese and see English. Open a tool with a dropdown.

### Group 3: Chili3D's extras

What goes:

- The WeChat command, its button on the home page and in two ribbon tabs, and `public/images/wechat.jpg`.
- The performance test command, and the Manager tab, which holds nothing else.
- The video list on the home page, its styles and `public/videos.json`.
- The Bilibili link in `README.md`.

What depends on it:

- `packages/builder/src/ribbon.ts` and `packages/parametric/src/sketch/ribbon.ts` place their tabs before the Manager tab. Those anchors go, with the `before` field and its code, which nothing else sets. The tabs keep their order.
- `public/sw.js` treats two of these files as optional. With both groups gone nothing is optional, so that code goes too.

What stays: the GitHub link on the home page, which AGPL-3.0 needs (REL-3), and `public/iconfont.js`, a generated file. It also holds icons that nothing uses.

What users lose: the WeChat group, the performance test, and the videos. The app no longer contacts `hdslb.com` for video pictures when it starts.

How it is tested:

- Unit tests: the ribbon with all its additions is exactly Basic, Parametric and Sketch, with Sketch still shown only in a sketch, and the home page shows no videos and still links to the source.
- In a browser: the home page at a wide and a narrow window, the ribbon tabs in both modes, and the update check described under "Done when".

### Product requirements

One docs pull request in `paramorph-studio` changes `docs/product-requirements.md`:

| Requirement | Now | After |
| --- | --- | --- |
| FORK-13 | Four languages, use as is | English only |
| FORK-16 | Plugins, switch off at first | Plugins, remove |
| FORK-17 | Chili3D's extras, remove | Adds the videos, which it does not name today |
| ACC-10 | A test plugin can't read the session | Withdrawn, because the app loads no plugins |

The document does not define the word "withdrawn" today, so the same pull request adds it to the section on how to read the tables. The ACC-10 row stays, because IDs are fixed.

### Other plans that name these features

Two plans on unmerged branches build on what goes: `0018-change-preview.md` adds texts in all four languages, and `0019-never-lose-work.md` covers closing a document from a plugin and starting with `?plugin=`. Their branches belong to other work, so this plan does not edit them. A note on issues #18 and #19 says what changed once the first two pull requests are merged.

## Steps

- [x] Remove plugins and both editors: `refactor/remove-plugins`
- [ ] Remove Chinese, Russian and Portuguese: `refactor/remove-extra-languages`
- [ ] Change the product requirements: `docs/remove-unused-app-features` in `paramorph-studio`
- [ ] Remove Chili3D's extras, and move this plan to the archive: `refactor/remove-chili3d-extras`

## Done when

Each pull request:

- `npm test` and `npm run build` pass on Node 24, and `npm run test:scenarios` passes.
- `npx biome check .` reports no more errors than before the change.
- A search finds none of the names that the pull request removes: its deleted files, commands, text keys, exports and address parameters. The search leaves out `docs/manual`, `.plans` and the tests that prove a removed name is ignored.
- Drawing, saving, opening, STEP import and export, undo and the AI chat still work in a browser.

Pull requests 1 and 3 change the service worker, which no automated test runs. Both also pass this update check in a browser: visit the previous build, serve the new build at the same address, accept the update, then start without a network. The app starts, only the new cache is left, and the list of cached files names nothing that was removed.

At the end, the same measurements as in the inventory are posted on issue #25 beside the old ones:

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
- Three pull requests instead of one, so each can be reviewed and reverted alone.
- Pull requests 1 and 2 are marked as breaking, because a `?plugin=` link and a chosen language stop working.
- Macros saved in the browser are not deleted. Removing a user's data needs their consent, and the data does nothing.
- The Chinese manual stays unchanged until its future is decided.
