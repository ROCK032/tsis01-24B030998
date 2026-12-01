---
id: 1
date: 2026-12-01
tool: Bolt
model: Not displayed
stage: planning
---

## Prompt summary

Ask Bolt to review the static architecture, risks, two iterations and acceptance checks before writing code.

## Exact prompt

Plan the first iteration of an individual KBTU student portfolio for the Software Engineering TSIS #01. Return a short review of the plan only. Do not write code yet.
Requirements: a static one-page site for InfinityFree htdocs over HTTPS, using semantic HTML, CSS and vanilla JS with no build step. Mandatory locales kk, ru and en. Visible language buttons need data-testid="lang-kk", "lang-ru" and "lang-en". Switching languages updates document lang, title, description, all section content and navigation while preserving the current section. Save the choice locally only when browser storage is usable.
Required sections use data-section="intro", "education", "subjects", "activities", "projects", "plans", "contact", "privacy". Use skip navigation, visible keyboard focus, mobile layout with no overflow at 375 px, and no insecure links or third-party services. No authentication or contact form. Use neutral sample content for the layout. A student will add verified content later. Separate index.html, styles.css, content.js, and site.js in src/. The visual direction is an understated editorial portfolio, midnight navy and mint, clear full-width project cards and generous legible spacing.
Identify architectural risks, then propose a two-iteration backlog and six representative Given/When/Then acceptance checks.

## Complete response

Plan: KBTU Student Portfolio — TSIS #01 (Static One-Page Site for InfinityFree)

1. Architectural Risks (review first)

- Language switching drift. With three locales maintained in one dictionary file, it is easy for a translation to be missed or for a section to update while the page title/description does not. Mitigation: content lives in one structured dictionary in content.js with all three locales side by side per key, so gaps are visible at a glance, and a startup check logs any missing keys to the console during development.
- Losing the current section on language switch. Re-rendering content can reset scroll position or collapse an open section. Mitigation: language switching replaces only text nodes and attribute values; it never rebuilds the page structure, so scroll position and the active section survive.
- Storage restrictions on InfinityFree/free hosts. Some environments block or sandbox local storage, which can throw errors. Mitigation: every storage read/write is wrapped so the site silently falls back to "no saved preference" — the language simply defaults to the browser's language.
- Horizontal overflow at 375 px. Full-width project cards and long words (URLs, course names) are the usual culprits. Mitigation: fluid layout with no fixed widths, plus a manual check at 375 px on every iteration.
- Deploy drift between src/ and htdocs/. Since there is no build step, files can be copied incompletely or with stale versions. Mitigation: the deploy step is a plain copy of the four files, documented in a short README so it is repeatable.

2. Iteration 1 — Structure, Styling, Static Layout

- Build index.html with semantic structure: one <header>, <nav> with skip link, <main> containing all eight sections tagged with their data-section values (intro, education, subjects, activities, projects, plans, contact, privacy), and a <footer>.
- Three visible language buttons in the navigation with the required data-testid attributes: lang-kk, lang-ru, lang-en.
- Full CSS in styles.css: midnight navy background, mint accent, editorial typography, generous spacing, full-width project cards, responsive mobile layout with no overflow at 375 px, visible keyboard focus outline on every interactive element, and a dark-on-light treatment for the privacy and contact sections to break up the long page.
- Fill all sections with neutral sample content (clearly placeholder, e.g. "Sample Project — to be replaced with verified content") so the student can swap in real content later without touching layout.
- Result: a complete, good-looking single page that works in one language end to end.

3. Iteration 2 — Language Engine, Polishing, Deployment

- Build content.js holding all three locale dictionaries (kk, ru, en) for the title, meta description, navigation labels, and every section's heading and body.
- Build site.js: on language button click, swap all text, update document.documentElement.lang, the <title>, and the meta description; keep the user scrolled to the same section they were viewing.
- Persist the chosen language in local storage only if storage works; otherwise ignore and continue silently. On page load, restore the saved language, falling back to the browser's language.
- Accessibility pass: verify skip navigation works, tab order is logical, focus is visible after using the language buttons, and aria-pressed reflects the active language.
- Security/deployment pass: confirm every link is HTTPS, no third-party scripts or fonts, no forms or authentication; assemble htdocs/ with the four files and verify the live site over HTTPS.

4. Acceptance Checks (Given / When / Then)

1. Given the site is open in Kazakh, When the visitor clicks the language button for Russian (data-testid="lang-ru"), Then every section, the navigation, the page title, and the page description appear in Russian, and the page reports lang="ru".
2. Given the visitor has scrolled to the projects section, When they switch the language, Then the projects section content updates in place and the page stays at the projects section.
3. Given the visitor switches to English, When they close and reopen the browser tab (with storage available), Then the site loads in English without them clicking anything.
4. Given the browser blocks local storage, When the visitor switches language and reloads, Then the site still works and simply shows the browser's default language, with no error shown to the visitor.
5. Given a visitor navigates only with the keyboard, When they press Tab from the top of the page, Then the skip-navigation link is the first item and receives a clearly visible focus outline; Then pressing Enter jumps past the navigation to the main content.
6. Given the page is viewed on a 375 px wide phone screen, When the visitor scrolls through all sections including the full-width project cards, Then no horizontal scrolling or clipped content appears anywhere on the page.

Questions before building

- Should the privacy section be a visible section on the page, or would you prefer it as a collapsible/linked note at the bottom?
- For the sample content, should names, course names, and project titles be neutral English placeholders, or already written in all three languages to model the final shape?
- Is Kazakh the default first-visit language, or should it follow the visitor's browser language with Kazakh as fallback?

Summary: This is a two-iteration plan for a static, single-page trilingual portfolio: first establish the semantic structure, navy-and-mint editorial styling, and mobile-safe layout; then add the language engine with persistence, accessibility polish, and InfinityFree deployment. The main risks — missing translations, losing scroll position on language switch, and storage restrictions on free hosting — are each addressed with a concrete fallback. Switch to build mode when you are ready for Iteration 1 to be implemented.

## Output used

Four static files, retained section anchors, one dictionary file, graceful storage failure and responsive checks.

## Problems found

The browser-language recommendation conflicts with the selected English first-visit default.

## Changes made

Specified English and all three working locales for the first usable prototype.

## Verification sources

docs/01_requirements.md, docs/03_design.md, ai/exchange-02.md.
