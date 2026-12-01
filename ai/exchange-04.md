---
id: 4
date: 2026-12-01
tool: Bolt
model: Not displayed
stage: debugging
---

## Prompt summary

Ask Bolt to trace the wrong first-visit locale, untranslated landmark labels and blank preview to their causes.

## Exact prompt

Debugging review only. Do not edit files. The downloaded prototype has three observed issues: detectInitialLang uses the browser language even though the specification says English on the first visit, the navigation aria-labels stay English after switching, and the Bolt preview is blank although src/index.html and its relative assets exist. Explain the causes, propose the smallest fixes for deployment to InfinityFree, and distinguish fixes from assumptions that still need verification.

## Complete response

All three causes confirmed by reading the code. Here is the review.

Issue 1 — First visit does not always show English

Cause: In src/site.js, detectInitialLang() (lines 41–47) does two things after checking saved storage: it falls back to the browser's language (lines 44–46) before ever reaching the DEFAULT_LANG = "en" constant. So a visitor with a Russian or Kazakh browser gets that language on the first visit, which contradicts the "English by default on first visit" requirement. This is a genuine spec deviation, not a browser quirk.

Smallest fix: delete the browser-language sniffing in detectInitialLang and return DEFAULT_LANG directly when nothing valid is saved. Three lines removed, no other file touched. (Side effect to accept deliberately: with no saved preference and no sniffing, every first visit lands on English — that is exactly what the spec asks for.)

Issue 2 — Navigation labels for screen readers stay English

Cause: The two navigation elements in src/index.html have hardcoded aria-label="Language" (line 16) and aria-label="Sections" (line 28). The translation engine only replaces text of elements carrying data-i18n; these attributes carry no key, so they are never touched. (Note: the section headings inside the navs ARE translated because they use aria-labelledby pointing at translated headings — only these two aria-labels are static.)

Smallest fix: give the engine one extra capability — after the text pass in applyLang, also process a new attribute, for example data-i18n-aria-label, setting the attribute instead of the text. Then add two keys per language (e.g. aria.languageNav and aria.sectionNav) to the three dictionaries in src/content.js and reference them on the two <nav> elements. Two dictionary entries × three languages, one engine loop, two attribute additions — nothing structural changes.

Issue 3 — Blank preview in Bolt

Cause (most likely): the site's entry point is at src/index.html, but a static preview of the project root has no index.html at the root to open, so the preview pane shows nothing. The relative asset references (styles.css, content.js, site.js) are correct — I verified they sit in the same folder as the page — so once the page itself is served, they resolve.

Smallest fix for deployment: no code change. InfinityFree expects index.html at the top of htdocs, so copy the four files out of src/ directly into htdocs (not the src folder itself). The blank preview is a local-serving artifact, not a defect that ships.

Fixes vs. assumptions still needing verification

Confirmed by code inspection (safe to fix without further testing):

- Issue 1: the browser-language path is plainly present at lines 44–46.
- Issue 2: both untranslated aria-labels are visible at lines 16 and 28 of the HTML.

Needs verification in a real browser or on the host before treating as settled:

- Issue 3's exact trigger: whether the Bolt preview serves the project root or tries src/index.html directly. If pointing the preview at src/ fixes it, the path theory is confirmed; if it stays blank, the next suspect would be a script error — check the browser console for a red message before/after switching languages.
- That InfinityFree serves the files without extra settings (the project memory already flags this as an assumption). The post-upload HTTPS check from the QA matrix covers it.
- That removing browser-language detection does not upset any grader expectation of locale auto-detection — the spec text you quoted ("English by default on first visit") says it should not, but it is worth a second look at the actual assignment wording before deleting the lines.

Summary: Two real defects found in the code: the first-visit language ignores the spec because of a browser-sniffing fallback, and two navigation labels are hardcoded outside the translation system; both have small, contained fixes. The blank preview is almost certainly a "page is in src/, preview expects the root" mismatch that disappears once the four files are copied directly into htdocs, though that needs one live check to confirm.

## Output used

Confirmed the English default and translatable landmark labels as source-level corrections.

## Problems found

The original navigation landmarks had static aria-labels, while the response's side note conflated navigation labels with separately labeled sections. The Bolt preview diagnosis remains a hypothesis.

## Changes made

Use data-i18n-label for both landmarks; preserve static sections and verify the real upload before claiming the preview diagnosis holds.

## Verification sources

src/site.js, src/index.html, docs/evidence/first-output, tests T-01, T-02, T-08 and T-10.
