# Reflection

## From the first prompt to the portfolio

I set out to make a portfolio that a course reviewer could open directly and read in Kazakh, Russian or English. I started with requirements and acceptance checks because “make a student website” leaves too many decisions to the first generated result. I chose one page with section anchors and four static files. This gave each file a clear purpose, let the HTML open without a build step and made the deployment folder easy to inspect before upload.

The first Bolt prompt asked for a plan, including a simple architecture and risks that could affect the three language versions. The next exchange produced the baseline site. Its placeholder biography made it possible to inspect the layout before writing final copy. I kept the page structure and the centralized translation dictionary. Then I added my KBTU program and descriptions of Flutter Practice 12 and Smart Campus Lab. I limited the profile to coursework and project links that I could describe accurately. The site uses GitHub for contact, and the browser can store the selected language on the same device.

## What I verified

The first prototype behaved differently from its summary. It could use the browser language when a visitor had never chosen a language, although the design specified English for that case. Some navigation labels also stayed in English after switching languages. These were useful examples of why a short completion message is insufficient evidence. I corrected the startup rule and linked accessible names and metadata to the same dictionary as the visible text. I also added a fallback for a missing translation and checked what happens when the dictionary or browser storage is unavailable.

The final code review included five observations. I traced them back to the revised repository because the Bolt project still contained the first prototype. I kept the rule that shows the language controls after the controller starts successfully. This leaves the English page usable if the language file is missing. The source checks and the JavaScript fixture passed sixteen cases, including language selection, the HTML section markers, local storage failure and missing translations. These checks establish specific behaviors of the source and controller. Layout and keyboard interaction still depend on the browser.

## Release and next improvement

I kept the prototype and the later version in separate commits. This makes it possible to compare the original result with the corrections and match review decisions to the code. The release was deployed to a free InfinityFree subdomain. Hosted Chrome checks covered the desktop view, three language selections at 375 pixels, the Education anchor and keyboard focus. The browser also retained Russian after a reload. A separate visitor tested the live site in a laptop browser and successfully switched the language and found Projects.

For the next iteration, I would add a short browser smoke test before asking for the final code review. I would have it exercise the skip link, language toggle and selected project links at the required phone width. That would connect the acceptance criteria to browser behavior earlier and make it easier to repeat the checks after a translation or layout change.
