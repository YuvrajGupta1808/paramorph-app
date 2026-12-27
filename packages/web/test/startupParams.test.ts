// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { parseStartupParams } from "../src/startupParams";

describe("parseStartupParams", () => {
    test("should return undefined fileUrl when no params", () => {
        expect(parseStartupParams("")).toEqual({ fileUrl: undefined });
    });

    test("should ignore plugin params", () => {
        const result = parseStartupParams("?plugin=https://example.com/my-plugin.js&url=model.step");
        expect(result).toEqual({ fileUrl: "model.step" });
    });

    test("should parse url param as fileUrl", () => {
        expect(parseStartupParams("?url=https%3A%2F%2Fexample.com%2Fmodel.step")).toEqual({
            fileUrl: "https://example.com/model.step",
        });
    });

    test("should parse model param as fileUrl", () => {
        expect(parseStartupParams("?model=https%3A%2F%2Fexample.com%2Fmodel.brep")).toEqual({
            fileUrl: "https://example.com/model.brep",
        });
    });

    test("should prefer url over model when both are present", () => {
        const result = parseStartupParams("?url=from-url.step&model=from-model.step");
        expect(result).toEqual({ fileUrl: "from-url.step" });
    });

    test("should ignore unrelated params", () => {
        expect(parseStartupParams("?foo=1&bar=2")).toEqual({ fileUrl: undefined });
    });
});
