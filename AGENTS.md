# Agent instructions

## Scope

Maintain the static personal portfolio in `src/` and its traceable TSIS documentation. The production web root must run without a build step, tracking, logins or a database.

## Commands

- Preview from the repository root with `python -m http.server 8000 --bind 127.0.0.1 --directory src`.
- Check JavaScript syntax with `node --check src/content.js` and `node --check src/site.js`.

## Conventions

- Save all text files as UTF-8. Keep stable anchors, required test IDs and exact template filenames.
- Review every changed translation in `kk`, `ru` and `en`. Verify all biographical claims with the student.
- Record actual test outcomes and planned follow-up in `docs/04_testing.md` and `docs/tests.csv`.

## Acceptance criteria

- Preserve the language switch, metadata updates, eight required sections and keyboard navigation.
- Check the site at 375 px and at a desktop width. Verify the released version on the public HTTPS URL.
- See `docs/requirements.csv` for numbered acceptance criteria.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
