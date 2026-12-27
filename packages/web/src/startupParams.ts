// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

export interface StartupParams {
    readonly fileUrl: string | undefined;
}

/**
 * Parse the startup query string: `url` (falling back to `model`) points to a file to open.
 */
export function parseStartupParams(search: string): StartupParams {
    const params = new URLSearchParams(search);
    return {
        fileUrl: params.get("url") ?? params.get("model") ?? undefined,
    };
}
