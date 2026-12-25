// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

const REPOSITORY_URL = "https://github.com/YuvrajGupta1808/paramorph-app";

/**
 * Builds the link that offers users the source of the app they are running, as AGPL-3.0 section 13 requires.
 * @param commit The full SHA of the commit the app was built from, or an empty string when unknown.
 * @returns The GitHub page of that commit's files, or the repository page when the commit is unknown.
 */
export function buildSourceCodeUrl(commit: string): string {
    if (commit === "") {
        return REPOSITORY_URL;
    }
    return `${REPOSITORY_URL}/tree/${commit}`;
}
