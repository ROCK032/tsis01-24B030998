# Website design

The public portfolio uses one HTML page with eight sections and in-page navigation. A header contains a language switch and links to the main sections. The mobile header wraps to separate the language and section controls. The site uses the same structure in all three languages.

## Architecture

- `src/index.html` provides the semantic English baseline and translation keys.
- `src/styles.css` provides responsive layout, typography and focus styles.
- `src/content.js` holds the approved strings for each locale.
- `src/site.js` handles language changes and restores the saved preference. If storage is unavailable, language switching still works for the current visit.
- A browser requests the static files over HTTPS. The deployed pages have no application back end.

The language control remains in the header. Selecting a language updates visible text, accessibility labels, metadata, the pressed state and the root document language. Section anchors stay the same so switching languages preserves context.

## Design decisions

| Decision | Benefit | Trade-off |
| --- | --- | --- |
| One page with stable anchors | A single language control and direct links to sections keep the site simple to navigate and deploy. | The whole portfolio shares one page title and gets longer as entries are added. |
| Centralized strings with a useful English HTML baseline | All translations can be reviewed together, while visitor access to the baseline survives script blocking. | Additions to the baseline must also be entered in the locale file. |
| Public GitHub contact link | Visitors have a public contact route without requiring the site to collect information. | The contact experience depends on GitHub. |

Editable diagrams and wireframes are in `docs/diagrams/`. Third-party reuse, if any, is recorded in `LICENSES.md`.
