# Testing, security and quality

## Automated checks

Sixteen automated checks passed on 2026-12-01. The run checks the static HTML and CSS structure and executes the production JavaScript in a Node DOM fixture. The output is in `docs/evidence/automated-checks.txt`, and individual results are in `tests.csv`. Run `node docs/evidence/automated-checks.cjs` from the repository root to repeat the source checks.

The fixture verifies all locale strings, metadata and labels, language persistence, blocked storage, and the fallback for an unrecognized locale. Source checks cover the skip-link target, focus styling, section IDs, relative assets and the HTTPS contact link. GitHub returned both named coursework repositories. T-05 verifies that the Education anchor exists. The full 375 px browser test for AC-05 is pending.

## Manual user testing

Pending. The local HTTP address timed out from Chrome. Repeat on the published site at 375 px and on a desktop, then have another person try switching language, finding a project and following the GitHub contact link. Record that person's observations and the browser used.

## Defects and corrections

| Defect in the first prototype | Correction | Verification |
| --- | --- | --- |
| A Russian browser preference could override the specified English first-visit default. | Load the saved explicit choice, otherwise use English. | T-08, T-10, T-12 |
| Navigation landmark labels stayed English when users chose another language. | Localize the landmark labels alongside visible text and document metadata. | T-01, T-02, T-08, T-13 |
| The skip link pointed at a main landmark without an explicit focus target. | Make the main element focusable by adding `tabindex="-1"`. | T-11. Keyboard behavior still needs a browser check. |
| The first version probed browser storage with a write at page load. | Read the saved preference in a guarded block and write only after the visitor changes language. | T-07, T-09 |

T-15 verifies that missing translations fall back to English. T-16 verifies the static fallback when the locale asset does not load.

## HTTPS, input validation, secrets, authentication, failure handling, backup

The site takes no user text input and has no authentication. The JavaScript only uses known dictionary keys and applies translations as text. External links use HTTPS. The project source, first prototype and documentation have Git history. HTTPS, asset paths, mobile layout and external links must be checked on the final InfinityFree URL.

