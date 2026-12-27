(() => {
  const GLOBAL_TOOLTIP_SELECTORS = [
    '[role="tooltip"]',
    ".tippy-box",
    "[data-tippy-root]",
    ".MuiTooltip-popper",
    ".MuiTooltip-tooltip",
    ".ant-tooltip",
    ".bs-tooltip-top",
    ".bs-tooltip-bottom",
    ".bs-tooltip-start",
    ".bs-tooltip-end",
    '[data-scope="tooltip"][data-part="content"]',
    "tool-tip",
    ".tooltipped::before",
    ".tooltipped::after",
    "faceplate-tooltip"
  ];

  const DEFAULT_SITES = [
    {
      id: "facebook",
      name: "Facebook",
      hint: "facebook.com (incl. chat)",
      domains: ["facebook.com", "web.facebook.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]'
      ]
    },
    {
      id: "messenger",
      name: "Messenger",
      hint: "messenger.com only",
      domains: ["messenger.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]'
      ]
    },
    {
      id: "youtube",
      name: "YouTube",
      hint: "youtube.com",
      domains: ["youtube.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]',
        "tp-yt-paper-tooltip",
        "#tooltip.tp-yt-paper-tooltip",
        "yt-tooltip",
        ".ytTooltipContainerHost",
        ".ytTooltipContainerDefaultTooltipContent",
        "yt-tooltip-view-model",
        "ytd-tooltip-renderer",
        ".ytp-tooltip",
        ".ytTooltipComponentHost",
        ".ytTooltipComponentContainer"
      ]
    },
    {
      id: "x",
      name: "X / Twitter",
      hint: "x.com, twitter.com",
      domains: ["x.com", "twitter.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]',
        '[data-testid="toolTip"]'
      ]
    },
    {
      id: "discord",
      name: "Discord Web",
      hint: "discord.com",
      domains: ["discord.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]',
        '[class*="tooltip_"]'
      ]
    },
    {
      id: "reddit",
      name: "Reddit",
      hint: "reddit.com",
      domains: ["reddit.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]',
        "faceplate-tooltip",
        'div[id^="tooltip-"]'
      ]
    },
    {
      id: "github",
      name: "GitHub",
      hint: "github.com",
      domains: ["github.com"],
      enabled: true,
      selectors: [
        '[role="tooltip"]',
        "tool-tip",
        ".tooltipped::before",
        ".tooltipped::after"
      ]
    },
    {
      id: "notion",
      name: "Notion",
      hint: "notion.so, notion.site",
      domains: ["notion.so", "notion.site"],
      enabled: true,
      selectors: [
        '[role="tooltip"]'
      ]
    }
  ];

  const DEFAULT_CUSTOM_SELECTORS = GLOBAL_TOOLTIP_SELECTORS;

  const DEFAULT_SETTINGS = {
    masterEnabled: true,
    allSites: true,
    sites: Object.fromEntries(DEFAULT_SITES.map((s) => [s.id, s.enabled])),
    customDomains: []
  };

  function normalizeDomain(input) {
    if (!input || typeof input !== "string") return "";
    let value = input.trim().toLowerCase();
    value = value.replace(/^https?:\/\//, "");
    value = value.replace(/^www\./, "");
    value = value.split("/")[0].split("?")[0].split("#")[0];
    value = value.replace(/:\d+$/, "");
    if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(value)) return "";
    return value;
  }

  function hostMatchesDomain(hostname, domain) {
    const h = (hostname || "").toLowerCase();
    const d = (domain || "").toLowerCase();
    return h === d || h.endsWith("." + d);
  }

  function getSelectorsForHost(hostname, settings) {
    if (!settings || !settings.masterEnabled) return [];
    const matched = new Set();
    let explicitlyDisabled = false;
    let explicitlyMatched = false;

    for (const site of DEFAULT_SITES) {
      if (!site.domains.some((d) => hostMatchesDomain(hostname, d))) continue;
      explicitlyMatched = true;
      const isEnabled =
        settings.sites && typeof settings.sites[site.id] === "boolean"
          ? settings.sites[site.id]
          : site.enabled;
      if (!isEnabled) {
        explicitlyDisabled = true;
      } else {
        site.selectors.forEach((sel) => matched.add(sel));
      }
    }

    const customList = Array.isArray(settings.customDomains)
      ? settings.customDomains
      : [];
    for (const entry of customList) {
      const domain = typeof entry === "string" ? entry : entry.domain;
      const enabled = typeof entry === "string" ? true : entry.enabled !== false;
      if (!domain || !hostMatchesDomain(hostname, domain)) continue;
      explicitlyMatched = true;
      if (!enabled) {
        explicitlyDisabled = true;
      } else {
        DEFAULT_CUSTOM_SELECTORS.forEach((sel) => matched.add(sel));
      }
    }

    if (explicitlyDisabled && matched.size === 0) {
      return [];
    }

    if (settings.allSites === true && !explicitlyDisabled) {
      GLOBAL_TOOLTIP_SELECTORS.forEach((sel) => matched.add(sel));
    } else if (!explicitlyMatched && settings.allSites === true) {
      GLOBAL_TOOLTIP_SELECTORS.forEach((sel) => matched.add(sel));
    }

    return Array.from(matched);
  }

  globalThis.HWT_RULES = {
    GLOBAL_TOOLTIP_SELECTORS,
    DEFAULT_SITES,
    DEFAULT_CUSTOM_SELECTORS,
    DEFAULT_SETTINGS,
    normalizeDomain,
    hostMatchesDomain,
    getSelectorsForHost
  };
})();
