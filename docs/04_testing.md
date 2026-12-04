# Testing, security and quality

## Automated checks

Sixteen automated checks passed on 2026-12-01. The run checks the static HTML and CSS structure and executes the production JavaScript in a Node DOM fixture. The output is in `docs/evidence/automated-checks.txt`, and individual results are in `tests.csv`. Run `node docs/evidence/automated-checks.cjs` from the repository root to repeat the source checks.

The fixture verifies all locale strings, metadata and labels, language persistence, blocked storage and the fallback for an unrecognized locale. Source checks cover the skip-link target, focus styling, section IDs, relative assets and the HTTPS contact link. GitHub returned both named coursework repositories. T-05 verifies the Education anchor in the source. T-21 verifies the same anchor in the hosted layout at 375 px.

On 2026-12-04, all 16 existing checks passed again in a JavaScript DOM fixture. T-25 also verified the full name, exact program name, browser title and locale persistence when switching RU → KK → EN. After deploying to InfinityFree, T-26 confirmed the updated name and program were visible in RU, KK and EN at 1536 px and 375 px on the public HTTPS site. No horizontal overflow occurred, and RU remained selected when the page reloaded. The versioned translation script URL refreshes cached translations after the HTML reloads.

## Hosted browser checks

Tests T-17 through T-23 passed in desktop Chrome on the public HTTPS site. The page showed all eight sections at a 1172 × 828 desktop viewport. At 375 × 850, the Kazakh, Russian and English buttons updated the visible section headings, page metadata and document language. Each layout fit its viewport. The Education navigation link changed the fragment to `#education`. The skip link received the first keyboard focus and moved focus to the main content. Russian remained selected after a reload.

## Manual user testing

On 2026-12-01, a separate visitor opened the published site in a laptop browser, switched the language and found the Projects section. Both tasks passed. The student reported the result for T-24.

## Defects and corrections

| Defect in the first prototype | Correction | Verification |
| --- | --- | --- |
| A Russian browser preference could override the specified English first-visit default. | Load the saved explicit choice, otherwise use English. | T-08, T-10, T-12 |
| Navigation landmark labels stayed English when users chose another language. | Localize the landmark labels alongside visible text and document metadata. | T-01, T-02, T-08, T-13 |
| The skip link pointed at a main landmark without an explicit focus target. | Make the main element focusable by adding `tabindex="-1"`. | T-11 and T-22 |
| The first version probed browser storage with a write at page load. | Read the saved preference in a guarded block and write only after the visitor changes language. | T-07, T-09 |

T-15 verifies that missing translations fall back to English. T-16 verifies the static fallback when the locale asset does not load.

## HTTPS, input validation, secrets, authentication, failure handling, backup

The site has no text input or sign-in. JavaScript applies translations as text. The live browser loaded the CSS and both scripts over HTTPS. The rendered page exposed three HTTPS GitHub links. Git history preserves the project source, first prototype and documentation.

