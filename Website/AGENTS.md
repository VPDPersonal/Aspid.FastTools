# Website

Use [docs-site](../.claude/skills/docs-site/SKILL.md) for authoring, translations, generated content, and local preview.
Use [docs-review](../.claude/skills/docs-review/SKILL.md) when reviewing a single documentation page.

## Checks

Run the applicable checks from `Website/` before opening a PR, in this order:

1. `npm ci`
2. `npm run check-readme` and `npm run check-translations`
3. `npm test`
4. `CI=true npm run build`
5. `npm run check-selectors`
