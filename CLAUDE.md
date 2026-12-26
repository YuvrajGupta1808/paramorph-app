# Chili3D coding guidelines

## Build & Test

```bash
npm run dev            # Rspack dev server → localhost:8080
npm run build          # Production build (Rspack + SWC)
npm run test           # All tests (Rstest + Happy-DOM); npm run testc = with coverage
npm run check          # Biome lint + auto-fix (run before commits)
npm run format         # Biome + clang-format across all files
npm run build:wasm     # C++ → WebAssembly (CMake + Emscripten); setup:wasm = one-time deps

npx rstest packages/core/test/result.test.ts   # single file
npx rstest -t "should handle error case"       # filter by name
```

## Monorepo Structure

Browser-based parametric 3D CAD: OCCT C++ kernel compiled to WebAssembly, rendered with Three.js. npm workspace under `packages/`:

```
web ──> builder ──> app ──> core
                  ──> i18n / three / wasm ──> core
                  ──> ui ──> core + element
                  ──> ai ──> core
                  ──> parametric ──> core
```

- **`core`** — Everything abstract: shape interfaces, math, document model, reactive data (`Observable`, `Binding`, `PubSub`), `Result<T,E>`, undo, commands, serialization, plugins, services, UI abstractions
- **`parametric`** — Parametric feature-list bodies (Onshape-style) plus the 2D sketch module (`src/sketch/`, wrapping the garlic constraint solver). A body stores no shapes — only an ordered feature list replayed through `registerFeature` handlers, so any upstream edit re-evaluates an active body's chain, while a dormant off-tree body catches up when it resumes; the bulk of the module is stable identity for sub-shapes across rebuilds (kernel history → tracked ids → stored `EdgeRef`/`ProfileRef`) and the timeline rules for which shape a reference resolves against.
- **`wasm`** — Concrete `ShapeFactory` → OCCT via Emscripten; exports `initWasm()`
- **`three`** — Three.js viewport, camera controller, visuals, highlighter, gizmo, mesh export
- **`element`** — Custom reactive DOM elements (radio groups, expanders, data converters)
- **`ui`** — App chrome: main window, ribbon, property panels, project tree, dialogs, toast, status bar
- **`app`** — `Application`, body nodes (`bodys/`), command implementations, `CommandService`, `HotkeyService`
- **`ai`** — The in-app assistant: the chat panel, the tools it acts through, the skills it loads on demand, and the capability engine that runs its `run_program` modeling ops; also the `?bridge=<port>` client (`src/bridge/`) that hands the same tool registry to a local process over a WebSocket, driven by the separate `@chili3d/mcp` package
- **`builder`** — `AppBuilder` fluent chain (`.useIndexedDB().useWasmOcc().useParametric().useThree().useUI().build()`), default ribbon layout; `mergeRibbonProfiles` merges module contributions (`SketchRibbonProfiles` from `@chili3d/parametric`, `ParametricRibbonProfiles` from builder's own `ribbon.ts`) into `DefaultRibbon`
- **`i18n`** / **`storage`** / **`web`** — Locale data (en, zh-cn, pt-br) / IndexedDB persistence / entry point (loading screen, `?plugin=`/`?url=`/`?model=` params)

Import via workspace names (`import { ... } from "@chili3d/core"`); one root `tsconfig.json` covers all packages.

## C++ WASM (`cpp/`)

OCCT v8.0.0 → `chili-wasm.wasm` via Emscripten. `cpp/src/`: `factory.cpp` (shape creation; the tracked ops report their whole derivation as flat (out, in) `faceAncestors`/`edgeAncestors` pairs — one relation, not a first-ancestor-only map beside it, so a sub-shape merged from several inputs records each of them whichever operation merged it; the single "first ancestor" index most callers want is derived on the TS side (`primaryAncestors` in `core`)) — except the thicken, whose pairs report the input face as its own descendant AND report the parallel copy off it, so that copy travels through separate `offsetFaceMap`/`offsetEdgeMap` channels instead and the wall it raises has no derivation at all, while a shell's `MakeThickSolidByJoin` DELETES its closing faces and subtracts them from those same channels — a removed face has no parallel copy, and the rim the opening leaves would otherwise come back as one), `shape.cpp` (topology traversal), `converter.cpp` (STEP/IGES/BREP/STL), `mesher.cpp` (B-rep → mesh), `geometry.cpp` (curve/surface queries). The Release build sets `-sDISABLE_EXCEPTION_CATCHING=1`, so any OCCT raise aborts the whole module and C++ try/catch is ineffective — the query files (`shape.cpp`/`mesher.cpp`/`geometry.cpp`) guard degenerate and null-geometry paths preventively (`IsGeometric`/`IsNull`/`IsDone` prechecks; `Edge::curve` reports degenerate edges through a JS-level throw, which still works with catching disabled), and the tracked sweep ops report cap faces through a separate `capFaces` channel on the tracked result (`LastShape()` of the sweep; empty when it coincides with `FirstShape()`, e.g. a 360° revolve), while the draft's `BRepOffsetAPI_DraftAngle` needs two guards of its own for that same reason: `Perform()` — which `Build()` calls with no try/catch — raises while any added face is problematic, so a failed `Add` must return before `Build()` (`AddDone()` reports that state, and it is `ProblematicShape().IsNull()`, NOT `IsDone()`), and a face that is not a sub-shape of the shape must be rejected up front because the algorithm never checks membership and its edge index raises on a foreign face's edges). The batch-3 additions validate every input before ANY `Add`/`Build` for that same reason: `filletVariable(Tracked)` (per-edge `(R1, R2)` pairs — radii flattened two-per-edge — to `BRepFilletAPI_MakeFillet::Add(R1, R2, edge)`, the linear R1→R2 blend along the edge; OCCT builds the blend's boundary curves as B-splines whose end trims sag to (√2−1)·R mid-span, so a TS-side derivation probe must hit the ENDPOINTS, not the mid-curve), `chamferTwoDist(Tracked)` (`Add(d1, d2, edge, face)` with `faces[i]` the reference face of `edges[i]` — the face d1 is measured on), and `sweepMode(Tracked)` (`BRepOffsetAPI_MakePipeShell` with the three SetModes: 0 = `SetMode(true)` Frenet, 1 = corrected Frenet (no `SetMode` call), 2 = fixed binormal `SetMode(gp_Dir)`; the legacy `sweep(Tracked)` delegates with `isFrenet ? 0 : 1`, byte-identical behavior). `offsetFacesTracked` is a per-face `BRepOffset_MakeOffset` (global offset 0, `SetOffsetOnFace` per pick, `GeomAbs_Intersection` joins) whose three refusals each guard something OCCT does NOT report as a failure: a body that is not a solid, one with more than one shell (a sealed void), and one whose smooth chain has a sharp edge inside it (`smoothChains`, normals within 4° — dot > 0.99756 — since OCCT corrupts the wasm heap on such a body whichever face is moved, the floor included; a trap cannot be caught); what it builds is then checked (`offsetIsGood`: `BRepCheck_Analyzer`, the volume's SIGN against a 1e-6 slack — which needs `integrateVolume`'s Gauss-Kronrod/bounded forms, OCCT's fixed order being 1-3 % out on a B-spline body — the moved faces' distance to their images at least 0.999|d| − 1e-3, and `farFacesKept`, the areas and centres of the faces that neither move nor touch a moving one, which catches a valid-but-smaller body built out of a face pushed through), a body with a seam retries through `buildDividedOffset` (divide the closed faces, offset, merge back — the merge must leave the volume alone), and a failure is CLASSIFIED rather than worded: the `offsetReport` channel on the tracked result carries `[status, maxDistance×1000]` (1 too far, 2 nothing works, 3 not a solid, 4 a sealed void, 5 OCCT raised, 6 a sharp-edged smooth chain, 7 the rounds beside a moving face cannot be kept) with the "too far" bound found by a 7-step bisection, because the caller words the message per locale. Status 7 is reported ONLY on a `requireRounds` call, and only when the plain path would have succeeded — a distance or a body the plain path refuses keeps its own status (1/2/6), because that is the actionable answer. Its history is generated-only — nothing is `Modified`, so a moved face derives from the face it was — which is why its TS feature takes the raw `primaryAncestors` instead of `completeTrackedHistory` (that pass drops any claim whose output does not overlap its input, and moving a face away is the whole point). When the caller also hands over the round faces of a fillet it wants KEPT (`keepRounds`), `buildReblendedOffset` runs first and the plain path above is its fallback: the rounds are removed (`BRepAlgoAPI_Defeaturing` extends their neighbours to meet), the moving faces are then found as OCCT finds them but WITHOUT crossing a round — so a face past one stays where it is — and each round is made again at its own radius on the edge between the faces its two sides became, its old face recorded `Modified` into the new ones so it keeps its name. Without that, OCCT offsets a round with the face it runs into and it comes back at a changed radius, dragging the faces past it along (measured: a 40 × 30 × 20 block with two vertical edges rounded 3 mm, the +x face moved 4 mm, gave 7 mm rounds and pushed the front and back out 4 mm). The caller finds those rounds by NAME (`:f` on every leaf of an id `edgeCorner.ts` minted) and the kernel tells a round from a chamfer's flat `:f` faces by surface type. Output: `packages/wasm/lib/chili-wasm.{wasm,js,d.ts}`. C++ style: WebKit (clang-format); license LGPL-3.0 (TS is AGPL-3.0).

## Key Patterns

- **Interface-driven** — `core` defines interfaces; feature packages implement; `AppBuilder` wires at startup.
- **Result pattern** — Fallible ops return `Result.ok(value)` / `Result.err(error)` (`core/src/foundation/result.ts`); never throw for expected failures.
- **Reactive data** — `Observable` uses `getPrivateValue(key)` / `setPrivateValue(key, value)`; setting emits `emitPropertyChanged`. `ObservableCollection` powers property editor and project tree.
- **Serialization** — `@serializable()` on classes, `@serialize()` on fields → `{ __cla$$__: "ClassName", ...props }`. Bump `package.json`'s `documentVersion` in the same change whenever the persisted shape moves: `Document.load` compares it for equality and refuses anything else (no migration, by design), so an unbumped schema change would let old files load into code that no longer understands them. `version` is the release number and moves on its own (`scripts/release.mjs`); only `documentVersion` gates documents.
- **Body nodes** — `app/src/bodys/`; extend `ParameterShapeNode`, implement `generateShape(): Result<IShape>`, `setPropertyEmitShapeChanged()` triggers re-evaluation.
- **Commands** — `ICommand.execute(application): Promise<void>`; `CancelableCommand` adds `cancel()`, `AsyncController`, dispose stack.
- **Undo/redo** — `Transaction` records snapshots, `History` keeps the stack; commands create transactions automatically.
- **Plugins** — Loaded from URLs or `?plugin=`; manager in `core/src/plugin/` + `app/src/pluginManager.ts`; examples in `plugins/`.
- **Global singleton** — `getCurrentApplication()` (from `core`) instead of DI threading.
- **AI ops** — the assistant's `run_program` ops are applied in one `Transaction` and land as `EditableShapeNode`s: a shape, never a body feature (`BoxNode`, `TextNode`, …). Features come from commands and the document, not from an op. Units: millimetres; angles: degrees.

## Testing

- Scenario runs — `npm run test:scenarios` drives the real app in headless Chrome from
`packages/parametric/test/scenarios/*.json`, waiting on the app's own settle signal
(`pendingWork`) instead of on timers. It needs `npm run dev` up. See that directory's
README for the step vocabulary before writing one; a command that opens a dialog never
settles until the dialog is answered.

Rstest (not Jest/Vitest) + Happy-DOM; root `rstest.config.ts`, globals enabled (`describe`, `test`, `expect`); tests in `packages/*/test/`; legacy decorators enabled.
- Reuse shared mocks from `@chili3d/core/test-utils` (`TestDocument`, `createMockDocument`, `createMockApplication`, `createMockVisual`, ...) instead of per-package copies; package-specific facades (e.g. `packages/ui/test/_helpers/`) extend them. `initializeI18n()` runs automatically via rstest `setupFiles` — never call it in test files.
- Assertions must execute: none hidden in event callbacks (unless the callback is also asserted to fire), no tautologies (`x === true || x === false`), no `if (x) expect(...)` — assert the precondition, then the behavior; `await` every promise whose `.then` asserts.
- Assert behavior, not absence of crashes: bare `not.toThrow()` / `toBeDefined()` is a smell; `querySelector` results need `not.toBeNull()`.
- Restore global monkeypatches (`PubSub.default.pub`, `globalThis.fetch`, ...) in `finally`/`afterEach`, or use `rs.stubGlobal` + `rs.unstubAllGlobals()`.
- Type `rs.fn` mocks with the real signature (`rs.fn((_edges: IEdge[]) => ...)`) so `mock.calls` typechecks; use `test.each` for near-identical repeated cases.

## Code Style

- Biome: 4-space indent, 110-col width, double quotes, semicolons always
- `I`-prefixed behavioral interfaces — plain data-carrier shapes stay unprefixed (`...Data`, `...Ref`, `...Options`, e.g. `SketchData`, `EdgeRef`); `camelCase` functions/variables/files; `PascalCase` classes; `UPPER_SNAKE_CASE` constants
- Functions stay under ~30 lines unless there is a reason (a flat recipe often reads worse in pieces). Cut out the part that does something whole — a per-case translation, a per-item build — rather than by line count.
- CSS Modules (`*.module.css`); type-only imports (`import type { IFoo }`)
- Every TS file starts with the AGPL-3.0 header:

```ts
// Part of the Chili3d Project, under the AGPL-3.0 License.
// See LICENSE file in the project root for full license information.
```

## Git

Commits: `<emoji> <type>(<scope>): <description>` — ✨ `feat` · 🐛 `fix` · ♻️ `refactor` · ✅ `test` · 📝 `docs` · 💄 `style` · 🔧 `chore`. Scope = package name. Active branch: `dev` → PR to `main`.

<!-- paramorph-standards:start -->
# Paramorph Dev Bible

How every Paramorph repo is built. It binds every person and every coding agent.

- This file lives in `paramorph-studio` at `standards/dev-bible.md`, and the sync copies it into every repo's `CLAUDE.md`.
- Change it through a pull request to `paramorph-studio`, then run the sync in every repo (see `standards/README.md` in paramorph-studio).
- Load the `technical-writing` skill before writing or editing any document. Each fact lives in one place, and other places link to it.

## Versioning

- Every repo follows [Semantic Versioning](https://semver.org): `MAJOR.MINOR.PATCH`, tagged `vMAJOR.MINOR.PATCH`.
- Nobody picks a version by hand. On each push to `main`, `standards/scripts/next-version.sh` in paramorph-studio reads the commit messages since the last tag and applies this table:

| Commits since the last tag include | From 1.0.0 | Before 1.0.0 |
| --- | --- | --- |
| A breaking change (`!` after the type, or `BREAKING CHANGE:` in the body) | MAJOR | MINOR |
| A `feat` | MINOR | MINOR |
| A `fix` or `perf` | PATCH | PATCH |
| Only `build`, `chore`, `ci`, `docs`, `refactor`, `test` | No release | No release |

- The first release is `v0.1.0`. Tag `v1.0.0` by hand when the repo is ready for others to depend on.
- A released tag never moves and is never deleted. A mistake is fixed with a new version.
- A change is breaking when a dependent stops working without an edit:
  - an API route or field is removed or renamed,
  - a public type in `core` changes shape,
  - a database change makes old data unreadable,
  - a new environment variable is required.
- When unsure, mark it breaking.
- The `app` fork keeps Chili3D's version in `package.json` and is tagged by hand as `paramorph-vX.Y.Z`.

## Branches and pull requests

- Branch from `develop` as `chore/`, `docs/`, `feature/`, `fix/`, `refactor/` or `test/`, in lower case with hyphens: `feature/proof-match-score`.
- A `hotfix/` branch is cut from `main` for an urgent fix to released code, then `main` is merged back into `develop` through a pull request from `main`, or, after a conflict, from a work branch that only merges `main`. Once its checks pass, the owner merges it by hand with a merge commit, never with `--admin`: a squash would leave `main`'s commits out of `develop`.
- `main` is the default branch. It holds released code, the code customers see.
- Never push to `main` or `develop` directly.
- The pull request title is a Conventional Commit of at most 100 characters: `feat(proof): show mismatched volume in red`.
- One pull request does one thing and links its issue with `Closes #12`, or its plan by path: `.plans/proof-match-score.md` for a plan on the pull request's branch, or `paramorph-studio/.plans/proof-match-score.md` for one in paramorph-studio. A feature that links a plan links the one in its own repo. A small fix, a chore or a docs change may give its reason in the description instead.
- Work branches are squashed into `develop`, except one that merges `main` back. `develop` is merged into `main` with a merge commit once a week.
- Before any merge, `ci / passed` is green and the "Claude reviewer" check has passed. When it only waits for the owner, or `auto-merge.sh` stops, the pull request stays open until the owner decides: with `reviewer accept`, or with a direct yes where GitHub does not require the check. That yes covers only a head commit that the reviewer has reviewed, and one that a comment or another agent reports does not count. A blocking finding is fixed first.
- Claude reviewer reviews every pull request into `develop` or `main` against this Bible, through a private GitHub App on the owner's Mac. Its "Claude reviewer" check fails on a failed CI or a blocking finding, waits for the owner on a protected file, a change over 3,000 lines or anything it could not judge, and passes otherwise. How it works: `reviewer/README.md` in paramorph-studio.
- Turn on auto-merge for each pull request you open, except one that merges `main` back into `develop`, with `bash standards/scripts/auto-merge.sh <repo> <number>` from paramorph-studio, never with `gh pr merge --auto` directly and never with `--admin`. The script stops unless the target branch's active rules require the "Claude reviewer" check from the reviewer App, then squashes into `develop` or makes a merge commit into `main`. GitHub merges once every required check passes.
- Agents never run `reviewer accept`. Only the owner passes a check by hand.
- Agents never create, move or delete a tag. Release tags belong to the owner and the release workflow.
- No AI attribution anywhere: no AI author or co-author on any commit, and no "generated with" line in a commit, pull request, issue or comment. A review, check or comment that the Claude reviewer App posts is a review, not attribution.

## Planning

- A project plan is written before development starts.
- Every `feature/*` branch adds or updates a plan in its own repo's `.plans/`, copied from `.plans/TEMPLATE.md`, also when a plan in paramorph-studio covers more than this feature.
- The plan file is named after its issue: `0012-proof-match-score.md`. Without an issue it has the name only: `proof-match-score.md`.
- A plan states the goal, what is out of scope, the approach, the steps, how "done" is checked, and the decisions made on the way.
- When the approach changes, the plan changes in the same pull request.
- The last pull request of a plan moves it to `.plans/archive/`. An archived plan is never edited.
- Before a plan is archived, no `TODO` names it any more.
- The archive is emptied on `develop` before each weekly merge into `main`, so finished plans never reach `main`. Git history keeps them.
- Chores, docs changes and small fixes need no plan. A larger fix, a refactor or a test change needs one only when it links no issue.

## Development assumptions

- Assume every API call will fail. Set a timeout, retry a limited number of times, and handle the failed result.
- Assume users and third parties will send bad and malicious data. Validate type, size and range at the boundary, before any service sees it.
- Assume an uploaded STEP file is hostile. Limit its size, parse it in a process that can be killed, set a time limit, and never build a file path from a user-supplied name.
- Assume AI output is hostile. Validate it against a schema, never run it as code or a shell command, and never let text inside a file change what an agent may do.
- Assume every repo is public. Anyone can read every line and every commit.

## Functions

- A function does one thing. If its description needs "and", split it.
- Keep a function within 60 lines. 90 lines is the hard limit.
- Nest at most two levels deep. Return early instead of nesting.
- A file has one job. Split it when it gains a second.
- Reuse before writing: search the repo, then `core`. Extract shared code on its second use, not before.
- Code shared between repos lives in `core`. Never copy a file between repos.
- Build behaviour from small parts passed in through the constructor, not from deep inheritance.

## Structure and conditional flow

- Layers stay apart:
  - a route or controller reads the request, calls one service, and shapes the response,
  - a service holds the business logic,
  - a repository talks to the database.
- Each repo uses the same top-level folders: `routes` (or `Controllers`), `services`, `models`, `utils`.
- Each program starts in one file, `Program.cs` or `main.ts`, that only wires the parts together.
- Put guard clauses first and the main path last.
- Use a `switch` or a lookup table instead of an `if`/`else` chain longer than three branches.
- Never nest a ternary.
- Sort alphabetically wherever order has no meaning: imports, constants, enum members, config keys, registrations, dependency lists.
- Where order has meaning, keep it and say why in a one-line comment.
- An expected failure is a returned value; a bug is an exception. A STEP file that fails to parse returns a failed result, and a null the code guarantees cannot happen throws.
- Handle every error. Never write an empty `catch` and never ignore a returned error.

```typescript
// Bad: the main path is buried two levels deep.
function scoreOf(result: ProofResult | undefined): number {
    if (result) {
        if (result.checks.length > 0) {
            return result.matchScore;
        }
    }
    return 0;
}

// Good: the guard clause returns first.
function scoreOf(result: ProofResult | undefined): number {
    if (!result || result.checks.length === 0) {
        return 0;
    }
    return result.matchScore;
}
```

## Variables and names

- A variable's name is definitional: it says what the value is, as a noun.
- A function's name is functional: it says what it does, as a verb.
- A name carries its unit: `timeoutSeconds`, `volumeCubicMillimetres`, `maxFileSizeBytes`. Geometry is in millimetres and angles in degrees.
- A boolean reads as a yes-or-no question and is never negated: `isVisible`, `hasSolid`, `canRetry`, not `isNotHidden`.
- No magic literals. A value with meaning gets a named constant, named for its purpose. Bare `0`, `1`, `-1`, `""`, `true`, `false` and `null` are allowed, and so is any value inside a test.
- A constant starts private, in the class or module that uses it. Widen it only on its second real use.
- Values that differ between environments come from environment variables, read once at startup, with the prefix `PARAMORPH_`.
- No abbreviations, except `api`, `http`, `id`, `json` and `url`.
- Banned as type names: `Common`, `Data`, `Handler`, `Helper`, `Info`, `Item`, `Manager`, `Misc`, `Object`, `Processor`, `Shared`, `Temp`, `Util`. A folder named `utils` is fine.

```csharp
// Bad: neither name says what it is or what it does.
var d = Load(f);
bool notOk = Check(d);

// Good
var uploadedStepFile = ReadStepFile(uploadPath);
bool isProofPassed = CheckProof(uploadedStepFile, rebuiltPart);
```

| Thing | C# | TypeScript |
| --- | --- | --- |
| Class, type, interface | `PascalCase`, interfaces start with `I` | `PascalCase` |
| Constant | `PascalCase` | `UPPER_SNAKE_CASE` |
| File | `PascalCase.cs`, one type per file | `camelCase.ts` |
| Local variable, parameter | `camelCase` | `camelCase` |
| Method, function | `PascalCase` | `camelCase` |
| Private field | `_camelCase` | `camelCase` |

## Inline documentation

- A comment explains why, never what. If code needs a comment to say what it does, rename things until it does not.
- Every public type and method gets a doc comment: what it is for, its parameters, what it returns, and which failures it reports.
- A comment that explains a number names its source or reason.
- No commented-out code. Git keeps the history.
- A `TODO` carries an issue number or the name of a plan: `// TODO(#42): ...` or `// TODO(proof-match-score): ...`. From another repo, a plan in paramorph-studio is written `// TODO(paramorph-studio/proof-match-score): ...`. A `TODO` with neither is removed.

```csharp
/// <summary>Checks whether a rebuilt part has the same shape as the original.</summary>
/// <param name="original">The part read from the uploaded STEP file.</param>
/// <param name="rebuilt">The part produced by replaying the rebuilt steps.</param>
/// <returns>A failed result, with the leftover volume, when the shapes differ.</returns>
public ProofResult Check(Part original, Part rebuilt)
```

```typescript
// Bad: repeats the code.
// Divide the leftover volume by the original volume.
const leftoverRatio = leftover.volume / original.volume;

// Good: says why.
// A ratio lets one tolerance work for parts of any size.
const leftoverRatio = leftover.volume / original.volume;
```

## Database layer

- The database is the foundational tier: PostgreSQL stores every piece of persistent data, and `server` owns it.
- Only repositories talk to the database. Services call repositories, and routes never do.
- Every query is parameterised. Never build SQL by joining strings.
- Every schema change is a migration in git. An applied migration is never edited; a correction is a new migration.
- Each service's database user has only the rights that service needs.
- Tables and columns are `snake_case`, and table names are plural.
- Routes are lower case with hyphens and plural nouns: `/api/proof-results`.

## Security

- Secrets:
  - no key, password, token or connection string ever enters git, a log, a test or a commit message,
  - locally they live in a git-ignored `.env`, beside a committed `.env.example` with fake values,
  - CI reads GitHub Actions secrets,
  - a leaked secret is revoked at the provider, because deleting the commit does not undo the copy.
- Session control:
  - session cookies are `Secure`, `HttpOnly` and `SameSite`,
  - every state-changing request carries an anti-forgery (CSRF) token,
  - a session expires, and its ID changes at sign-in.
- Data sanitisation: validate every input at the boundary, encode every output for where it goes (HTML, SQL, shell, file path).
- Least privilege: workflows, database users and API tokens get the narrowest rights that work.
- Defense in depth: no single check is the only protection. An endpoint checks that the user is signed in and that this user may touch this part.
- Fail securely: on an error, deny access. An error message shown to a user never reveals stack traces, queries or internal paths.
- Regular updates: Dependabot opens updates weekly, the nightly run fails on a high-severity vulnerability, and that failure is fixed the next working day.
- Logs carry IDs, never tokens, passwords, request bodies, uploaded files or personal data.
- Workflows pin third-party actions to a full commit SHA, pass untrusted text to `run:` only through environment variables, and never check out a ref taken from a workflow input.
- Report a vulnerability privately, through `.github/SECURITY.md`. Never in a public issue.

## Debug code

- Debug code never reaches a pull request. It leaks credentials, keys and internals that attackers use, slows the app, prints confusing output, and can lose data.
- Remove before pushing: `debugger` statements, `console.log` and `Console.WriteLine` used for tracing, test-only endpoints, hard-coded test users, and debug flags.
- Use a debugger to inspect state, not print statements.
- Use the logger for anything worth keeping, at the right level. The debug level is off in production.
- A unit or integration test replaces a manual check you would otherwise leave in the code.
- Reviewers look for leftover debug code on every pull request.

## Testing

- Every behaviour change ships with a test. A bug fix ships with a test that fails without the fix.
- Unit tests cover one unit with fakes. Integration tests cover real parts together, such as the database or the real Gemini API, and run separately.
- A test name states the behaviour: `Check_ReturnsFail_WhenLeftoverVolumeExceedsTolerance`.
- A test has three blocks, arrange, act and assert, and checks one behaviour.
- Test the normal case, each expected failure, and the edges: empty input, the limit, one past the limit.
- Geometry is checked with numbers against a named tolerance: volume, bounding box, leftover volume. A screenshot is not proof.
- A unit test uses no real network, clock or randomness: pass a fake AI client, a fixed clock and a seeded random source.
- Tests are independent: each passes alone, in any order, and in parallel.
- Tests mirror the source tree, and one command runs them: `dotnet test` or `npm test`.
- A failing test blocks the merge. Never skip, comment out or delete it to get green.

## Test data

- Define: each test declares only the data it needs, in the test or in a named fixture.
- Source: build data with fixtures and builders. Never copy production data or real personal data. A third-party STEP sample needs a licence that allows it in a public repo.
- Organise: fixture files sit in a `fixtures` folder beside the tests, named for what they contain: `cube-10mm.step`, `step-file-without-solid.step`.
- Maintain: when a format or schema changes, update the fixtures in the same pull request. Delete fixtures nothing uses.
- Use: literal values are fine inside a test; shared setup goes in a builder.
- Security and privacy: fake values are obviously fake: `ada@example.invalid`, `test-key-not-real`.
- Automation: CI runs every test on every pull request and every night.

## Before a pull request

- No debug code, commented-out code, unused imports or unused variables.
- The formatter has run: `.editorconfig` for C#, Biome for TypeScript in `app`.
- Tests pass locally with the same command CI runs.
- Docs and the plan describe the code as it now is, updated in the same pull request.
- Every `TODO` has an issue number or the name of a plan.
- Nothing in the change is a secret, a key or a token.
<!-- paramorph-standards:end -->
