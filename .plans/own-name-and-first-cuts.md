# Own name and icon, and the first four cuts

- Issue: none
- Status: Active
- Started: 2027-01-01

## Goal

The app is called Paramorph Studio and has its own icon. It is in English only, and the videos, the version label and the WeChat button are gone. Each of these six changes can be taken back alone.

## Out of scope

- The Plugin tab with both editors, the Manager tab, Snap, Tracking, Errors, the toolbar and every drawing tool stay. The larger removal in #26 stays a draft.
- Names that no user reads keep saying Chili3D: packages, file formats, the browser's storage and caches. Old drawings and saved settings depend on them.
- The license, the copyright notices, the author fields and the GitHub link stay.
- The title and the pictures of `README.md`.

## Approach

One commit for each change, so `git revert <commit>` takes back one and leaves the others. Git refuses such a revert when two commits changed the same or touching lines. A first commit moves those lines apart:

- The name and the icon become two constants, `APP_NAME` and `APP_ICON`, in `packages/core/src/appIdentity.ts`. Every place that shows one of them reads the constant, texts in `en.ts` included.
- In `public/sw.js` the video list and the WeChat picture get separate checks. They share one line today.
- `zh-cn.ts` falls back to the English texts, as `ru.ts` and `pt-br.ts` do. Without that, bringing the languages back would fail on texts that the other commits removed.
- Tests describe the version label, the videos and the WeChat button as they are. Each later commit turns its own test around.

The user sees one difference after this first commit: the welcome text says Chili3D, not chili3d.

| # | Commit | What changes, and what depends on it |
| --- | --- | --- |
| 1 | Languages | The three text files and the Language menu go. `I18n.isI18nKey` looks keys up in the Chinese texts today, so it reads the English ones first. `I18n.changeLanguage` shows English for a language that is not registered, such as one saved in a browser. Plugins bring texts in other languages, and today each one registers that language again, so the plugin manager skips languages the app does not have. The assistant's instructions say that labels are English. |
| 2 | Videos | The section, its styles, its texts, `public/videos.json` and the Bilibili link in `README.md` go. |
| 3 | Version | The label goes from the home page and the top bar. `__APP_VERSION__` stays for the plugin check, and the version in saved files is not touched. |
| 4 | WeChat | The command, its three buttons, its text and its picture go. |
| 5 | Name | `APP_NAME`, the page title, the installed app's name and the plugin version error change. The mouse style `Chili3d` is shown as Paramorph Studio, also by the assistant, and still saved as `Chili3d`. The home page gets one line that credits Chili3D and its author, with a link. |
| 6 | Icon | `APP_ICON` changes, so the home page, the top bar, the assistant's button and panel, and the fallback for a command without an icon follow. `public/favicon.svg` is the only drawing. The build puts it into the page as a symbol next to the other icons. The two PNG files for the installed app are rendered from it on a full square, with the drawing inside the area that phones do not cut off. |

The commit for the languages takes over work from the branch `refactor/remove-extra-languages`, which assumed that plugins were gone.

## Steps

- [ ] The preparation and the six changes, in one pull request
- [ ] A last commit in it updates the English guide, once #30 is merged, and moves this plan to the archive
- [ ] The product requirements in paramorph-studio: FORK-13, FORK-17 and BASE-9

If #30 is not merged by the time the code is approved, the guide follows in its own pull request.

## Done when

- `npx tsc --noEmit`, `npm test` and `npm run build` pass, and Biome reports nothing new in the code.
- New tests show:
  - English for a saved language that is gone, with the other settings kept
  - no second language after a plugin loads, and a plugin's own texts still found
  - a home page that requests nothing and shows no version, video or WeChat button
  - the name in the top bar, the page title and the manifest
  - the credit line
- Each of the six commits is reverted alone on a trial branch, with no conflict. The type check and the tests pass after each.
- In the built app, in a browser:
  - `zh-CN`, `ru` and `pt-BR` as the saved language, and a browser set to Chinese, show English with no raw keys
  - no request goes to Bilibili, and none to a host that the app did not use before. The Macro editor still loads its text editor from cdn.jsdelivr.net
  - the Plugin tab opens both editors, and the Manager tab is there
  - a drawing saved before the change opens with the same volume
- The icon is clear at 16 pixels in the light and the dark theme.

## Decisions

- The pull request is merged with a merge commit. This is an exception to the rule that work branches are squashed: a squash would join the six changes, and the owner asked to be able to take back each one alone. The branch rules of `develop` allow both.
- The guide changes in one commit of its own. Its pages name several of these features in one sentence, so split changes would conflict. Whoever takes back a change corrects the guide by hand.
- The code that switches languages stays, with the saved `language` setting and its listeners. A language can then come back as one file and a menu.
- Plugins keep their Chinese and Russian texts, which the app no longer reads. Every plugin in this repo has English texts. A plugin without them would show raw keys.
- The element helper `br` stays, although only the WeChat command used it. Plugins and saved macros can call everything in `@chili3d/element`.
- The icon is not added to `public/iconfont.js`. That file is generated and is one line, so every update from Chili3D would conflict. For the same reason the WeChat icon stays in it, unused.
- The icon is a symbol, not an image address, because the styles and the callers of `svg()` expect one.
