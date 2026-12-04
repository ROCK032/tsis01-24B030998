const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const sourceDir = path.resolve(__dirname, "../../src");
const html = fs.readFileSync(path.join(sourceDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(sourceDir, "styles.css"), "utf8");
const content = fs.readFileSync(path.join(sourceDir, "content.js"), "utf8");
const script = fs.readFileSync(path.join(sourceDir, "site.js"), "utf8");
const dictionary = vm.runInNewContext(content + "\nJSON.parse(JSON.stringify(SITE_CONTENT));");
const attributeValues = (attribute) => [...html.matchAll(new RegExp(attribute + '="([^"]+)"', "g"))].map((match) => match[1]);
const testIds = attributeValues("data-testid");
const keys = attributeValues("data-i18n");
const labelKeys = attributeValues("data-i18n-label");
const sections = attributeValues("data-section").sort();
const allExpectedSections = ["activities", "contact", "education", "intro", "plans", "privacy", "projects", "subjects"];

function start({ stored = null, blocked = false, omit = [], noDictionary = false } = {}) {
  let saved = stored;
  const root = { lang: "en" };
  const meta = {};
  const buttons = new Map(["kk", "ru", "en"].map((language) => {
    const button = {
      dataset: { lang: language },
      setAttribute(name, value) { this[name] = value; },
      addEventListener(name, callback) { this[name] = callback; }
    };
    return [language, button];
  }));
  const labels = labelKeys.map((key) => ({
    dataset: { i18nLabel: key },
    setAttribute(name, value) { this[name] = value; }
  }));
  const nodes = keys.map((key) => ({ dataset: { i18n: key } }));
  const nav = { hidden: true, querySelectorAll: () => [...buttons.values()] };
  const window = {
    get localStorage() {
      if (blocked) throw new Error("Storage disabled");
      return {
        getItem: (key) => { assert.equal(key, "portfolio-lang"); return saved; },
        setItem: (key, value) => { assert.equal(key, "portfolio-lang"); saved = value; }
      };
    }
  };
  const document = {
    documentElement: root,
    querySelector: (selector) => selector === ".lang-nav" ? nav : meta,
    querySelectorAll: (selector) => selector === "[data-i18n]" ? nodes : labels
  };
  const omissions = omit.map((key) => "delete SITE_CONTENT.ru[" + JSON.stringify(key) + "];").join("\n");
  const stringsSource = noDictionary ? "" : content + "\n" + omissions + "\n";
  vm.runInNewContext(stringsSource + script, { window, document });
  return {
    document, meta, nav, nodes, labels, buttons, saved: () => saved,
    select(language) { buttons.get(language).click(); }
  };
}

function languageMatches(state, language) {
  assert.equal(state.document.documentElement.lang, language);
  assert.equal(state.document.title, dictionary[language].docTitle);
  assert.equal(state.meta.content, dictionary[language].docDescription);
  for (const node of state.nodes) assert.equal(node.textContent, dictionary[language][node.dataset.i18n]);
  for (const label of state.labels) assert.equal(label["aria-label"], dictionary[language][label.dataset.i18nLabel]);
  for (const [choice, button] of state.buttons) assert.equal(button["aria-pressed"], String(choice === language));
}

const outcomes = [];
function check(id, criterion, category, steps, expected, passed, test) {
  let actual = passed;
  let result = "PASS";
  try {
    test();
  } catch (error) {
    actual = error.message;
    result = "FAIL";
  }
  outcomes.push({ id, criterion, category, steps, expected, actual, result });
}

check("T-01", "AC-01", "language", "Run the site script with HTML translation keys and activate RU", "Russian content, labels, title, description and lang", "All Russian values matched", () => {
  const state = start();
  state.select("ru");
  languageMatches(state, "ru");
});
check("T-02", "AC-02", "language", "Activate KK in the same DOM fixture", "Kazakh strings and metadata including lang=kk", "All Kazakh values matched", () => {
  const state = start();
  state.select("kk");
  languageMatches(state, "kk");
});
check("T-03", "AC-03", "content", "Inspect education and subject data in the static HTML", "University, program and selected coursework present", "KBTU, Computer Systems and Software and three subjects present", () => {
  assert.match(html, /Kazakh-British Technical University/);
  assert.match(html, />Computer Systems and Software</);
  const subjects = keys.filter((key) => key.startsWith("subjects.") && key !== "subjects.title");
  assert.equal(subjects.length, 3);
});
check("T-04", "AC-04", "content", "Inspect the two project cards in HTML", "Flutter Practice 12 and Smart Campus Lab with descriptions", "Both project cards and descriptions are present", () => {
  assert.match(html, />Flutter Practice 12</);
  assert.match(html, />Smart Campus Lab</);
  assert.ok(keys.includes("projects.campusText") && keys.includes("projects.flutterText"));
});
check("T-05", "AC-05", "navigation", "Match all internal anchors against HTML ids", "Each internal link points at an existing id", "Every href fragment has a target. Mobile viewport rendering awaits browser verification.", () => {
  const ids = new Set(attributeValues("\\bid"));
  const anchors = attributeValues("href").filter((href) => href.startsWith("#"));
  assert.ok(anchors.includes("#education"));
  for (const anchor of anchors) assert.ok(ids.has(anchor.slice(1)), anchor);
});
check("T-06", "AC-06", "links", "Inspect the href of the public professional contact", "Contact uses the expected HTTPS GitHub profile", "Contact href matches https://github.com/ROCK032", () => {
  assert.match(html, /href="https:\/\/github\.com\/ROCK032" data-i18n="contact\.link"/);
});
check("T-07", "AC-07", "storage", "Select KK and restart with the stored value", "Kazakh restored without another click", "KK persisted and was restored", () => {
  const state = start();
  state.select("kk");
  assert.equal(state.saved(), "kk");
  languageMatches(start({ stored: state.saved() }), "kk");
});
check("T-08", "AC-08", "language", "Start in Russian and activate EN", "English content, metadata and pressed status restored", "All English values matched", () => {
  const state = start({ stored: "ru" });
  state.select("en");
  languageMatches(state, "en");
});
check("T-09", "", "error handling", "Make browser storage throw SecurityError and activate RU", "Language switches without a persistent preference", "RU applied and saved value stayed empty", () => {
  const state = start({ blocked: true });
  state.select("ru");
  languageMatches(state, "ru");
  assert.equal(state.saved(), null);
});
check("T-10", "", "error handling", "Restart with an invalid locale in browser storage", "Site uses the English default", "English applied without altering the invalid value", () => {
  languageMatches(start({ stored: "unknown-language" }), "en");
});
check("T-11", "", "accessibility", "Inspect keyboard landmarks, skip target and focus styling", "Skip link targets focusable main and controls have a visible focus style", "Skip link, main tabindex, buttons and focus styling found", () => {
  assert.match(html, /<body>\s*<a class="skip-link" href="#main"/);
  assert.match(html, /<main id="main"[^>]+tabindex="-1"/);
  assert.equal(testIds.length, 3);
  assert.match(css, /:focus-visible\s*\{[^}]*outline:/);
  assert.equal(start().nav.hidden, false);
});
check("T-12", "", "compatibility", "Inspect the English baseline before JS runs", "Useful content exists without JS and inert controls are hidden", "Eight content sections, static English and initially hidden language navigation found", () => {
  assert.match(html, /<html lang="en">/);
  assert.deepEqual(sections, allExpectedSections);
  assert.match(html, /class="lang-nav"[^>]+hidden/);
  assert.match(html, /data-i18n="intro\.body">I study Computer Systems and Software\./);
});
check("T-13", "", "localization", "Match markup translation keys to all dictionaries", "Every key and its translated label have a non-empty value in all three locales", "All markup keys mapped to non-empty translated strings", () => {
  const expectedKeys = new Set([...keys, ...labelKeys, "docTitle", "docDescription"]);
  for (const language of ["kk", "ru", "en"]) {
    const strings = dictionary[language];
    assert.deepEqual(new Set(Object.keys(strings)), expectedKeys);
    for (const key of expectedKeys) assert.ok(strings[key].trim(), language + " " + key);
  }
});
check("T-14", "", "security", "Inspect public links and resolve the declared static dependencies", "HTTPS external URLs, local assets and no form", "All referenced local assets exist; links are HTTPS and no form is present", () => {
  const references = [...attributeValues("href"), ...attributeValues("src")];
  for (const reference of references) {
    if (/^https:\/\//.test(reference) || reference.startsWith("#")) continue;
    const assetPath = reference.split(/[?#]/, 1)[0];
    assert.ok(fs.existsSync(path.join(sourceDir, assetPath)), reference);
  }
  assert.doesNotMatch(html + css, /\bhttp:\/\//);
  assert.doesNotMatch(html, /<form\b/i);
  assert.doesNotMatch(css, /@import|url\(\s*["']?https?:/i);
});
check("T-15", "", "error handling", "Omit one Russian text and landmark translation and select RU", "Missing strings fall back to English without interrupting working Russian text", "English fallbacks displayed for both missing keys, Russian remained active", () => {
  const state = start({ omit: ["intro.cta", "languageNav"] });
  state.select("ru");
  const link = state.nodes.find((node) => node.dataset.i18n === "intro.cta");
  const label = state.labels.find((node) => node.dataset.i18nLabel === "languageNav");
  assert.equal(link.textContent, dictionary.en["intro.cta"]);
  assert.equal(label["aria-label"], dictionary.en.languageNav);
  assert.equal(state.document.documentElement.lang, "ru");
});
check("T-16", "", "error handling", "Run the controller with the dictionary script missing", "Keep baseline English, suppress inactive language controls and produce no exception", "English baseline retained and incomplete controls stayed hidden", () => {
  const state = start({ noDictionary: true });
  assert.equal(state.document.documentElement.lang, "en");
  assert.equal(state.nav.hidden, true);
});
console.log(JSON.stringify(outcomes));
process.exitCode = Number(outcomes.some(({ result }) => result === "FAIL"));
