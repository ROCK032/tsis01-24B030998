(() => {
  "use strict";

  if (typeof SITE_CONTENT === "undefined") return;

  const storageKey = "portfolio-lang";
  const defaultLanguage = "en";
  const languageNav = document.querySelector(".lang-nav");
  const buttons = languageNav.querySelectorAll("[data-lang]");
  const textNodes = document.querySelectorAll("[data-i18n]");
  const labelNodes = document.querySelectorAll("[data-i18n-label]");
  const description = document.querySelector('meta[name="description"]');

  function savedLanguage() {
    try {
      return window.localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function applyLanguage(language) {
    const strings = SITE_CONTENT[language];
    const fallback = SITE_CONTENT[defaultLanguage];
    textNodes.forEach((node) => {
      const key = node.dataset.i18n;
      const text = strings[key] ?? fallback[key];
      if (text !== undefined) node.textContent = text;
    });
    labelNodes.forEach((node) => {
      const key = node.dataset.i18nLabel;
      const label = strings[key] ?? fallback[key];
      if (label !== undefined) node.setAttribute("aria-label", label);
    });
    buttons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.lang === language));
    });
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
      try {
        window.localStorage.setItem(storageKey, language);
      } catch {
        // The current language still works when storage is unavailable.
      }
    });
  });
  languageNav.hidden = false;
})();
