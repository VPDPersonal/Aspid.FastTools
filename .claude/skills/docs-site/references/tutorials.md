# Sample tutorials

## Writing a sample page (tutorials/)

Apply the [feature-page rules](authoring.md#writing-a-feature-page-docs) as well.

- **Order:** `# <Name> Sample`, the lead, `demo.gif` with its caption, `## Open it`, `## Try`, optional sections for a
  second scenario, `## Where to look`, then one closing reference line with links to the features the sample uses.
  Use `Reference: [Feature](…)` (ru `Справочник — […](…)`). No code block or capture above the demo: an Inspector capture
  goes into the step that uses it.
- **Lead = the sample's card description** in `SamplesGallery/index.js`, word for word in both places; change them
  together.
- **Import step, same on every page:** «Import the sample: **Tools → Aspid 🐍 → FastTools → Welcome** → **Samples** →
  **Import** on **X**.» / «Импортируйте пример: … → **Import** у **X**.» For a scene, open the scene and enter Play
  Mode. For an Editor window, give its menu path. In either case, say what the reader sees in one sentence.
- **No recording notes** (Sample Themes, the Ability Catalog Theme menu): they are for our captures, and the Light
  preview swaps the EnumValues palette, so edits to the asset stop showing.
- **Try steps run in Edit Mode** unless a step says «enter Play Mode». If opening the sample entered Play Mode,
  start `## Try` with «Exit Play Mode and select **X**.» A step must be visible in the sample as shipped (change a value first when the scene holds the default);
  anything read from saved files (Scan Project, CI) says «Save the scene».
- **Code is the sample's own**: quote real lines (comments may go), never an invented call attributed to a sample
  file. A result that only a hypothetical call shows goes into a results table instead.
- **Inspector labels are bold** (**Enemy Type**, **Mana Cost**), class names `class-name`, marker names `string`,
  as on feature pages; picker in ru is «окно выбора».
- **Say it once:** a fact documented on the feature page (the header menu, the custom-inspector API) is a link to that
  section, not a copy. `## Where to look` lists only files that show FastTools.

## Adding a sample

1. The tutorial: `Website/tutorials/<Name>/README.md` and its twin in
   `Website/i18n/ru/docusaurus-plugin-content-docs-tutorials/current/<Name>/README.md`. Images go in
   `Website/tutorials/<Name>/Images/`; every image gets a `-light` sibling. The sample in the package gets no README.
2. `Website/sidebarsTutorials.js`: add `{ type: 'doc', id: '<slug>/readme', label: '<Name>' }`.
3. `Website/src/components/SamplesGallery/index.js`: add an entry (id = slug, feature name, en/ru title and
   description) and import previews from `Website/static/img/samples/`. Use dark and light PNGs for a still or
   dark and light GIFs for a loop. Use the same 16:9 size for both, omit scene titles and see
   `Website/media/samples-gallery/README.md` for capture recipes.
4. If the sample's `demo`/`scene` captures show a scene (not an editor window), add its folder name
   to `SCENE_SAMPLES` in `Website/src/remark/themedImages.js`.
5. Register it in the package `package.json` → `samples` with a `description` that ends with
   `Tutorial: https://vpdpersonal.github.io/Aspid.FastTools/tutorials/<slug>`.
