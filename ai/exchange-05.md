---
id: 5
date: 2026-12-01
tool: Bolt
model: Not displayed
stage: refactoring
---

## Prompt summary

Review maintainability changes and their trade-offs without adding build dependencies.

## Exact prompt

Refactoring review only. Do not edit files. For the four static production files, compare cheap maintainability improvements against adding dependencies. The revised source uses a single dictionary file, a guarded localStorage read and write, a visible skip link target, and data-i18n-label for landmark labels. Recommend at most three small refactors, explain trade-offs and identify which existing tests should remain green. Do not infer that any proposed code or test has run.

## Complete response

Refactoring Review — four static production files (no files changed)

Context: dependencies vs. small refactors

For this project, adding any dependency (i18n library, build tool, package manager) would work against the core constraint: the folder must run straight from InfinityFree htdocs with no build step. Every dependency adds a install/build/copy cycle, a supply-chain surface, and a gap between what you edit and what ships. The current architecture — one dictionary file, one small language engine, guarded storage — is already the right shape. Nothing here justifies a library. The recommendations below are all zero-dependency edits to the existing four files.

Refactor 1 — Unify the two translation passes into one loop with two attributes

Current state: applyLang walks [data-i18n] for text; the earlier review proposed adding a separate data-i18n-label handling for landmark labels, which would mean a second query and a second loop.

Proposal: one querySelectorAll("[data-i18n],[data-i18n-label]") pass; inside the loop, if the element has data-i18n-label, set aria-label from the dictionary; otherwise set textContent. This keeps the engine to a single DOM sweep and makes the pattern obvious to whoever adds a fourth section later: text = data-i18n, label = data-i18n-label.

Trade-offs: slightly less obvious at first glance (one loop doing two things) versus a second loop that doubles the DOM queries and creates drift risk if someone updates one pass but not the other. Since the file is already a single flat function, one loop is the cheaper shape. Alternative rejected: renaming the attribute to something more generic (data-i18n-attr) — more flexible, but also more abstract than needed for two navs.

Refactor 2 — Extract the two detectInitialLang branches into a plain lookup

Current state: detectInitialLang (lines 41–47) still contains the browser-language sniffing path flagged in the previous debugging review, which contradicts the "English on first visit" requirement.

Proposal: collapse it to — read saved lang, if valid return it, otherwise return DEFAULT_LANG. No loops, no navigator access. This is both a spec fix and a maintainability win: the function becomes a two-line rule that anyone can verify at a glance, and the SUPPORTED.indexOf check on browser locale disappears entirely.

Trade-offs: loses the "auto-detect for convenience" behavior; if a grader expects browser-language matching this would need reverting, so confirm the spec wording first (this was flagged as an open verification item last review and stays open).

Refactor 3 — Derive the language-button list from the dictionaries, not from hardcoded selectors

Current state: SUPPORTED = ["kk","ru","en"] is a separate list in site.js from the three buttons in index.html, and adding a fourth language means editing both files in two places each (SUPPORTED array + dictionary key).

Proposal: derive SUPPORTED from Object.keys(SITE_CONTENT) instead of the hardcoded array, so the dictionary file is the single source of truth for which languages exist. Button set and dictionary stay in sync by construction, not by convention.

Trade-offs: relies on dictionary key order being stable enough for any logic that iterates languages; minor risk if someone adds a dictionary key that is not a language code (currently impossible — content.js has only the three language keys at the top level, so this is safe today, but it is a new invariant to document in a comment).

Existing tests/checks that should remain green

The QA matrix from the earlier review is the test baseline here; after these refactors these specific checks should still pass unchanged:

- 1.1–1.3 locale switching (all 46 keys still present in all three dictionaries)
- 2.1–2.3 title, lang attribute, meta description per locale
- 5.1–5.4 keyboard focus and skip link (id="main" target confirmed present at line 24)
- 6.1–6.3 anchors preserved (no structural change to index.html beyond the two data-i18n-label attributes)
- 8.1–8.2 blocked localStorage behavior (the guarded read/write at lines 22–39 is untouched by all three refactors)
- 9.1–9.2 no-JavaScript render (refactors do not change the JS-only nature of translation)

Not affected by these refactors: 3.x mobile checks and 10.x deployment checks — those depend on styling and hosting, which none of these edits touch.

Not run: none of these refactors have been implemented or executed here; this is a design-level recommendation based on reading site.js and the HTML attributes. The green-list above describes what should stay working, not a verified test result.

## Output used

Kept the buildless design and treated the locale dictionary as the source for supported stored language values.

## Problems found

Bolt reviewed some prototype-era identifiers. A dictionary-derived array alone would not keep static HTML buttons synchronized. The merged conditional would update only one attribute if an element ever used both.

## Changes made

Use Object.hasOwn on the dictionary. Keep the text and accessibility-label updates separate and check the markup and dictionary together.

## Verification sources

src/site.js, src/content.js, src/index.html, and tests T-01, T-02, T-08, T-10, T-12 and T-13.
