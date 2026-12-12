---
name: docs-review
description: Review an Aspid.FastTools documentation page against the project rules and source code, including the English and Russian versions. Use when asked to review the Introduction, a feature page or a tutorial, or inspect its preview.
---

# Docs page review

A review checks one page and proposes changes. The first pass never edits anything.

## Scope

- Review feature pages (`Website/docs/NN-*.md`) and sample pages (`Website/tutorials/<Sample>/README.md`).
- For the Introduction (`Website/docs/README.md`, route `/docs`), check both locales, the generated root README,
  the introduction-specific transforms and the current installation steps. Use the [Introduction cards](../docs-site/references/intro-cards.md)
  and [GitHub README](../docs-site/references/github-readme.md) references.

## Steps

1. Read the [docs-site](../docs-site/SKILL.md) references for the page type.
2. Read the English page and its Russian twin in `Website/i18n/ru/`. Check meaning and structure in both.
3. Check claims against the source. Use the `docs-verifier` agent if available and permitted in the current client.
   Give it the page pair, the source folders and the claims to check. Otherwise follow the source check below.
4. If the request includes rendered review or the finding depends on layout, use an available preview for this
   checkout and check the affected sections in both languages. Build and serve locally only if needed.
   Follow [local preview instructions](../docs-site/references/local-checks.md#local-preview) and the user's
   focus preference. If a preview is unavailable, report the check you could not make and continue with the source.
5. When reviewing GIF quality, extract representative frames and inspect empty UI, encoder residue and cursor jumps.
6. For feature pages and tutorials, compare the lead and quick start with the Introduction and ProfilerMarkers.
7. Send the review in the format below. Do not edit yet.

## After the review

Apply clearly accepted changes to both languages and verify them through the relevant checks. Discuss ambiguous
remarks before editing the affected text. If a remark should guide other pages and a rule does not already cover it,
propose a project rule and add it to the relevant `docs-site` reference after the user accepts it.

## Source check

1. List the claims on the page: type, member and attribute names, signatures, namespaces, `using` lines, sample paths,
   menu paths, default values, versions and install URLs.
2. Find the names with `rg -n 'Name1|Name2' Aspid.FastTools/Packages/tech.aspid.fasttools`.
3. Read the declarations and relevant implementations. Check each call and argument. Where compilation matters
   and a suitable environment is available, compile a minimal example or run the matching test. Distinguish a
   source check from a compilation result.
4. For a feature list, grep the public types and compare them with the list on the page.
5. Compare the English and Russian pages section by section.
6. Note each mismatch as `<page>:<line> — <claim> → <what the code says> (<file>:<line>)`. Use the notes in the review.

## Review format

Write the review in Russian.

1. Start with one line: do the facts match the source, and do the English and Russian pages agree.
2. Put the items under bold group names: **Нарушения правил**, **Мелочи**, **Оставляю как есть**.
3. Number the items through all groups, so that the user can refer to an item by its number.
4. Give each item a bold title of a few words.
5. Describe the problem in one or two sentences. Name the rule it breaks.
6. Give the fix. For new or changed text, write «Станет: …» with the Russian text only.
7. Show text as the site renders it, not as Markdown source:
   - code in backticks: `Allow = TypeAllow.None`, never `<code lang="csharp">…</code>`;
   - no HTML entities (`&#123;`, `&lt;`) and no `<pre>` cells;
   - Inspector and menu labels in bold: **Fix all**;
   - use a source link for evidence when a reader needs the file, line or anchor.
8. Quote the exact English wording when it helps explain a mismatch between translations.
9. For a picture, give the file, its size and the problem. A re-shoot or a cut needs the user's yes.
10. Under **Оставляю как есть**, list the checked parts that stay, in one or two lines.
11. End with one line that tells the user what to answer.
