# Aspid.FastTools.Analyzers

## Never

- Write to `Console` from analyzer code, or reference `SourceGenerator.Foundations`.

## Rules

- Use the SDK in the root `global.json`. Run `dotnet build -c Release` here before testing. Commit the rebuilt
  package DLL with its source. Run `PackagedAnalyzerTests` in `Aspid.FastTools.Generators/` against that DLL.
  For shared `MarkerCallRules.cs`, [build and test both solutions](../Aspid.FastTools.Generators/AGENTS.md#rules).
- For a new diagnostic, supply a description and a `HelpLinkUri` to the relevant docs heading.
  Record the rule in `AnalyzerReleases.Unshipped.md`. Check existing IDs in `AnalyzerReleases.Shipped.md`.
  Update both English and Russian pages and affected consumer skills in `skills/`. Verify the English link with
  `DiagnosticRulesTests`, then run `npm --prefix Website run check-translations` and `node scripts/check-skills.mjs`
  from the repository root.

## Checks

- `dotnet test`.
