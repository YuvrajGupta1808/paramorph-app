// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { createMockApplication } from "@chili3d/core/test-utils";
import { afterEach, beforeEach, describe, expect, rs, test } from "@rstest/core";
import { Home } from "../src/home/home";
import { mustQuery } from "./_helpers/domHelpers";

describe("Home", () => {
    beforeEach(() => {
        const emptyVideos = { cases: { items: [] }, recent: { items: [] } };
        rs.stubGlobal(
            "fetch",
            rs.fn(async (_url: string) => new Response(JSON.stringify(emptyVideos))),
        );
    });

    afterEach(() => {
        rs.unstubAllGlobals();
    });

    test("should link to the source of the commit the app was built from", async () => {
        const home = new Home(createMockApplication());

        await home.render();

        const link = mustQuery(home, 'a[href*="github.com"]');
        expect(link.getAttribute("href")).toBe(
            `https://github.com/YuvrajGupta1808/paramorph-app/tree/${__SOURCE_COMMIT__}`,
        );
    });
});
