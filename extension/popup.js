(() => {
  const rules = globalThis.HWT_RULES;
  if (!rules) return;

  const masterToggle = document.getElementById("master-toggle");
  const allSitesToggle = document.getElementById("all-sites-toggle");
  const statusText = document.getElementById("status-text");
  const controls = document.getElementById("controls");
  const siteList = document.getElementById("site-list");
  const customList = document.getElementById("custom-list");
  const customEmpty = document.getElementById("custom-empty");
  const addForm = document.getElementById("add-domain-form");
  const domainInput = document.getElementById("domain-input");
  const domainError = document.getElementById("domain-error");
  const activeTabBar = document.getElementById("active-tab-bar");
  const tabDot = document.getElementById("tab-dot");
  const tabHost = document.getElementById("tab-host");
  const tabState = document.getElementById("tab-state");
  const reloadTabBtn = document.getElementById("reload-tab-btn");
  const footerNote = document.getElementById("footer-note");

  let activeTab = null;
  let state = {
    masterEnabled: true,
    allSites: true,
    sites: { ...rules.DEFAULT_SETTINGS.sites },
    customDomains: []
  };

  function showError(message) {
    if (!message) {
      domainError.hidden = true;
      domainError.textContent = "";
      return;
    }
    domainError.textContent = message;
    domainError.hidden = false;
  }

  function saveState(markNeedsReload = true) {
    chrome.storage.sync.set(state, () => {
      if (chrome.runtime && chrome.runtime.lastError) {
        footerNote.textContent = "Could not save settings";
        return;
      }
      if (markNeedsReload && activeTab) {
        reloadTabBtn.classList.add("needs-reload");
        footerNote.textContent = "Reload tab if already open";
      }
    });
  }

  function countActive() {
    let count = 0;
    for (const site of rules.DEFAULT_SITES) {
      if (state.sites[site.id] !== false) count += 1;
    }
    for (const entry of state.customDomains) {
      if (entry.enabled !== false) count += 1;
    }
    return count;
  }

  function updateHeader() {
    masterToggle.checked = state.masterEnabled;
    allSitesToggle.checked = state.allSites === true;
    controls.classList.toggle("disabled", !state.masterEnabled);

    if (!state.masterEnabled) {
      statusText.textContent = "Paused on all sites";
    } else if (state.allSites === true) {
      statusText.textContent = "Active on all websites";
    } else {
      const active = countActive();
      statusText.textContent =
        active === 1 ? "1 site active" : `${active} sites active`;
    }

    updateActiveTabBar();
  }

  function updateActiveTabBar() {
    if (!activeTab || !activeTab.hostname) {
      activeTabBar.hidden = true;
      return;
    }

    activeTabBar.hidden = false;
    tabHost.textContent = activeTab.hostname;

    const selectors = rules.getSelectorsForHost(activeTab.hostname, state);
    const isActive = selectors.length > 0;
    tabDot.classList.toggle("active", isActive);
    tabState.textContent = isActive ? "Active" : "Off";
  }

  function createSwitch(checked, ariaLabel, onChange) {
    const label = document.createElement("label");
    label.className = "switch";

    const input = document.createElement("input");
    input.type = "checkbox";
    input.checked = checked;
    input.setAttribute("aria-label", ariaLabel);
    input.addEventListener("change", () => onChange(input.checked));

    const slider = document.createElement("span");
    slider.className = "slider";

    label.appendChild(input);
    label.appendChild(slider);
    return label;
  }

  function renderBuiltInSites() {
    siteList.textContent = "";
    for (const site of rules.DEFAULT_SITES) {
      const row = document.createElement("div");
      row.className = "row";

      const info = document.createElement("div");
      info.className = "row-info";

      const name = document.createElement("span");
      name.className = "row-name";
      name.textContent = site.name;

      const hint = document.createElement("span");
      hint.className = "row-hint";
      hint.textContent = site.hint || site.domains[0];

      info.appendChild(name);
      info.appendChild(hint);

      const isEnabled = state.sites[site.id] !== false;
      const sw = createSwitch(isEnabled, `Toggle ${site.name}`, (val) => {
        state.sites[site.id] = val;
        saveState();
        updateHeader();
      });

      row.appendChild(info);
      row.appendChild(sw);
      siteList.appendChild(row);
    }
  }

  function createRemoveIcon() {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.5");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const l1 = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l1.setAttribute("x1", "18");
    l1.setAttribute("y1", "6");
    l1.setAttribute("x2", "6");
    l1.setAttribute("y2", "18");

    const l2 = document.createElementNS("http://www.w3.org/2000/svg", "line");
    l2.setAttribute("x1", "6");
    l2.setAttribute("y1", "6");
    l2.setAttribute("x2", "18");
    l2.setAttribute("y2", "18");

    svg.appendChild(l1);
    svg.appendChild(l2);
    return svg;
  }

  function renderCustomDomains() {
    customList.textContent = "";
    const hasItems = state.customDomains.length > 0;
    customList.hidden = !hasItems;
    customEmpty.hidden = hasItems;

    state.customDomains.forEach((entry, index) => {
      const row = document.createElement("div");
      row.className = "row";

      const info = document.createElement("div");
      info.className = "row-info";

      const domain = document.createElement("span");
      domain.className = "row-name";
      domain.textContent = entry.domain;
      info.appendChild(domain);

      const actions = document.createElement("div");
      actions.className = "row-actions";

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove";
      removeBtn.title = `Remove ${entry.domain}`;
      removeBtn.setAttribute("aria-label", `Remove ${entry.domain}`);
      removeBtn.appendChild(createRemoveIcon());
      removeBtn.addEventListener("click", () => {
        state.customDomains.splice(index, 1);
        saveState();
        renderCustomDomains();
        updateHeader();
      });

      const sw = createSwitch(
        entry.enabled !== false,
        `Toggle ${entry.domain}`,
        (val) => {
          state.customDomains[index].enabled = val;
          saveState();
          updateHeader();
        }
      );

      actions.appendChild(removeBtn);
      actions.appendChild(sw);

      row.appendChild(info);
      row.appendChild(actions);
      customList.appendChild(row);
    });
  }

  reloadTabBtn.addEventListener("click", () => {
    if (!activeTab || typeof activeTab.id !== "number") return;
    if (!chrome.tabs || !chrome.tabs.reload) return;
    chrome.tabs.reload(activeTab.id);
    reloadTabBtn.classList.remove("needs-reload");
    footerNote.textContent = "Blocks DOM and title tooltips";
  });

  masterToggle.addEventListener("change", () => {
    state.masterEnabled = masterToggle.checked;
    saveState();
    updateHeader();
  });

  allSitesToggle.addEventListener("change", () => {
    state.allSites = allSitesToggle.checked;
    saveState();
    updateHeader();
  });

  addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const domain = rules.normalizeDomain(domainInput.value);
    if (!domain) {
      showError("Enter a valid domain, for example reddit.com");
      return;
    }

    const builtInMatch = rules.DEFAULT_SITES.some((s) =>
      s.domains.includes(domain)
    );
    if (builtInMatch) {
      showError("This site is already in the built-in list");
      return;
    }

    const exists = state.customDomains.some((item) => item.domain === domain);
    if (exists) {
      showError("Domain is already added");
      return;
    }

    state.customDomains.push({ domain, enabled: true });
    domainInput.value = "";
    showError("");
    saveState();
    renderCustomDomains();
    updateHeader();
  });

  domainInput.addEventListener("input", () => {
    if (!domainError.hidden) showError("");
  });

  function loadActiveTab() {
    if (!chrome.tabs || !chrome.tabs.query) return;
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs && tabs[0];
      if (!tab || !tab.url) return;
      try {
        const parsed = new URL(tab.url);
        if (parsed.protocol === "http:" || parsed.protocol === "https:") {
          activeTab = { id: tab.id, hostname: parsed.hostname.replace(/^www\./, "") };
          updateActiveTabBar();
        }
      } catch {
        // Ignore internal browser pages like edge://
      }
    });
  }

  chrome.storage.sync.get(rules.DEFAULT_SETTINGS, (items) => {
    state = {
      masterEnabled:
        typeof items.masterEnabled === "boolean" ? items.masterEnabled : true,
      allSites:
        typeof items.allSites === "boolean" ? items.allSites : true,
      sites: {
        ...rules.DEFAULT_SETTINGS.sites,
        ...(items.sites || {})
      },
      customDomains: Array.isArray(items.customDomains)
        ? items.customDomains.map((entry) =>
            typeof entry === "string"
              ? { domain: entry, enabled: true }
              : { domain: entry.domain, enabled: entry.enabled !== false }
          )
        : []
    };
    renderBuiltInSites();
    renderCustomDomains();
    updateHeader();
    loadActiveTab();
  });
})();
