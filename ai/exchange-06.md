---
id: 6
date: 2026-12-01
tool: Bolt
model: Not displayed
stage: review
---

## Prompt summary

Review the revised production language controller for locale requirements, security, accessibility and maintainability.

## Exact prompt

```text
Act as the final code review agent for the TSIS #01 portfolio. Do not edit files. Review the actual revised production language controller below and the stated HTML conventions for requirements, security, accessibility and maintainability. Required behavior: kk/ru/en, English by default, remembered explicit choice when storage works, multilingual text/title/description/lang, usable at 375 px, keyboard access, and a complete static English baseline with JS off. HTML uses a focusable main with a skip link, hidden language navigation until JS initializes, relative deferred scripts, aria-pressed on buttons and eight semantic sections. All external links are HTTPS GitHub URLs. An automated fixture passed 14 checks, but browser and InfinityFree testing are pending. Give five actionable findings, cite code or requirements, and separate confirmed issues from items needing live verification.

Production controller:
(() => {
  const storageKey = "portfolio-lang";
  const defaultLanguage = "en";
  const languageNav = document.querySelector(".lang-nav");
  const buttons = languageNav.querySelectorAll("[data-lang]");
  const textNodes = document.querySelectorAll("[data-i18n]");
  const labelNodes = document.querySelectorAll("[data-i18n-label]");
  const description = document.querySelector('meta[name="description"]');
  function savedLanguage() {
    try { return window.localStorage.getItem(storageKey); }
    catch { return null; }
  }
  function applyLanguage(language) {
    const strings = SITE_CONTENT[language];
    textNodes.forEach((node) => { node.textContent = strings[node.dataset.i18n]; });
    labelNodes.forEach((node) => { node.setAttribute("aria-label", strings[node.dataset.i18nLabel]); });
    buttons.forEach((button) => { button.setAttribute("aria-pressed", String(button.dataset.lang === language)); });
    document.documentElement.lang = language;
    document.title = strings.docTitle;
    description.content = strings.docDescription;
  }
  const saved = savedLanguage();
  applyLanguage(Object.hasOwn(SITE_CONTENT, saved) ? saved : defaultLanguage);
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const language = button.dataset.lang;
      applyLanguage(language);
      try { window.localStorage.setItem(storageKey, language); } catch { }
    });
  });
  languageNav.hidden = false;
})();
```

## Complete response

Final Code Review — TSIS #01 Portfolio Language Controller

Important context first: the revised controller you pasted does not match the files currently on disk. The src/ folder still contains the earlier version (with browser-language sniffing, separate storageUsable flag, no data-i18n-label handling, no languageNav.hidden toggle, no defer). Reviewing the code you provided, as instructed:

Finding 1 — Confirmed: unguarded fallback when a language key is missing

Where: textNodes.forEach((node) => { node.textContent = strings[node.dataset.i18n]; });

If any dictionary entry is missing, strings[key] is undefined and the visible text of that element is wiped out entirely (replaced with the literal word "undefined" in some browsers, empty in others). Same risk applies to labelNodes (setting aria-label to "undefined").

This is a regression compared to the current on-disk version, which explicitly guards with Object.prototype.hasOwnProperty.call(dict, key). With 46 keys × 3 languages, a single typo silently breaks a section. Fix: restore the has-own-property guard (or skip if undefined) before assigning.

Severity: high for maintainability, since it turns a typo into a visible bug on the live site.

Finding 2 — Confirmed: saved value is not validated against the supported list before use

Where: Object.hasOwn(SITE_CONTENT, saved) ? saved : defaultLanguage — this correctly validates against the dictionary itself, which is good. However, savedLanguage() returns the raw string with no length cap or format check. A corrupted or tampered storage value (e.g. a very long string) will still be passed through Object.hasOwn, which is safe (returns false), so this is not exploitable — flagging it as an observation, not a defect. No action needed beyond noting the validation is delegated entirely to the dictionary lookup, which is an acceptable pattern here.

Finding 3 — Confirmed: navigation visibility depends on JavaScript succeeding, with no fallback if it fails

Where: languageNav.hidden = false; at the end of the script.

The stated convention is "hidden language navigation until JS initializes" — good progressive enhancement, and it correctly hides the buttons when JS is disabled. But the toggle happens at the end of the script, after applyLanguage and the button binding. If applyLanguage throws (e.g. Finding 1 combined with a different failure), or if SITE_CONTENT fails to load, the navigation stays hidden and the user has no way to switch language at all.

Fix: move languageNav.hidden = false; to the top of the IIFE (immediately after the element lookups), or wrap the language-application block in try/catch that unhides the nav in a finally block. Either keeps the progressive-enhancement contract while making the control surface resilient.

Severity: medium. Only reachable when a JS error occurs, but the failure mode (silently invisible controls) is the worst kind.

Finding 4 — Needs live verification: elements are queried at script parse time, ordering-sensitive

Where: the top-level const languageNav = document.querySelector(".lang-nav"); etc., executed immediately when the script runs.

With defer (stated convention), this is fine — the DOM is parsed. Without defer, or if the scripts are placed in <head> without defer, every query returns null and the script throws immediately. The current on-disk index.html (line 119–120) loads scripts at the end of <body> without the defer attribute — so the current deployment would break this controller.

This is exactly the kind of thing the 14-check automated fixture would catch if it loads the page the same way a browser would. Needs browser verification that defer is actually present on both script tags in the shipped HTML before sign-off.

Finding 5 — Needs live verification: catch { } without binding

Where: try { window.localStorage.setItem(storageKey, language); } catch { } and catch { return null; }

Optional catch binding (catch { with no parameter) is ES2019+ syntax. Modern browsers handle it; older Safari (before ~12) and some WebView environments throw a syntax error at parse time, which would take down the entire script, including the unhide of the navigation and all bindings. If the target audience's browser support matrix is modern-only, this is fine — but for a university assignment where the grader may use any device, this is worth confirming against the actual minimum-browser requirement. Needs verification against the supported-browser list, not a code change today.

Summary

| # | Finding | Status | Severity |
| --- | --- | --- | --- |
| 1 | Missing dictionary key wipes element text/label | Confirmed (by reading the code) | High |
| 2 | Saved value validated only via dictionary lookup | Confirmed safe | Informational |
| 3 | Nav stays hidden if any earlier script line throws | Confirmed (by reading the code) | Medium |
| 4 | defer convention vs current on-disk script tags | Needs live verification | High if missing |
| 5 | catch { } syntax support on older browsers | Needs live verification | Low-Medium |

Confirmed issues (1 and 3) are containment-level: one guard clause and one reordering, both under ten lines. Items 4 and 5 are not confirmable from static review alone and belong on the pending browser/InfinityFree checklist before sign-off, alongside the existing 375 px, keyboard, anchor and HTTPS checks from the earlier QA matrix.

## Output used

Missing-key handling and an explicit check for the locale asset before initialization.

## Problems found

Bolt correctly observed that its own project contained the original prototype. Its deployment warning compared that prototype against the pasted revised controller. The current GitHub HTML loads the dictionary before the controller with defer on both. The suggestion to expose controls early could leave visible buttons that cannot work when the dictionary is unavailable.

## Changes made

Fall back to the English value for a missing translation. Skip initialization when the dictionary is absent, retaining the English HTML and keeping inactive controls hidden.

## Verification sources

src/index.html, src/site.js, docs/tests.csv T-13, T-15 and T-16. Browser and InfinityFree checks are tracked separately.
