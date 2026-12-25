// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.

import { execFileSync } from "node:child_process";

const COMMIT_PATTERN = /^[0-9a-f]{40}$/;
const COMMIT_VARIABLE = "PARAMORPH_SOURCE_COMMIT";
const GIT_TIMEOUT_MILLISECONDS = 10_000;

/** Runs git with the given arguments and returns its trimmed output. Throws when git fails. */
export type GitRunner = (gitArguments: string[]) => string;

/**
 * Creates a runner for git commands in one directory.
 * @param directory The directory git runs in.
 * @returns A runner that throws when git is missing, fails or times out.
 */
export function createGitRunner(directory: string): GitRunner {
    return (gitArguments) =>
        execFileSync("git", gitArguments, {
            cwd: directory,
            encoding: "utf8",
            stdio: ["ignore", "pipe", "pipe"],
            timeout: GIT_TIMEOUT_MILLISECONDS,
        }).trim();
}

/**
 * Finds the published commit a build is made from, so the app can link to its own source.
 * @param environment The environment variables. `PARAMORPH_SOURCE_COMMIT` overrides git.
 * @param runGit Runs git in the repository being built.
 * @param warn Reports why a build has no published commit.
 * @returns The full commit SHA, or an empty string when no published commit matches the build.
 * @throws When `PARAMORPH_SOURCE_COMMIT` is set to anything but a full commit SHA.
 */
export function resolveSourceCommit(
    environment: Record<string, string | undefined>,
    runGit: GitRunner,
    warn: (message: string) => void,
): string {
    const configuredCommit = environment[COMMIT_VARIABLE];
    if (configuredCommit) {
        return validateCommit(configuredCommit);
    }
    try {
        return readPublishedCommit(runGit, warn);
    } catch (error) {
        warnMissingCommit(warn, `git failed: ${error instanceof Error ? error.message : String(error)}`);
        return "";
    }
}

function validateCommit(commit: string): string {
    if (!COMMIT_PATTERN.test(commit)) {
        throw new Error(`${COMMIT_VARIABLE} must be a full 40-character commit SHA in lower case`);
    }
    return commit;
}

function readPublishedCommit(runGit: GitRunner, warn: (message: string) => void): string {
    if (runGit(["status", "--porcelain", "--untracked-files=no"]) !== "") {
        warnMissingCommit(warn, "tracked files have uncommitted changes");
        return "";
    }
    // A commit that was never pushed has no page on GitHub, so its link would be a 404.
    if (runGit(["for-each-ref", "--contains", "HEAD", "--count=1", "refs/remotes"]) === "") {
        warnMissingCommit(warn, "no remote branch contains the current commit");
        return "";
    }
    return validateCommit(runGit(["rev-parse", "HEAD"]));
}

function warnMissingCommit(warn: (message: string) => void, reason: string): void {
    warn(
        `[source-commit] The GitHub links will open the repository page, not an exact commit: ${reason}. ` +
            `Set ${COMMIT_VARIABLE} before publishing this build.`,
    );
}
