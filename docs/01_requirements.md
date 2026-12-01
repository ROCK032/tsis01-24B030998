# Requirements and Agile plan

## Audience and goal

The website introduces Bassarbek Shynggyskhan, a KBTU student in Computer Systems and Software, to classmates, instructors and visitors looking for examples of his coursework. Visitors can read the same portfolio in Kazakh, Russian or English, learn what the student built and open his public GitHub profile.

## Scope and constraints

- Publish one responsive portfolio page over HTTPS on InfinityFree with all eight required content sections.
- Use a language switcher on the main page. The English version is the initial view.
- Include descriptions of Flutter Practice 12 and Smart Campus Lab based on work the student has already done.
- Provide a GitHub contact link. Keep authentication, forms, analytics and a database outside the scope.
- Keep the student ID and class schedule off the site. The previous school, hobbies and achievements are pending confirmation.
- Follow the required repository layout, identifiers and HTML attributes from the submission guide.

## Risks

| Risk | Response |
| --- | --- |
| Missing or inaccurate student information | Confirm names and claims with the student. Use factual project descriptions while other details are pending. |
| Incomplete or inaccurate Kazakh text | Compare section content across all three locales and ask a fluent speaker to review the published site. |
| Layout overflow or inaccessible controls on phones | Test at 375 px and at a desktop width. Check keyboard access and focus. |
| Broken links or incomplete InfinityFree upload | Upload the contents of `src/` to `htdocs/`, then retest the public URL and its assets. |
| Accidental disclosure in Git history | Review staged files before pushing and keep account credentials out of the project directory. |

## Prioritized backlog

| Iteration | Priority | Work | Requirements |
| --- | --- | --- | --- |
| 1 | High | Create semantic sections, confirm publishable content and wire up navigation. | FR-03, FR-04, FR-05, FR-06, FR-07, NFR-04, NFR-06 |
| 1 | High | Add language switching, translated content and local language preference. | FR-01, FR-02, FR-08 |
| 1 | High | Add responsive layout and accessible controls for desktop and mobile. | NFR-01, NFR-02, NFR-03 |
| 2 | High | Review AI-generated code, run traceable tests, correct defects and upload the release. | NFR-01, NFR-03, NFR-04, NFR-05, NFR-06 |
| 2 | Medium | Perform a second-person test, gather screenshots and verify the hosted release. | FR-01 through FR-08, NFR-01 through NFR-07 |

The requirements and acceptance criteria are listed in `requirements.csv`. Teacher feedback and changes will be recorded in `08_checkpoints.md` as they occur.
