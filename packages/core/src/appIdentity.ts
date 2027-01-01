// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

/** The icon of the app, as the id of a symbol in the page. */
export const APP_ICON = "icon-chili";

/**
 * The name of the app, wherever a person reads it. Package names, file formats and the keys of
 * the browser's storage do not use it, because saved work depends on those. `public/index.html`
 * and `public/manifest.webmanifest` repeat it, because those files cannot read a constant. The mouse
 * style `Chili3d` does not use it either, because the browser saves that name as a setting.
 */
export const APP_NAME = "Chili3D";
