# Aspid.FastTools

Unity package `tech.aspid.fasttools` (`Aspid.FastTools/Packages/tech.aspid.fasttools/`) plus two standalone .NET solutions,
`Aspid.FastTools.Generators/` and `Aspid.FastTools.Analyzers/`, whose DLLs are committed into the package, and
Agent Skills for projects that consume the package in `skills/`. Before editing, read the instructions for every affected area:

- [Unity project and package](Aspid.FastTools/AGENTS.md), including `DotnetTests/`.
- [Generators](Aspid.FastTools.Generators/AGENTS.md) and [analyzers](Aspid.FastTools.Analyzers/AGENTS.md).
  Read both for shared Roslyn sources such as `MarkerCallRules.cs`.
- [Website](Website/AGENTS.md), including the root README and changelog.

## Rules

- Bump versions only with `scripts/set-version.sh <version>`. `/asp-ft-release <version>` prepares the PR and
  verifies publication. For Stable the user uploads and publishes on the Asset Store before merging.
  Tag the merged commit only after explicit confirmation.
- Before untracking a file, inspect `git diff --cached`. Isolate the removal in a temporary index if other
  changes are staged. Never commit the entire index for a single removal unless it contains only that removal.
- Use [the project PR rules](.claude/asp-pr.md) for titles and labels. Ready changes draft status only.
  Merge requires a separate request.
- In `.claude/settings.json` allow only commands that cannot run code or read the environment; put the rest in
  `.claude/settings.local.json`.

## Checks

Run what applies before you open a PR.

- Scripts: `npm --prefix Website ci && node --test scripts/*.test.mjs`.
- Repository: `node scripts/check-package-files.mjs`, `node scripts/check-samples.mjs`,
  `node scripts/check-version.mjs`, `node scripts/check-unity-minimum.mjs`, `node scripts/check-contrast.mjs`, and
  `npm install --no-save js-yaml@4 && node scripts/check-skills.mjs`.

## C# style

`.editorconfig` holds the rules a formatter checks; the [asp-ft-code-style](.claude/skills/asp-ft-code-style/SKILL.md)
skill holds the rest: member order, named arguments, attribute and blank-line layout, comments and XML docs. Read it
before you write C#.

## Samples~

`Samples~` is code a newcomer reads, not package API. Read the [asp-ft-samples](.claude/skills/asp-ft-samples/SKILL.md)
skill before you change it.
