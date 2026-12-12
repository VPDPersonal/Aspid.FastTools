---
name: asp-ft-player-builds
description: Build and run release players of Aspid.FastTools on macOS in one command - Mac Mono, Mac IL2CPP (Managed Stripping Level Minimal and High) and the iOS Simulator - and check that SerializableType resolves its stored names and that ENABLE_PROFILER is off. Covers the "player builds" items of the release checklist. - `/asp-ft-player-builds`, `/asp-ft-player-builds 6000.3.26f1`.
argument-hint: "[unity-version]"
disable-model-invocation: true
---

# Player builds

The argument is the Unity version. No argument → the minimum: the first version of `UNITY_VERSIONS` in
`.github/workflows/ci.yml`.

## When

- The manual QA of a **stable** release, before the merge of the release PR: the items "player builds on Mono and
  IL2CPP", "non-development build", "IL2CPP stripping and `SerializableType`" and "one standalone and one AOT target"
  of `.github/ISSUE_TEMPLATE/release_checklist.yml`.
- A change to `SerializableType`, the type lookup, the profiler marker generator or `ENABLE_PROFILER` code.

## Run

Run it on the branch under test: for a release, a worktree of `chore/release-<version>`. The script builds the
package of its own checkout.

```bash
scripts/player-builds.sh [--targets <list>] [--ios-build-only] <scratch>/player-builds [unity-version]

# Run just the macOS Mono baseline.
scripts/player-builds.sh --targets mac-mono <scratch>/player-builds [unity-version]
```

- `<scratch>/player-builds` must not exist or be empty. It gets `Project/`, `Builds/` and `Logs/`.
- Run it in the background: all four targets take about 3–4 minutes.
- Pass `--targets` first to run a subset.
- It needs an Apple Silicon Mac (the players are arm64), the Unity Editor of the version, its modules `mac-il2cpp`
  and `ios`, and Xcode for `ios-sim`. A missing module skips its target and prints the Unity CLI command that installs
  it. Ask the user before you run an install: it downloads gigabytes.
- The iOS run creates a temporary iPhone simulator and deletes it on exit. It leaves existing devices alone.
  When the host requires its device tools, pass `--ios-build-only`. Install the printed app on a dedicated
  simulator and run it through the host's tools. The `pending` row only verifies the build. Check the resulting
  player log before closing iOS QA.

## Read the table

```
TARGET               BUILD      ERR/WARN  AOTCHECK   PROFILER  REFERENCE MISSING
mac-mono             Succeeded  0/0       5/5        off dev=off none
```

- `BUILD`: the `BuildReport` result. `xcodebuild-failed`: Unity made the Xcode project, Xcode did not build it.
- `ERR/WARN`: the errors and warnings of the `BuildReport`.
- `AOTCHECK`: the required fields that resolved in the player, out of all. Required are a `[Preserve]` class,
  `Transform`, `List<int>`, and `LinePattern` of the Types sample (`samplePattern`, and `samplePatternInstance` for
  its instance): each must resolve on every target. The sample patterns carry `[Preserve]`, so a `MISSING` there means
  that the sample lost it. Each named field must have exactly one successful result. `no-run` means the
  completion marker is missing or duplicated. `invalid` means an unexpected or duplicate field was logged.
  `plain-failed` means the lower-stripping baseline failed.
- `PROFILER`: the player must report `ENABLE_PROFILER` off. The build report must omit `BuildOptions.Development`,
  and the macOS player must report `Debug.isDebugBuild` false.
- `REFERENCE MISSING`: reference fields that did not resolve.
  - `plain`, a class referenced only by its stored name: the linker removes it from Managed Stripping Level Medium up.
    The XML docs of `SerializableTypeBase` say so. On `mac-mono` and `mac-il2cpp-minimal`, the script requires
    exactly one successful `plain` result. Higher-stripping targets report it for information.
  - `strippedEngine`, `BoxCollider`: on every IL2CPP target Strip Engine Code removes the physics module, which the
    check scene does not use.

The exit code is 1 when a target is skipped or fails. In build-only mode it covers the requested build without
claiming an iOS runtime pass. The logs are in `Logs/`: `unity-*.log` for the builds,
`run-*.log` for the players, `xcodebuild-ios-sim.log`. The iOS Simulator player is always a development engine build,
  so its log says "Build type 'Development'" and `debug=True`. Its release check uses the build report.

## Report

Write the report in Russian. Keep it short:

1. The first line: the verdict, the Unity version and the commit.
2. The table as the script printed it.
3. Each failure: the target and the first error lines from its log.
4. The release checklist items that the run closes.
