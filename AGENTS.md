# Aspid.FastTools

Unity package `tech.aspid.fasttools` (`Aspid.FastTools/Packages/tech.aspid.fasttools/`) plus two standalone .NET solutions,
`Aspid.FastTools.Generators/` and `Aspid.FastTools.Analyzers/`, whose DLLs are committed into the package, and
Agent Skills for projects that consume the package in `skills/`. The rules of each area are in the `AGENTS.md` of
`Aspid.FastTools/` (Unity project and package), `Aspid.FastTools.Generators/`, `Aspid.FastTools.Analyzers/` and
`Website/`.

## Rules

- Bump the version only with `scripts/set-version.sh <version>`. `/asp-ft-release <version>` runs the whole release,
  the Asset Store upload included.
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

## Codex review before merge

When managing a PR, use this loop for every change, including docs and bot updates.
It supersedes Claude verdicts, path exemptions and merge defaults in `asp-pr` and local PR notes.
If you are only reviewing a diff, do not start another review.

1. Record the PR head SHA. Find the Codex Review Summary posted by `chatgpt-codex-connector[bot]`.
   If no review is running or complete for that SHA, request one with `@codex review`.
   Watch for the result without sending duplicate requests.
2. Check the review, inline threads and PR comments. Verify each finding, fix valid issues in scope,
   run relevant checks and push the fixes. Explain rejected findings and resolve only addressed threads.
   Escalate disputed or out-of-scope changes to the user.
3. After any head change, including a rebase, repeat from step 1. Match the Code Review row to the current head SHA.
   Require a completed review with no outstanding findings. Check the actual threads as well as the summary.
   Silence, a pending reaction, an old thumbs-up or a quota error never counts as success.
   If review is unavailable or ambiguous, report the blocker and leave the PR open.
4. Merge only with user authorization, a clean Codex result, resolved discussions and passing required checks.
   Recheck the head and use `gh pr merge --match-head-commit <reviewed-sha>` with the repository's merge method.
   Do not queue auto-merge or bypass these checks.
