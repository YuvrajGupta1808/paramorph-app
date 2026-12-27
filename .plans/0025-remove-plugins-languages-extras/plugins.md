# Remove plugins and both editors

The first pull request, `refactor/remove-plugins`. The [overview](../0025-remove-plugins-languages-extras.md) holds the goal, the order and the checks every pull request passes.

## What goes

- `plugins/`: the macro editor, the visual programming editor and two examples.
- `public/plugins/` and `scripts/build-plugins.mjs`.
- `packages/app/src/pluginManager.ts` and `packages/core/src/plugin/`, with their three test files.
- `?plugin=`, `.chiliplugin` drag and drop, and the list of trusted domains with its dialog texts.
- The page globals `Chili3dCore` and `Chili3dElement`, which exist for plugins and macros.
- Helpers only the plugin manager calls: `I18n.combineTranslation`, `I18n.removeTranslation`, `Ribbon.combineRibbonTab`, `toBase64Img`, every icon type of a command except a plain icon name, and the `hr` element.
- The `helpText` field of a command, which only plugins set and nothing shows.
- `I18n.replaceTranslation` and `Ribbon.addRibbonCommand`. They belong to the same group of helpers and no app code calls them.

## What depends on it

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
| `README.md`, `CLAUDE.md` above the managed block, `biome.json`, code comments that name plugins | Describe the app without plugins |

## What stays

`jszip`, because `packages/app/src/commands/importExport.ts` uses it to export several parts. `AppGuideStore`, because the assistant's manual reads it and it can replace that manual without a change to the `ai` package. `CommandStore.unregisterCommand`, because many tests clean up with it. `IService.stop`, because the tests of the command and hotkey services clean up with it. `npm run build:types`, because it writes type declarations for every package, not only for plugins.

## What users lose

The macro editor, the visual programming editor, and loading a plugin from a link or a file. Macros saved in the browser stay in its `chili3d-macros` database, and nothing reads them. Saved documents are not affected, because no plugin in this repo adds a document type. A document that holds a type from someone else's plugin no longer opens.

## Tests

- Unit tests: `?plugin=` is ignored and `?url=` still opens a file. A dropped `.chiliplugin` file is treated like any unsupported file, and a dropped `.cd` or STEP file still opens. The assistant's manual names no plugins. Settings saved with trusted domains still load.
- In a browser: the start makes no request for `plugins/` and logs no error, the Plugin tab is gone, a dropped `.chiliplugin` file does not run, exporting several parts still gives a zip file, and `?bridge=` still lists 30 tools.
- The update check described in the [overview](../0025-remove-plugins-languages-extras.md#done-when).
