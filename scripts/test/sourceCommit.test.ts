// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, rs, test } from "@rstest/core";
import { createGitRunner, type GitRunner, resolveSourceCommit } from "../sourceCommit";

const CONFIGURED_COMMIT = "a".repeat(40);
const HEAD_COMMIT = "b".repeat(40);

function createFakeGit(overrides: Record<string, string> = {}): GitRunner {
    const outputs: Record<string, string> = {
        "for-each-ref": `${HEAD_COMMIT} commit refs/remotes/origin/develop`,
        "ls-files": "",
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

    test("should use git when the configured commit is empty, as in a Docker build that sets none", () => {
        const environment = { PARAMORPH_SOURCE_COMMIT: "" };

        const commit = resolveSourceCommit(environment, createFakeGit(), createWarn());

        expect(commit).toBe(HEAD_COMMIT);
    });

    test.each([
        ["a branch name", "main"],
        ["in upper case", "A".repeat(40)],
        ["one character short", "a".repeat(39)],
        ["one character long", "a".repeat(41)],
        ["a path", `../${CONFIGURED_COMMIT}`],
    ])("should reject a configured commit that is %s", (_description, configuredCommit) => {
        const environment = { PARAMORPH_SOURCE_COMMIT: configuredCommit };

        const resolve = () => resolveSourceCommit(environment, createFakeGit(), createWarn());

        expect(resolve).toThrow("PARAMORPH_SOURCE_COMMIT must be a full 40-character commit SHA");
    });

    test.each([
        ["tracked files changed", { status: " M package.json" }, "Commit and push them first"],
        ["a build folder holds an untracked file", { "ls-files": "public/new.svg" }, "or delete them"],
        ["the commit is not pushed", { "for-each-ref": "" }, "Push it first"],
    ])("should warn and return no commit when %s", (_description, overrides, remedy) => {
        const warn = createWarn();

        const commit = resolveSourceCommit({}, createFakeGit(overrides), warn);

        expect(commit).toBe("");
        expect(warn).toHaveBeenCalledTimes(1);
        expect(warn.mock.calls[0][0]).toContain(remedy);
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

describe("resolveSourceCommit in a real repository", () => {
    const TRACKED_FILE = "tracked.txt";
    let directory: string;
    let runGit: GitRunner;

    beforeEach(() => {
        // Git sets GIT_DIR and others for its hooks, and they would point these commands at the real repository.
        for (const name of Object.keys(process.env).filter((key) => key.startsWith("GIT_"))) {
            rs.stubEnv(name, undefined);
        }
        directory = mkdtempSync(join(tmpdir(), "source-commit-"));
        runGit = createGitRunner(directory);
        writeFileSync(join(directory, TRACKED_FILE), "original");
        runGit(["init", "--quiet"]);
        runGit(["config", "user.name", "Ada"]);
        runGit(["config", "user.email", "ada@example.invalid"]);
        runGit(["config", "commit.gpgsign", "false"]);
        runGit(["add", TRACKED_FILE]);
        runGit(["commit", "--quiet", "--no-verify", "--message", "first"]);
    });

    afterEach(() => {
        rmSync(directory, { force: true, recursive: true });
        rs.unstubAllEnvs();
    });

    function publishHead(): string {
        runGit(["update-ref", "refs/remotes/origin/develop", "HEAD"]);
        return runGit(["rev-parse", "HEAD"]);
    }

    test("should return the commit when a remote branch contains it, ignoring untracked files the build does not read", () => {
        const publishedCommit = publishHead();
        writeFileSync(join(directory, "untracked.txt"), "new");

        const commit = resolveSourceCommit({}, runGit, createWarn());

        expect(commit).toBe(publishedCommit);
    });

    test("should return no commit when only a local branch contains it", () => {
        publishHead();
        runGit(["commit", "--quiet", "--no-verify", "--allow-empty", "--message", "second"]);

        const commit = resolveSourceCommit({}, runGit, createWarn());

        expect(commit).toBe("");
    });

    test("should return no commit when a folder the build reads holds an untracked file", () => {
        publishHead();
        mkdirSync(join(directory, "public"));
        writeFileSync(join(directory, "public", "untracked.txt"), "new");

        const commit = resolveSourceCommit({}, runGit, createWarn());

        expect(commit).toBe("");
    });

    test("should return no commit when a tracked file changed", () => {
        publishHead();
        writeFileSync(join(directory, TRACKED_FILE), "changed");

        const commit = resolveSourceCommit({}, runGit, createWarn());

        expect(commit).toBe("");
    });
});
