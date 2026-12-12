---
name: docs-site
description: Author and maintain Aspid.FastTools documentation, translations, tutorial media, generated README and API reference, and the Docusaurus site. Use for docs pages, package documentation, sample descriptions, images, site changes, and public API documentation regeneration.
user-invocable: false
---

# Documentation site

Author GitHub Flavored Markdown in `Website/` and the root changelog. GitHub and Docusaurus read the same source.
Edit English and Russian pages together. Keep the package README short. Sample descriptions in the package manifest
end with the tutorial URL, and the Welcome window shows it as a link. The UPM package ships without site pages,
images or sample READMEs.

| Task | Instructions |
| --- | --- |
| Find a source file, route, translation or generated output | [Documentation layout](references/layout.md) |
| Write or update a feature page or translation | [Writing documentation](references/authoring.md) |
| Write a sample tutorial or register a sample on the site | [Sample tutorials](references/tutorials.md) |
| Capture, crop or add a live version of an image | [Images](references/images.md) |
| Change the introduction, feature cards or generated GitHub README | [Introduction cards](references/intro-cards.md), [GitHub README](references/github-readme.md) |
| Change accents, fonts or Prism | [Site design](references/design.md) |
| Regenerate the API reference or fix DocFX output | [API reference](references/api-reference.md) |
| Run checks, preview the site or change how it deploys | [Local checks and publishing](references/local-checks.md) |

Do not edit generated README, API or changelog pages by hand. A change to public API or XML docs includes a
regenerated `Website/api/` as described in the API reference. Check the generated diff and explain changes that
follow from the PR. Investigate unrelated changes before including them. If Unity or DocFX is unavailable,
report which regeneration is pending.

Run the checks from `Website/AGENTS.md` that cover the change. For a review of one documentation page, use
`docs-review`.
