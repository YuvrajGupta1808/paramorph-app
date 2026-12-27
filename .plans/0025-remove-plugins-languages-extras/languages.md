# Remove every language except English

The second pull request, `refactor/remove-extra-languages`. The [overview](../0025-remove-plugins-languages-extras.md) holds the goal, the order and the checks every pull request passes.

## What goes

`zh-cn.ts`, `ru.ts` and `pt-br.ts` in `packages/i18n/src`, their registration and tests, and the language selector on the home page with its text and tests. A selector with one language has no use.

## What depends on it

These change before the files are deleted:

- `I18n.isI18nKey` in `packages/core/src/i18n/i18n.ts` looks keys up in the Chinese texts. Without them every tool with a dropdown would fail. It reads the list of keys instead.
- `Config.language` is saved in the browser. A user who chose Chinese, Russian or Portuguese would see raw text keys. `I18n.changeLanguage` uses English when the saved language is not registered.
- `packages/ui/src/ribbon/commandContext.ts` throws one error in Chinese. It becomes English.
- `packages/ai/src/skills/appGuide.ts` tells users about a Language setting on the start screen. That goes.
- `appGuide.ts`, `packages/ai/src/llm/prompt.ts` and `packages/ai/src/tools/ribbonTools.ts` say that button names are in the user's language. They say instead that the names are English and are quoted as shown. The assistant still replies in the user's language.
- `public/index.html` describes the app partly in Chinese, in its description and keywords. Both become English. The author stays.
- `packages/ui/test/selectors.test.ts` also tests the theme and navigation selectors, so only its language part goes.
- `README.md` and `CLAUDE.md` list the languages.

## What stays

The text key system, the `language` setting, `I18n.addLanguage`, `I18n.getLanguages` and the display name of a language. With them a language can be added later: one file of texts, its registration in `packages/i18n/src/index.ts`, and a way to choose it. The test setup also uses `I18n.getLanguages`.

## What users lose

The interface in Chinese, Russian and Portuguese. Those users see English.

## Tests

- Unit tests: `isI18nKey` with only English registered, and every key has an English text. A saved language that no longer exists shows English and keeps the saved theme and navigation settings. The assistant's manual names no Language setting, and neither it nor the assistant's instructions speak of button names in the user's language.
- In a browser: start with `zh-CN`, `ru` and `pt-BR` saved in turn and see English with no raw keys. Start in a browser set to Chinese and see English. Open a tool with a dropdown.
