// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, test } from "@rstest/core";

describe("index.html", () => {
    test("should name no other host, so opening the app sends nothing to a third party", () => {
        const page = readFileSync(resolve(process.cwd(), "public/index.html"), "utf8");

        const externalUrls = page.match(/(?:https?:)?\/\/[\w-]+\.[\w.-]+/g);

        expect(page).toContain("<title>");
        expect(externalUrls).toBeNull();
    });
});
