(() => {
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
        '[role="tooltip"]'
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
    }
  ];

  const DEFAULT_CUSTOM_SELECTORS = [
    '[role="tooltip"]'
  ];

  const DEFAULT_SETTINGS = {
    masterEnabled: true,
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

    for (const site of DEFAULT_SITES) {
      const isEnabled =
        settings.sites && typeof settings.sites[site.id] === "boolean"
          ? settings.sites[site.id]
          : site.enabled;
      if (!isEnabled) continue;
      if (site.domains.some((d) => hostMatchesDomain(hostname, d))) {
        site.selectors.forEach((sel) => matched.add(sel));
      }
    }

    const customList = Array.isArray(settings.customDomains)
      ? settings.customDomains
      : [];
    for (const entry of customList) {
      const domain = typeof entry === "string" ? entry : entry.domain;
      const enabled = typeof entry === "string" ? true : entry.enabled !== false;
      if (!enabled || !domain) continue;
      if (hostMatchesDomain(hostname, domain)) {
        DEFAULT_CUSTOM_SELECTORS.forEach((sel) => matched.add(sel));
      }
    }

    return Array.from(matched);
  }

  globalThis.HWT_RULES = {
    DEFAULT_SITES,
    DEFAULT_CUSTOM_SELECTORS,
    DEFAULT_SETTINGS,
    normalizeDomain,
    hostMatchesDomain,
    getSelectorsForHost
  };
})();
