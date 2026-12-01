/* Language switching, persistence and state for the portfolio page. */
/* eslint-disable */

(function () {
  "use strict";

  var STORAGE_KEY = "portfolio-lang";
  var SUPPORTED = ["kk", "ru", "en"];
  var DEFAULT_LANG = "en";

  var storageUsable = (function () {
    try {
      var probe = "__portfolio_probe__";
      window.localStorage.setItem(probe, "1");
      window.localStorage.removeItem(probe);
      return true;
    } catch (err) {
      return false;
    }
  })();

  function readSavedLang() {
    if (!storageUsable) return null;
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return SUPPORTED.indexOf(value) !== -1 ? value : null;
    } catch (err) {
      return null;
    }
  }

  function saveLang(lang) {
    if (!storageUsable) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* Blocked mid-session: keep working without persistence. */
    }
  }

  function detectInitialLang() {
    var saved = readSavedLang();
    if (saved) return saved;
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    var base = String(nav).slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(base) !== -1 ? base : DEFAULT_LANG;
  }

  function applyLang(lang) {
    var dict = SITE_CONTENT[lang];
    if (!dict) return;

    var nodes = document.querySelectorAll("[data-i18n]");
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute("data-i18n");
      if (Object.prototype.hasOwnProperty.call(dict, key)) {
        nodes[i].textContent = dict[key];
      }
    }

    document.documentElement.setAttribute("lang", lang);
    document.title = dict.docTitle;

    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", dict.docDescription);

    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var j = 0; j < buttons.length; j++) {
      var pressed = buttons[j].getAttribute("data-lang") === lang;
      buttons[j].setAttribute("aria-pressed", pressed ? "true" : "false");
    }
  }

  function init() {
    var buttons = document.querySelectorAll(".lang-btn[data-lang]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function (event) {
        var lang = event.currentTarget.getAttribute("data-lang");
        applyLang(lang);
        saveLang(lang);
      });
    }

    applyLang(detectInitialLang());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
