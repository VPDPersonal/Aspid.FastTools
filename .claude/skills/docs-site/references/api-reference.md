# API reference (`/api`)

The **API** tab is generated from the XML doc comments by DocFX, not written by hand. `Website/api/` holds the
generated Markdown plus `sidebar.js` and **is committed**: DocFX compiles the assemblies against the local Unity
installation, which CI does not have.

```bash
dotnet tool install -g docfx            # once; the tool lands in ~/.dotnet/tools — make sure it is on PATH
```

```bash
cd Website && npm run api               # regenerate after public API or XML doc changes
```

A worktree has no Unity-generated `.csproj`, no `Library/` and no `Website/node_modules`. Take them from the main
checkout before `npm run api`. Run these from the worktree root (macOS):

1. Clone the Library: `cp -c -R <main>/Aspid.FastTools/Library Aspid.FastTools/Library`. On APFS, `-c` makes a
   clone in seconds; GNU `cp` reads `-c` differently.
2. Copy `Aspid.FastTools.csproj`, `Aspid.FastTools.Editor.csproj` and `Aspid.FastTools.VisualElements.Math.csproj`
   into `Aspid.FastTools/`. Replace the main checkout path in them with the worktree path, so the analyzers come
   from the worktree. Unity writes the Math csproj only while `com.unity.mathematics` is installed in the dev
   project; `Aspid.FastTools/Packages/manifest.json` lists it, so keep it there.
3. Link `Website/node_modules` to the main checkout's folder. `Website/.gitignore` ignores the link.

The cloned `Library/ScriptAssemblies` holds DLLs built from the main checkout. A PR that changes an asmdef outside
the documented assemblies needs a Unity compile of the worktree first.

`npm run api` runs the following steps in a temporary directory via `Website/scripts/generate-api.mjs`. It
replaces `Website/api/` only after all three steps succeed and produce Markdown with a sidebar. A failed generation
leaves the existing reference in place. If a successful refresh changes a tree with local edits, the command
prints the path of the recoverable previous copy. Re-running with identical output leaves the tree in place.
Review the generated diff before staging it. Investigate drift outside the changed public API and XML docs before
including it in the PR.

1. `docfx-projects.mjs` writes SDK-style projects for `Aspid.FastTools`, `Aspid.FastTools.Editor` and the Math
   satellite `Aspid.FastTools.VisualElements.Math` in the per-run directory (gitignored, absolute paths).
   Sources come from each asmdef folder (so a stale
   csproj `<Compile>` list does not matter); references, defines and the source generators come from the
   Unity-generated `.csproj`, and other Unity assemblies are referenced from
   `Library/ScriptAssemblies` — open the project in Unity once so both exist and are fresh.
2. `docfx metadata` writes one Markdown page per type into the staged output. A `warning: InvalidCref` here is a
   real bug in an XML comment — fix the `cref`, do not ignore it.
3. `docfx-postprocess.mjs` makes it MDX-safe: `<xref>` → links (own pages, learn.microsoft.com, Unity Scripting
   Reference), `<pre><code>` → fenced code, heading anchors as `{#id}`, escaped `<T`/`{}`, no "Inherited Members",
   no extension method on a type it cannot extend (DocFX ignores a receiver constraint such as
   `where T : BaseSlider<TValue>` and lists the method on every type), each multi-line `<p>` joined to one line (MDX
   would nest its own `<p>` in it, and React reports hydration error #418),
   front matter with a short `sidebar_label`, and `toc.yml` → `sidebar.js` (namespace → Classes/Interfaces/…
   groups). A type name that appears in two namespaces (`VisualElementExtensions` in `UIElements` and
   `UIElements.Editors`) gets a namespace suffix in its label — Docusaurus derives one translation key per label
   and the `ru` build fails on duplicates. Unity links point at the Scripting Reference of the Editor in
   `Aspid.FastTools/ProjectSettings/ProjectVersion.txt` (members move between versions);
   `node --test scripts/unity-script-reference.test.mjs` checks the URL builder, and
   `scripts/docfx-markdown.test.mjs` checks the extension-method filter and the paragraph join.

`Website/sidebarsApi.js` adapts the generated sidebar for display (drops the repeated `Aspid.FastTools.`
prefix, folds the `SetLabel` overloads). Never edit files in `Website/api/` by hand; fix the XML comment or the
postprocess script and regenerate. Translations are not generated; the `ru` locale falls back to the English
pages. A new assembly appears in `/api` once `ASSEMBLIES` in `docfx-projects.mjs` and `docfx.json` list it, as they do
for the Math satellite (`INotifyValueChangedMathExtensions`); its csproj joins the copy in step 2 above.
