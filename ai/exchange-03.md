---
id: 3
date: 2026-12-01
tool: Bolt
model: Not displayed
stage: testing
---

## Prompt summary

Ask for a risk-based test matrix and require Bolt to distinguish checks it proposed from checks it performed.

## Exact prompt

Testing review only. Do not edit project files. Based on this static portfolio, propose a compact QA matrix covering the three locale switches, document title and lang, mobile 375 px, desktop, keyboard focus, anchors, GitHub links, blocked localStorage, no JavaScript, and the post-upload HTTPS check. For each check give actions and expected outcome, and clearly label any browser or deployment checks you have not performed.

## Complete response

QA Matrix — Static Portfolio, TSIS #01 (review only; no files changed)

1. Locale switching (kk / ru / en)

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 1.1 | Kazakh switch | Click lang-kk | Every heading, paragraph, nav link and footer shows Kazakh text; no mixed-language leftovers |
| 1.2 | Russian switch | From Kazakh, click lang-ru | All content in Russian; page stays scrolled at the same section |
| 1.3 | English switch | Click lang-en | All content back in English; buttons show correct pressed state (aria-pressed true only for active language) |

Status: not yet run in a browser — logic verified only by static key matching (all 46 keys present in all three dictionaries).

2. Document title and lang attribute

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 2.1 | Title per locale | Switch each language, watch the browser tab | Title updates each time (ҚБТУ / КБТУ / KBTU variants), matching docTitle in that dictionary |
| 2.2 | lang attribute | In DevTools, inspect <html> while switching | lang attribute updates to kk, ru, en respectively |
| 2.3 | Meta description | DevTools → Elements → <meta name="description"> | Content updates alongside the title for each locale |

Status: not yet run in a browser.

3. Mobile 375 px

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 3.1 | No horizontal overflow | DevTools device toolbar, 375 px width, scroll through all 8 sections | No horizontal scrollbar; no clipped text in project cards or language buttons |
| 3.2 | Language buttons usable | Tap each of the three buttons at 375 px | All three visible and tappable, not wrapped off-screen |
| 3.3 | Editorial heading scales | Observe heading at 375 px vs desktop | Heading shrinks gracefully (clamp), still legible, single or two lines, no overlap |

Status: not yet run in a browser or on a real device.

4. Desktop

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 4.1 | Layout at common widths | View at 768 px, 1024 px, 1440 px | Content column stays centered, project cards remain full-width inside the column, no stretching artifacts |
| 4.2 | Hover states | Hover nav pills and language buttons | Border/text color transitions to mint without layout shift |

Status: not yet run in a browser.

5. Keyboard focus

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 5.1 | Skip link appears | Press Tab once from page load | "Skip to main content" link becomes visible with a clear focus outline |
| 5.2 | Skip link works | Press Enter on the skip link | Focus jumps into the main content area (bypasses the nav) |
| 5.3 | Focus ring everywhere | Tab through all buttons and links | Every interactive element shows a visible outline (yellow focus ring) — nothing invisible-only |
| 5.4 | Logical tab order | Continue tabbing past skip link | Order follows: language buttons → nav links → content links, no traps |

Status: not yet run in a browser.

6. Anchors

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 6.1 | Section anchors resolve | Click each of the 8 nav links in turn | Page scrolls to that section, URL hash updates to #intro … #privacy |
| 6.2 | Anchor survives language switch | Scroll to #projects, switch language | Page stays at the projects section; hash unchanged; content updates in place |
| 6.3 | Direct hash load | Open index.html#plans directly | Page loads scrolled to plans, content in default (English or saved) language |

Status: 6.1 and 6.2 not yet run in a browser; 6.3 not yet run.

7. GitHub links — this project currently contains no external links at all (only in-page #anchors), so there are no GitHub URLs to test. If GitHub links are added later, they must use https://github.com/... explicitly (no http://), which would then become a new check. No action needed today.

8. Blocked localStorage

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 8.1 | Storage blocked, no crash | DevTools → Application → Site settings → block storage (or open via file:// in some browsers), reload | Site loads normally, defaults to English, no console error shown to the user |
| 8.2 | Language switch still works | With storage blocked, switch to Russian | Content switches; choice is not saved; reload returns to English |

Status: 8.2 logic verified by code review (try/catch around both read and write, silent fallback confirmed in site.js); 8.1/8.2 not yet run in a real browser.

9. No JavaScript

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 9.1 | Page renders without JS | DevTools → Settings → Debugger → Disable JavaScript, reload | Full English page still renders with all sections, styling intact, only language switching disabled (buttons visible but inert) |
| 9.2 | No broken references | Same as 9.1 | No blank page, no console errors from missing elements |

Status: not yet run in a browser. Code supports this: all text is present in HTML by default, JS only replaces it.

10. Post-upload HTTPS check (InfinityFree)

| # | Check | Actions | Expected outcome |
|---|---|---|---|
| 10.1 | Secure load | Upload the four src/ files to htdocs, open https://yourdomain/ | Site loads over HTTPS, padlock shown, no mixed-content warnings in console |
| 10.2 | Relative assets resolve | Same as 10.1 | CSS and both JS files load (no 404s in console), styling and language switching work |
| 10.3 | HTTP redirect | Manually type http://yourdomain/ | Host redirects to HTTPS (InfinityFree usually does this automatically) |
| 10.4 | All three locales live | Click each language button on the live URL | Full switching works identically to local preview |

Status: not yet run — requires the files to be uploaded to a live InfinityFree account first, which is a deployment step outside this review.

Not yet verified: everything above is a proposal based on code inspection. No browser or deployment checks have been performed in this session. The static key-completeness check (46/46 keys in all three locales) and the sandboxed language-engine smoke test (including blocked-storage fallback) were the only automated verifications done previously.

Recommended priority order for a quick manual pass: 5.1 → 3.1 → 1.1-1.3 → 2.1-2.2 → 6.1 → 8.1 → 10.1.

## Output used

The locale metadata, blocked-storage and no-JavaScript checks were translated into local tests. The remaining browser and host cases were listed as pending.

## Problems found

The reviewed prototype lacked the final GitHub links. Its language buttons initially remained visible if scripts were disabled. Redirect behavior is an unverified expectation.

## Changes made

Added link assertions for the revised site, hide inactive language buttons before JS loads, and check HTTPS against the real deployed URL after upload.

## Verification sources

docs/tests.csv, docs/04_testing.md, src/index.html and docs/evidence/automated-checks.txt.
