# Remove Chili3D's extras

The last pull request, `refactor/remove-chili3d-extras`. The [overview](../0025-remove-plugins-languages-extras.md) holds the goal, the order and the checks every pull request passes.

## What goes

- The WeChat command, its button on the home page and in two ribbon tabs, and `public/images/wechat.jpg`.
- The performance test command, and the Manager tab, which holds nothing else.
- The video list on the home page, its styles and `public/videos.json`.
- The Bilibili link in `README.md`.
- The `br` element helper, which only the WeChat command used.

## What depends on it

- `packages/builder/src/ribbon.ts` and `packages/parametric/src/sketch/ribbon.ts` place their tabs before the Manager tab. Those anchors go, with the `before` field and its code, which nothing else sets. The tabs keep their order.
- `public/sw.js` treats two of these files as optional. With both groups gone nothing is optional, so that code goes too.

## What stays

The GitHub link on the home page, which AGPL-3.0 needs (REL-3), and `public/iconfont.js`, a generated file. It also holds icons that nothing uses.

## What users lose

The WeChat group, the performance test, and the videos. The app no longer contacts `hdslb.com` for video pictures when it starts.

## Tests

- Unit tests: the ribbon with all its additions is exactly Basic, Parametric and Sketch, with Sketch still shown only in a sketch, and the home page shows no videos and still links to the source.
- In a browser: the home page at a wide and a narrow window, the ribbon tabs in both modes, and the update check described in the [overview](../0025-remove-plugins-languages-extras.md#done-when).
