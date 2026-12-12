# Writing documentation

## Writing rules (so GitHub and the site agree)

- **No front matter.** GitHub would show it as a table. Title comes from the first `# H1`, slug and
  order from the file name (`NN-` prefix orders, is stripped from the route).
- **One `# H1` per file.** Use `##` in the body. Exception: the introduction (`Website/docs/README.md` and
  its translations) starts with the banner `<picture>` and the status badges, without an H1. `parseFrontMatter`
  in `docusaurus.config.js` recognises the introduction by its source path and supplies the title,
  description, `hide_title` and the translated `pagination_label`.
- **Admonitions**: GitHub style only — `> [!NOTE]`, `TIP`, `IMPORTANT`, `WARNING`, `CAUTION`. Never `:::note`.
- **Links** are relative paths to the `.md` file: `[EnumValues](08-enum-values.md)`, from a sample
  `[Selector](../../docs/04-serialize-reference-selector.md)`, from a doc `[Types sample](../tutorials/Types/README.md)`.
  GitHub follows them as files; `Website/src/remark/crossInstanceLinks.js` resolves each link against the page's file
  and rewrites a target in the other plugin instance to its site route. The samples overview is the tutorials
  gallery `Website/tutorials/index.mdx`; the root README links it as `<site>tutorials`.
  Use file links between authored pages. Use a public site URL for the generated API reference and in the package
  README, which ships without the site sources.
- **Before/after comparisons**: a two-column table whose cells are `<pre lang="csharp">…</pre>` stays portable
  on GitHub and becomes real highlighted code blocks on the site (`src/remark/introBanner.js`). This conversion
  requires every body cell to contain only a `<pre>` element; a plain-text or inline-code result row prevents it.
  Use inline code throughout tables that pair short calls with their results.
  Header cells stay plain text: one `<code>` in a header silently leaves the cells unhighlighted and unindented. Write
  `UI Toolkit — CreateInspectorGUI`, as in `До — Unity API`. In a cell, write `{` and `}` as `&#123;` and `&#125;`:
  MDX reads a raw brace as a JS expression, and the build fails with `ReferenceError` on that page.
- **Highlighted inline code**: `<code lang="csharp">void Run&lt;T&gt;()</code>` is plain inline code on GitHub and is
  highlighted on the site (`introBanner.js` → `src/components/InlineCode`; sample pages get it from `remarkInlineCode`
  in the `tutorials` instance). Use it for every inline C# snippet, in prose
  and in tables — never for paths, flags, diagnostic IDs (`AFT0010`) or Profiler column names (`Calls`) — and escape
  `<`, `>`, `{`, `}` as in `<pre>` cells.
  `<code lang="string">`, `<code lang="class-name">` and `<code lang="function">` paint the text in that token's
  colour: Profiler marker names in a result column, a lone type (`T`; in `System.Type` only `Type`; in `List<Weapon>`
  both names, brackets plain), a bare method name (`Update`; in `styleSheets.Add` only `Add`). A namespace stays in the
  normal text colour, in code blocks too (`using Aspid.FastTools.Types;`, the `System.` of `System.Type`): write it as
  `<code lang="csharp">UnityEngine.Scripting</code>`. Prism leaves a lone generic type or `System.Type` in `csharp`
  uncoloured, so use `class-name` for them; a qualified method call reads best as `csharp` with its parentheses
  (`Type.GetType()`). Fields, properties and enum values stay plain, as in code blocks.
- **Every `.md` in the package needs a `.meta`** (`TextScriptImporter`) — Unity would otherwise generate one in the
  consumer's project. Copy an existing one and give it a fresh GUID. Site pages and images have none.
- English is the source. A translation has the same file name under `Website/i18n/ru/docusaurus-plugin-content-docs/current/`
  (docs) or `…/docusaurus-plugin-content-docs-tutorials/current/` (tutorials). Every English page needs its twin: the site
  shows English where one is missing, so `check-translations` fails instead.
  A translated file links translated targets so GitHub stays in the same language
  (`../../docusaurus-plugin-content-docs-tutorials/current/Types/README.md` from a doc,
  `../../../docusaurus-plugin-content-docs/current/03-type-selector.md` from a tutorial, `../EnumValues/README.md`
  between tutorials) and the English images (`../../../../docs/Images/x.png`,
  `../../../../../tutorials/Types/Images/demo.gif`); images are never copied. The site drops the locale itself.
- Adding a language: create `Website/i18n/<locale>/` with the pages, the interface strings
  (`npm --prefix Website run write-translations -- --locale <locale>`) and `CHANGELOG.md`, and add the locale to
  `LOCALES` in `docusaurus.config.js` and to `check-translations.mjs`.

### Images

- Main docs use `Website/docs/Images/`; each sample keeps its own in `Website/tutorials/<Sample>/Images/` and
  references them as `Images/x.png`. A main doc may point at a sample image by path
  (`../tutorials/EnumValues/Images/demo.gif`).
- **Every image needs a light-theme sibling**: `x.png` plus `x-light.png` in the same folder, with the same
  pixel size and, for a GIF, the same timeline. `src/remark/themedImages.js` swaps them per theme (it runs through
  the webpack cache: after adding a sibling to an unchanged page, `npx docusaurus clear` before the build). Editor
  UI captures (Inspector, windows, pickers) are re-shot in Unity's light editor skin with the same steps; the
  FastTools window (Project/Asset References) switches to its light palette there too. Status badges are links,
  not captures, and need none; neither does a picture that `liveDiagrams.js` replaces with a component.
- **Editor captures have no frame around them.** In `/docs` and `/tutorials` an image renders in a plain
  full-width wrapper (`doc-image-panel`, `src/theme/MDXComponents/Img`): no window, padding or shadow, the
  capture's own 1px edge is the only frame. The exception is `demo`/`scene` (`.gif`/`.png`) on a *tutorial* page,
  which keeps the bare scene look. So name inspector captures anything but `demo`/`scene`, and name scene footage
  exactly that. A scene sample's `demo`/`scene` linked from a doc page gets `.scene-footage` (recoloured background).
- A paragraph that repeats the image's alt text right below it becomes the caption (`doc-media-caption`).
- Read [Images](images.md) before you re-shoot or add an Inspector, picker or window capture (cropping with
  `scripts/frame-doc-captures.sh`), add a scene sample (`SCENE_SAMPLES`), or add a live site version.
- **Keyed live versions** (`Website/src/remark/liveDiagrams.js`): renaming or rewording the key detaches the component
  silently. Today they are the `agent-skills-*.svg` pictures of Agent Skills, `profiler-markers-hierarchy.svg` of
  ProfilerMarkers, the first cell `SetPadding(8)` of the Styles table in VisualElement Extensions, and the bold first
  step `Tools → Aspid 🐍 → FastTools → Project References` of the SerializeReference Tooling quick start.

## Writing a feature page (docs/)

Apply these rules to every main doc page, always to the English file and its `ru/` twin together.

- **Lead = one short sentence that makes the reader interested**, not an explanation. No API names, code,
  `using`, name formats or mechanics — the quick start shows those right below. Plain wording a reader understands
  without knowing the package; the claim must still hold (no "powerful", "easy", "seamless"), and no "for X, Y and Z"
  enumerations of sections. References: the Introduction («Aspid.FastTools — пакет для Unity, который убирает рутину
  из сериализации, профилирования и редакторского кода.») and ProfilerMarkers («Маркеры профилировщика одной строкой,
  без полей и имён, которые приходится поддерживать вручную.»).
- **One concrete example type per page**, reused by every section; extend that type rather than inventing a second
  one. Do not announce it with a sentence ("The examples on this page work with…") — the before/after table
  already shows it, and the link to the sample lives only in the closing `## Package sample`.
- **Quick start shows the shortest useful path.** For API features, use a before/after table with at most one
  sentence on what the calls return. For installation or setup, give a copyable command or request to an agent;
  keep optional flags and maintenance details out of the quick start. No boilerplate introductions or declarations;
  put declarations needed to understand results in the section that uses them.
- **A plain rename is a two-column `Unity | FastTools` table of inline code** (`AddToClassList` → `AddClass`). Keep
  `<pre>` before/after cells for calls where FastTools removes code (`AddChildIf`, a hex colour, `TryGetByEnum`).
- **Verify every claim against the package source** before writing it; drop anything the code does
  not back. Choose the simplest method that demonstrates the stated benefit, and make its distinguishing
  behaviour visible in the shown result.
- **Results go in tables**: property × method result tables and Unity-API-vs-FastTools before/after tables replace
  runs of small code blocks. Show representative calls and meaningful differences; link to the API reference
  for exhaustive method and overload lists.
- **Before/after tables stand alone.** The reader knows the Unity API; the difference between the columns is the
  message. No scenario sentence before a table («Для поля поиска, уже подключённого к panel:»), no comment in a code
  cell that explains what a Unity call does. Put each table in its own `<details>`, never intro lines inside one.
- **No chip walls.** A paragraph of three lines or more full of inline-code chips reads badly on the site. Split it
  into a list with one fact per item, or into a table of concrete calls (`SetPadding(8)`), not abstract ones
  (`SetX(value)`).
- **Show `[TypeSelector]` on every `[SerializeReference]` field**, nested ones too. Do not describe the selector that
  nested fields get without the attribute, nor what depends on it (nested drawer precedence, the 8-level limit).
- **Russian: no «и» chains.** Two «и» in one sentence blur which words go together. Drop the enumeration, use
  «а затем», or split the sentence: «…по всему проекту и восстанавливает их группами», not «…в префабах, сценах и
  ScriptableObject и восстанавливает…».
- **The ASD-STE100 style does not apply to site pages**, in English or Russian. Do not shorten sentences or remove
  phrasal verbs for STE.
- **Say each fact once, in the section it belongs to.** Explain behaviour beside the methods or task it describes.
  No repeat between a table's cell comments and the paragraph under it, or between quick start and a later section.
- **Do not state what the context already implies** (no editor-only note under "in its custom `Editor`",
  no Assembly Definition reference note), do not list what is *not* required ("no attributes or `partial`") — a
  requirement would be stated — and do not state expected behaviour ("keeps the order", "finds private fields too",
  "call it again — the string does not update", "timings are illustrative").
- Explain the Unity version, render pipeline or other prerequisites that determine whether the FastTools example
  works. Keep general Unity patterns out of the page.
- Put detailed argument checks and exceptions in the XML docs. Include a short diagnosis and a working call on the
  feature page when an overload conflict or other common error affects the example.
- **Admonitions:** `> [!NOTE]` for a non-obvious mismatch that loses nothing (`HasFoldout()` vs the Inspector);
  `> [!WARNING]` only when data or measurements are lost silently (boxed struct copy, `partial` calls on one line).
  A mistake an analyzer reports is a plain bullet with the usage rule, not a warning. Never stack two.
- **No analyzer IDs on pages**: the reader sees the diagnostics in the IDE. State the usage rule only
  («Используйте `using`»), never an ID (`AFT0010`) or a list of IDs with their meanings.
- **Headings and labels name what the reader gets**: «Поле C# за свойством», not «Тип поля и объект-владелец»; a table
  row names the value type («Идентификаторы объектов»), never a constraint («Unity 6.2 и новее»).
- **Link to another page only when it serves this feature**: a page that configures it (the `[TypeSelector]`
  settings from Serializable Types) or explains one of its details in more depth. Do not point to neighbouring
  features ("to store an instance, use SerializeReference Selector"): such links read as advertising, and the sidebar
  and the Introduction already list every feature.
- **Sample reference is minimal**: a closing `## Package sample` / `## Пример в пакете` with one sentence, the
  link to the sample's page (`../tutorials/<Sample>/README.md`) and its `demo.gif`, also when several pages share the
  sample (Types, EditorTools) — no "how to open" steps or experiments, those live on the sample's own page. The
  sentence must match what the sample code really does — check the sample scripts, and fix the sample's page (en + ru)
  and its `package.json` description when they disagree; never promise
  more than the scene has («Все маркеры с этой страницы…» was wrong). The gif never has a caption paragraph, only its alt
  text, even when it shows this page's feature (EnumValues, SerializedProperty Extensions).
- **The Introduction (`Website/docs/README.md`) is the ideal** for tone, density and visuals; ProfilerMarkers and
  Editor Helpers were reworked from it. Only FastTools-specific behaviour: never explain Unity or UI Toolkit.
- Check version-specific Unity behaviour against the assemblies or documentation for the version in question. For
  the development Editor, read `Aspid.FastTools/ProjectSettings/ProjectVersion.txt`. For example, inspect
  `UnityEditor.ObjectNames` with `ilspycmd -t UnityEditor.ObjectNames` and that Editor's `UnityEditor.CoreModule.dll`.
- **Code blocks fit the article width** without horizontal scrolling. Site table columns are equal and fixed, so
  long code in a cell breaks mid-word: keep cells short, move a long attribute into the column header.
- **No caption under a capture on a feature page**: the section text already says what it shows, so the image keeps
  only its alt text (Serializable Types, ProfilerMarkers). The caption paragraph stays for live diagrams and tutorial
  pages.
- **A picture must show something the text does not.** A capture that repeats the lead or a table goes. Diagrams
  and previews follow the Introduction's feature cards: site tokens, one frame, no shadow, no frame in a frame.
  Cut empty UI out of every frame of a capture: the picker's empty rows above its footer go, as in the Serializable
  Types quick start.
- Text stays left-aligned (never justified) and fills the article width.
- A bug found in package code while writing docs is not fixed on the docs branch: report it and offer a separate
  task in its own worktree.

## Adding a main doc page

Drop `NN-name.md` into `Website/docs/`, add its section to `Website/docs/README.md` (and the Russian `README.md`),
add the translation under `Website/i18n/ru/docusaurus-plugin-content-docs/current/NN-name.md`, and add its id to the right
group in `Website/sidebars.js` (Serialization / Editor & tooling). Run `npm --prefix Website run sync-readme`
to refresh the root `README.md`.
