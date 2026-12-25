// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { describe, expect, rs, test } from "@rstest/core";
import { type GitRunner, resolveSourceCommit } from "../sourceCommit";

const CONFIGURED_COMMIT = "a".repeat(40);
const HEAD_COMMIT = "b".repeat(40);

function createFakeGit(overrides: Record<string, string> = {}): GitRunner {
    const outputs: Record<string, string> = {
        "for-each-ref": `${HEAD_COMMIT} commit refs/remotes/origin/develop`,
        "rev-parse": HEAD_COMMIT,
        status: "",
        ...overrides,
    };
    return ([subcommand]) => outputs[subcommand];
}

function createWarn() {
    return rs.fn((_message: string) => {});
}

describe("resolveSourceCommit", () => {
    test("should return the checked-out commit when it is clean and published", () => {
        const warn = createWarn();

        const commit = resolveSourceCommit({}, createFakeGit(), warn);

        expect(commit).toBe(HEAD_COMMIT);
        expect(warn).not.toHaveBeenCalled();
    });

    test("should prefer the configured commit over git", () => {
        const environment = { PARAMORPH_SOURCE_COMMIT: CONFIGURED_COMMIT };

        const commit = resolveSourceCommit(environment, createFakeGit(), createWarn());

        expect(commit).toBe(CONFIGURED_COMMIT);
    });

    test.each([
        ["a branch name", "main"],
        ["one character short", "a".repeat(39)],
        ["one character long", "a".repeat(41)],
        ["a path", `../${CONFIGURED_COMMIT}`],
    ])("should reject a configured commit that is %s", (_description, configuredCommit) => {
        const environment = { PARAMORPH_SOURCE_COMMIT: configuredCommit };

        const resolve = () => resolveSourceCommit(environment, createFakeGit(), createWarn());

        expect(resolve).toThrow("PARAMORPH_SOURCE_COMMIT must be a full 40-character commit SHA");
    });

    test.each([
        ["tracked files changed", { status: " M package.json" }, "uncommitted changes"],
        ["the commit is not pushed", { "for-each-ref": "" }, "no remote branch"],
    ])("should warn and return no commit when %s", (_description, overrides, reason) => {
        const warn = createWarn();

        const commit = resolveSourceCommit({}, createFakeGit(overrides), warn);

        expect(commit).toBe("");
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain(reason);
    });

    test("should warn and return no commit when git fails", () => {
        const warn = createWarn();
        const runGit: GitRunner = () => {
            throw new Error("not a git repository");
        };

        const commit = resolveSourceCommit({}, runGit, warn);

        expect(commit).toBe("");
        expect(warn.mock.calls[0][0]).toContain("not a git repository");
    });
});
