// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { APP_ICON, APP_NAME, PubSub } from "@chili3d/core";
import { createMockApplication } from "@chili3d/core/test-utils";
import { afterEach, beforeEach, describe, expect, rs, test } from "@rstest/core";
import { Home } from "../src/home/home";
import { mustQuery } from "./_helpers/domHelpers";

async function renderHome(): Promise<Home> {
    const home = new Home(createMockApplication());
    await home.render();
    return home;
}

describe("Home", () => {
    const video = { date: "2026-12-01", thumbnail: "cube.png", title: "A cube", url: "cube.html" };
    const videos = { cases: { items: [] }, recent: { items: [video] } };

    beforeEach(() => {
        rs.stubGlobal(
            "fetch",
            rs.fn(async (_url: string) => new Response(JSON.stringify(videos))),
        );
    });

    afterEach(() => {
        rs.unstubAllGlobals();
    });

    test("should list the community videos", async () => {
        const home = await renderHome();

        expect(mustQuery(home, 'a[href="cube.html"]').textContent).toContain("A cube");
    });

    test("should show the name and the icon of the app", async () => {
        const home = await renderHome();

        expect(home.textContent).toContain(APP_NAME);
        expect(home.innerHTML).toContain(`"#${APP_ICON}"`);
    });

    test("should show the version of the app", async () => {
        const home = await renderHome();

        expect(home.textContent).toContain(`v${__APP_VERSION__}`);
    });

    test("should link to the source of the commit the app was built from", async () => {
        const home = await renderHome();

        const link = mustQuery(home, 'a[href*="github.com"]');
        expect(link.getAttribute("href")).toBe(
            `https://github.com/YuvrajGupta1808/paramorph-app/tree/${__SOURCE_COMMIT__}`,
        );
    });

    test("should offer the WeChat group", async () => {
        const publishSpy = rs.spyOn(PubSub.default, "pub").mockImplementation(() => {});
        try {
            const home = await renderHome();

            const wechatButton = [...home.querySelectorAll("button")].at(-1);
            wechatButton?.click();

            expect(publishSpy).toHaveBeenCalledWith("executeCommand", "wechat.group");
        } finally {
            publishSpy.mockRestore();
        }
    });
});
