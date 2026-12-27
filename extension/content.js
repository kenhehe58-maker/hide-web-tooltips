(() => {
  const STYLE_ID = "hide-web-tooltips-style";
  const TITLE_ATTR = "data-hwt-title";
  const SVG_TITLE_ATTR = "data-hwt-svg-title";
  const rules = globalThis.HWT_RULES;
  if (!rules) return;

  let nativeTitleBlockerActive = false;

  function buildCss(selectors) {
    if (!selectors || selectors.length === 0) return "";
    return `${selectors.join(",\n")} {\n  display: none !important;\n  visibility: hidden !important;\n  pointer-events: none !important;\n  opacity: 0 !important;\n}`;
  }

  function handleMouseOver(event) {
    let el = event.target;
    while (el && el.nodeType === 1) {
      if (el.hasAttribute("title")) {
        const text = el.getAttribute("title");
        if (text && !el.hasAttribute(TITLE_ATTR)) {
          el.setAttribute(TITLE_ATTR, text);
        }
        el.removeAttribute("title");
      }
      if (el.tagName && el.tagName.toLowerCase() === "svg") {
        el.querySelectorAll("title").forEach((svgTitle) => {
          if (svgTitle.textContent && !svgTitle.hasAttribute(SVG_TITLE_ATTR)) {
            svgTitle.setAttribute(SVG_TITLE_ATTR, svgTitle.textContent);
            svgTitle.textContent = "";
          }
        });
      }
      el = el.parentElement;
    }
  }

  function restoreNativeTitles() {
    document.querySelectorAll(`[${TITLE_ATTR}]`).forEach((el) => {
      if (!el.hasAttribute("title")) {
        el.setAttribute("title", el.getAttribute(TITLE_ATTR));
      }
      el.removeAttribute(TITLE_ATTR);
    });
    document.querySelectorAll(`[${SVG_TITLE_ATTR}]`).forEach((svgTitle) => {
      svgTitle.textContent = svgTitle.getAttribute(SVG_TITLE_ATTR);
      svgTitle.removeAttribute(SVG_TITLE_ATTR);
    });
  }

  function setNativeTitleBlocker(enabled) {
    if (enabled && !nativeTitleBlockerActive) {
      document.addEventListener("mouseover", handleMouseOver, true);
      document.addEventListener("pointerover", handleMouseOver, true);
      nativeTitleBlockerActive = true;
    } else if (!enabled && nativeTitleBlockerActive) {
      document.removeEventListener("mouseover", handleMouseOver, true);
      document.removeEventListener("pointerover", handleMouseOver, true);
      nativeTitleBlockerActive = false;
      restoreNativeTitles();
    }
  }

  function applySettings(rawSettings) {
    const settings = {
      ...rules.DEFAULT_SETTINGS,
      ...(rawSettings || {}),
      sites: {
        ...rules.DEFAULT_SETTINGS.sites,
        ...((rawSettings && rawSettings.sites) || {})
      },
      customDomains: Array.isArray(rawSettings && rawSettings.customDomains)
        ? rawSettings.customDomains
        : []
    };

    const selectors = rules.getSelectorsForHost(location.hostname, settings);
    const existing = document.getElementById(STYLE_ID);

    if (selectors.length === 0) {
      if (existing) existing.remove();
      setNativeTitleBlocker(false);
      return;
    }

    setNativeTitleBlocker(true);

    const css = buildCss(selectors);
    if (existing) {
      if (existing.textContent !== css) existing.textContent = css;
      return;
    }

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
  }

  function isContextValid() {
    try {
      return Boolean(chrome && chrome.runtime && chrome.runtime.id && chrome.storage && chrome.storage.sync);
    } catch {
      return false;
    }
  }

  function refreshFromStorage() {
    if (!isContextValid()) return;
    try {
      chrome.storage.sync.get(rules.DEFAULT_SETTINGS, (items) => {
        if (!isContextValid()) return;
        applySettings(items);
      });
    } catch {
      // Extension was reloaded; tab needs a refresh.
    }
  }

  function init() {
    if (!isContextValid()) return;
    refreshFromStorage();

    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", refreshFromStorage, { once: true });
    }

    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName !== "sync" || !isContextValid()) return;
      if (changes.masterEnabled || changes.allSites || changes.sites || changes.customDomains) {
        refreshFromStorage();
      }
    });
  }

  init();
})();
