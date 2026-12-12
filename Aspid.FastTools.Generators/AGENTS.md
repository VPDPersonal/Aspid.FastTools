# Aspid.FastTools.Generators

## Never

- Write to `Console` from generator code, or reference `SourceGenerator.Foundations`.

## Rules

- Use the SDK pinned in the root `global.json`. After editing generator sources, run `dotnet build -c Release`
  here before `dotnet test`. Commit the rebuilt package DLL with its source.
- The analyzer also compiles `Generators/ProfilerMarkers/MarkerCallRules.cs` for AFT0010. Changes to this file
  require Release builds in **both** solution folders followed by `dotnet test` in each. Verify both package DLLs
  before `PackagedAnalyzerTests`, which loads them from the package.

## Checks

- `dotnet test`.
