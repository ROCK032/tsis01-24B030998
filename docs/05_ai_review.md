# AI workflow and agentic review

The Bolt project received the requirements, file map, the no-build and InfinityFree constraints, and the revised production language controller for the final review. The initial prompt and first code are archived in `docs/evidence/`. Exact prompts, responses and decisions are recorded in `ai/`.

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Fall back to English when storage has no valid explicit choice. | accepted | This is the first-visit decision stated in the requirements and the implementation prompt. | `src/site.js`, T-08, T-10, T-12 |
| R-02 | Translate navigation landmark names together with visible text. | accepted | Screen-reader navigation names should match the selected locale. | `src/index.html`, `src/site.js`, T-01, T-02, T-08 and T-13 |
| R-03 | Keep a semantic static English baseline. | accepted | The page, projects and contact should still be usable if script loading fails. | `src/index.html`, T-12 |
| R-04 | Derive supported locales from the dictionary instead of maintaining a separate array. | corrected | An own-property check avoids a redundant array. Static buttons remain written in HTML so their mandated test IDs are present. The locale coverage test detects drift. | `src/site.js`, T-10, T-13 |
| R-05 | Combine text and label updates into one either-or branch. | rejected | Text and accessible names can both need localization on one element. Separate passes apply each independently and are short enough to read directly. | `src/site.js`, T-01, T-02, T-13 |

The final agent review is recorded in ai/exchange-06.md. It identified missing-key behavior and incomplete startup when the dictionary asset is absent. Both were addressed and covered by T-15 and T-16. The production HTML uses deferred scripts in dictionary-then-controller order. The local evidence currently covers source structure and the language runtime fixture. It does not establish 375 px rendering, a manual second-person check or a successful deployment.
