# Documentation layout

## Layout

| What | Source | Site route |
|---|---|---|
| Introduction | `Website/docs/README.md` | `/docs` |
| Main docs | `Website/docs/NN-*.md` | `/docs/<name>` (`02-serializable-types.md` → `/docs/serializable-types`) |
| Samples | `Website/tutorials/<Sample>/README.md` | `/tutorials/<slug>` (`SerializeReferences` → `serialize-references`; an optional `NN. ` folder prefix orders and is stripped) |
| Samples overview | `Website/tutorials/index.mdx` → `<SamplesGallery/>` | `/tutorials` |
| Changelog | root `CHANGELOG.md`, `Website/i18n/ru/CHANGELOG.md` | `/changelog` |
| API reference | generated into `Website/api/` by DocFX (committed) | `/api` |
| Translations | `Website/i18n/ru/docusaurus-plugin-content-docs/current/**`, `…-docs-tutorials/current/**` (same names) | `/ru/...` |
| Interface strings | `Website/i18n/ru/**/*.json` (`code.json`, `navbar.json`, each plugin's `current.json`) | |
| Images | `Website/docs/Images/`, `Website/tutorials/<Sample>/Images/` | referenced relatively |
| Root README | generated from `Website/docs/README.md` in GitHub's layout (committed); translations live on the site only | — |
| Package README | `Aspid.FastTools/Packages/tech.aspid.fasttools/README.md` | — |
| Package changelog | generated from the root `CHANGELOG.md` with its `.meta` by `release.yml` (`scripts/package-changelog.mjs`); gitignored, only the `upm` branches carry it; Unity's Package Manager reads it | — |
| Site config | `Website/docusaurus.config.js`, `sidebars.js`, `sidebarsTutorials.js`, `sidebarsApi.js` | |
| CI | `.github/workflows/docs.yml` → GitHub Pages `https://vpdpersonal.github.io/Aspid.FastTools/` | |

The site folder is `Website/`. The root README's banner and preview recordings live with the other doc images in
`Website/docs/Images/`, linked by relative paths. The capture recipes and their sources live in `Website/media/`,
outside every docs plugin, so their READMEs never become pages.

**Four docs plugin instances**, all in `docusaurus.config.js`:

- `docs` — reads `Website/docs/`.
- `tutorials` — reads `Website/tutorials/` (`include: ['index.mdx', '*/README.md']`). One page per sample, plus the
  overview `index.mdx`.
- `changelog` — reads the generated `Website/changelog/`, whose sidebar is built from the `## [version]`
  headings (each gets a `{#v…}` anchor).
- `api` — reads the committed `Website/api/`.

Translations sit where Docusaurus looks for them, so they are read in place too. Edit links point to the real file of
each locale (`editLocalizedFiles`).

Generated and gitignored: `Website/changelog/`, `Website/i18n/<locale>/docusaurus-plugin-content-docs-changelog/current/`,
`Website/build/` and the package `CHANGELOG.md` with its `.meta`. Do not edit them by hand.
Generated **and committed**: the root `README.md` and `Website/api/`.
