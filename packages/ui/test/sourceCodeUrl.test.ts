// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { describe, expect, test } from "@rstest/core";
import { buildSourceCodeUrl } from "../src/sourceCodeUrl";

describe("buildSourceCodeUrl", () => {
    test("should point to the files of the given commit", () => {
        const commit = "c".repeat(40);

        const url = buildSourceCodeUrl(commit);

        expect(url).toBe(`https://github.com/YuvrajGupta1808/paramorph-app/tree/${commit}`);
    });

    test("should point to the repository page when the commit is unknown", () => {
        const url = buildSourceCodeUrl("");

        expect(url).toBe("https://github.com/YuvrajGupta1808/paramorph-app");
    });
});
