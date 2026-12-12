# Local checks and publishing

Run the checks in `Website/AGENTS.md` for the files you changed. `check-readme` runs before the build because the
build's `prebuild` hook regenerates the root README.

## Local preview

When visual verification is needed, a production build shows English and Russian together. Use the lowest
impact browser and server option available in the current client. Follow the user's focus preference.

```bash
Website/scripts/serve-all.sh          # build both locales and serve on loopback
Website/scripts/serve-all.sh --stop   # stop this checkout's recorded server
```

- The main checkout prefers port 3001 and skips occupied ports. Linked worktrees select a port in 3200–3999
  based on their path and skip occupied ports too. Give the user the printed links when they need to check the site.
  The script writes the port to `Website/.serve-all.port` only after a successful HTTP check on its own listener.
  If readiness fails, look at `Website/.serve-all.log`.
- A worktree can link `Website/node_modules` to the main checkout. Install dependencies locally when the
  worktree's lockfile differs or the main checkout has no dependencies. A server started by the previous wrapper
  is treated as an occupied port.
- A static build does not pick up edits. Rebuild before checking a changed page. Avoid two builds or a dev
  server and a production build in the same checkout because they share generated files.
- For quick iteration in one locale, run `npm --prefix Website run start` (English) or
  `npm --prefix Website run start:ru` (Russian). The Claude launch config lists both commands. Run
  `npm --prefix Website run sync-changelog` after a changelog edit to update its generated copy for a running dev
  server.
- Broken links and Markdown links fail the build. Broken anchors fail with `CI=true npm run build` and warn
  in the local build.

## Generated content

- `npm --prefix Website run sync-readme` regenerates the root `README.md` from `Website/docs/README.md` (no
  translated copy: translations live on the site), rebasing file links to the repository root. Never edit the copy by
  hand. `prestart`/`prebuild` refresh it automatically and CI runs `check-readme` before building to reject a stale copy.
- The package `CHANGELOG.md` is not in git: `release.yml` runs `scripts/package-changelog.mjs` and commits the copy in
  its runner before the subtree split. The script turns links that leave the package into GitHub URLs at the release
  tag and writes the `.meta` with a fixed GUID, so a release never changes it. A PR that edits the root `CHANGELOG.md`
  needs no sync.
- The root README gets GitHub's version of the site's introduction blocks (`Website/scripts/github-readme.mjs`): cards,
  tiles and recorded previews instead of the site components, dark images only. Read [GitHub README generator](github-readme.md)
  before you change that generator or the introduction's shape, and after a change to `FeaturePreview`, the
  InstallPanel walk-through, the site's dark theme or the install channel: those need the previews re-recorded.
- `npm --prefix Website run check-translations` (CI) checks that every English page has a Russian twin and that the twin
  has the heading levels, code blocks (including HTML table cells), C# inline examples, images and link targets of its
  source. Prose, `//` comments, text blocks, translated labels and same-page anchors can differ. Inline examples can
  appear in a different order. A source review still checks whether the explanation, code and translation agree. The twin is required for
  `Website/docs/`, `Website/tutorials/` (`.md` and `.mdx`) and `CHANGELOG.md`; the package README and the root README have none. The two changelogs must also list the same
  releases (version and date) and the same number of entries in every section.
- `npm --prefix Website run check-selectors` (CI, after the build) looks in the built stylesheets for a hashed class
  for every name fragment that the site selects (`[class*='docMainContainer_']`). A Docusaurus update can rename such
  a class without failing the build. A new fragment in the site CSS or JS needs no list: the script reads the sources.
  A fragment that a class of the site's own CSS modules also produces (`card_`, `header_`) is listed as not checked,
  because the build cannot tell the two apart. Public names (`theme-*`, `menu__link`) have no hash and are not checked.
- `Website/scripts/sync-changelog.mjs` (also run by `prestart`/`prebuild`) builds `Website/changelog/` and
  `Website/i18n/<locale>/docusaurus-plugin-content-docs-changelog/current/` from the root `CHANGELOG.md` and
  `Website/i18n/<locale>/CHANGELOG.md`. Because the
  copies are untracked, their "Last updated" date is stamped from the **source file's last commit**. Docs and tutorial
  pages are tracked, so Docusaurus reads their dates from git itself; an uncommitted page shows no date.
- The remark plugins and the pure parts of the site scripts have tests in `Website/scripts/*.test.mjs`.
  `intro-banner.test.mjs` runs the English and Russian introduction through `remarkIntroBanner` and expects the banner,
  the status badges, the install panel, a card for each feature, the resource tiles and the support panel: when you
  change the shape of the introduction, change the plugin in the same PR. Keep the pure transforms of a script in a
  module of their own (`changelog-page.mjs`, `docfx-markdown.mjs`) so that a test can import them.

## Versions and deployment

The install panel reads the per-channel UPM version lists from `customFields.packageVersions`. The main docs
plugin labels its current version with the package version. Its Docusaurus snapshot command is
`npm run version <version>` from `Website/`. Use it only for a documentation snapshot.

`.github/workflows/docs.yml` deploys to Pages on a push to `main` that touches a selected input, and can be run
manually. PRs get a required check, with a build only when website inputs change. Add new inputs outside
`Website/` to both the push paths and the PR input list.
