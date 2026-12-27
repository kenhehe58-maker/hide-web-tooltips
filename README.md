# Hide Web Tooltips

[![Release](https://img.shields.io/github/v/release/kenhehe58-maker/hide-web-tooltips?label=release)](https://github.com/kenhehe58-maker/hide-web-tooltips/releases/latest)
[![Manifest V3](https://img.shields.io/badge/manifest-v3-2563eb)](extension/manifest.json)
[![License: MIT](https://img.shields.io/badge/license-MIT-zinc)](LICENSE)

**[Tiếng Việt (Vietnamese Guide)](README.vi.md)** | **[AI Index (`llms.txt`)](llms.txt)**

A lightweight, zero-dependency browser extension (Manifest V3) that hides distracting hover tooltips on **Facebook, Messenger, YouTube, X/Twitter, Discord Web**, and any custom website you add — without breaking menus, emoji pickers, or clickable buttons.

![Before and after hiding Messenger hover tooltip](docs/images/hero-before-after.png)

---

## The Problem It Solves

On modern web apps like **Facebook Messenger**, moving your mouse near a message's reaction (emoji) button triggers a floating hover tooltip (`role="tooltip"`, e.g. *"React with an emoji"* / *"Bày tỏ cảm xúc bằng biểu tượng cảm xúc"*).

When reacting quickly, this tooltip:
- **Pops up and flickers** right near the emoji button you are trying to click.
- **Visually clutters** the chat thread and makes fast clicking frustrating.
- **Cannot be disabled** in Facebook Settings, Windows Settings, or browser settings.

**Hide Web Tooltips** injects a minimal, domain-scoped CSS rule that hides only tooltip elements (`[role="tooltip"]` and site-specific hover tooltip tags) while leaving all interactive UI intact:
- Reaction bars & emoji pickers (`role="dialog"`) keep working normally.
- Context menus & dropdowns (`role="menu"`, `role="listbox"`) keep working normally.
- Every button, link, and shortcut remains clickable.

---

## Features

- **Per-site toggles & Global Safe Mode (`All websites`):** On by default for all websites using safe selectors for ARIA (`[role="tooltip"]`), Tippy.js, Material UI, Ant Design, Bootstrap 5, Chakra/Zag, GitHub Primer, and Reddit — plus dedicated controls for **Facebook (`facebook.com` incl. chat), Messenger (`messenger.com` only), YouTube, X/Twitter, Discord Web, Reddit, GitHub, and Notion**.
- **Blocks native browser `title="..."` & inline SVG `<title>` tooltips:** Safely stashes and restores them when toggled off.
- **Custom domains:** Add any website (e.g. `reddit.com`, `notion.so`) directly from the popup — no code editing required.
- **Global master switch:** Pause or resume everywhere with one click.
- **Instant updates:** Changes apply immediately to open tabs via `chrome.storage.sync` (no browser restart needed).
- **Zero telemetry & zero build step:** Pure HTML/CSS/JS. No external requests, no analytics, no bundlers.
- **Light & Dark UI:** Automatically matches your system theme (`prefers-color-scheme`).

![Hide Web Tooltips popup in Light and Dark themes](docs/images/06-popup-preview.png)

---

## Quick Start (30 seconds)

1. Download the latest ZIP from [**Releases**](https://github.com/kenhehe58-maker/hide-web-tooltips/releases) and extract it to a permanent folder (e.g. `C:\Tools\hide-web-tooltips` or `~/Tools/hide-web-tooltips`).
   - Or clone this repo:
     ```bash
     git clone https://github.com/kenhehe58-maker/hide-web-tooltips.git
     ```
2. Open your browser's extensions page:
   - **Microsoft Edge:** `edge://extensions`
   - **Google Chrome:** `chrome://extensions`
   - **Brave:** `brave://extensions`
   - **Opera / Vivaldi / Cốc Cốc:** see [docs/INSTALL.md](docs/INSTALL.md)
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the **`extension`** folder inside the extracted directory.
5. Reload your Facebook / Messenger / YouTube tab (`Ctrl + R` on Windows, `Cmd + R` on macOS).

> **Need detailed step-by-step instructions for every browser (including desktop PWAs)?**
> Read [docs/INSTALL.md](docs/INSTALL.md).

---

## Documentation

| File | Description |
| :--- | :--- |
| [README.vi.md](README.vi.md) | Full Vietnamese README |
| [docs/INSTALL.md](docs/INSTALL.md) | Step-by-step install guide for Edge, Chrome, Brave, Arc, Opera, Vivaldi, Cốc Cốc & PWAs |
| [docs/CUSTOMIZE.md](docs/CUSTOMIZE.md) | How to inspect tooltips in DevTools & add custom selectors |
| [docs/FAQ.md](docs/FAQ.md) | Safety, permissions, PWAs, troubleshooting & uninstalling |
| [prompts/README.md](prompts/README.md) | Ready-to-use AI prompts for auto-installing, customizing & extending |
| [skills/hide-web-tooltips/SKILL.md](skills/hide-web-tooltips/SKILL.md) | Reusable AI agent skill (`SKILL.md`) for Claude Code, Antigravity & Cursor |

---

## Project Structure

```text
hide-web-tooltips/
├── extension/              # Load THIS folder as an unpacked extension
│   ├── manifest.json       # Manifest V3 config
│   ├── rules.js            # Built-in sites & selector matching logic
│   ├── content.js          # Applies/removes CSS dynamically per domain
│   ├── popup.html          # Extension popup markup
│   ├── popup.css           # Light/Dark minimal styling
│   ├── popup.js            # Toggles, custom domain CRUD & chrome.storage.sync
│   └── icons/              # 16, 48, 128 px PNG icons
├── docs/
│   ├── INSTALL.md          # Browser-by-browser step-by-step guide
│   ├── CUSTOMIZE.md        # Finding tooltip selectors with DevTools
│   └── FAQ.md              # Frequently asked questions
├── prompts/
│   ├── README.md           # Prompt pack index
│   ├── auto-install-agent.md
│   ├── custom-site-selector.md
│   └── extend-features.md
├── scripts/
│   └── package.ps1         # Packages extension/ into a release ZIP
├── CONTRIBUTING.md
├── CHANGELOG.md
├── LICENSE
└── README.vi.md
```

---

## Privacy & Permissions

- **`storage` permission:** Used solely to save your site toggles and custom domains via `chrome.storage.sync`.
- **`<all_urls>` content script match:** Allows instant activation on any custom domain you add without forcing re-installation or repeated permission prompts. Inside `content.js`, the extension checks your enabled domains **first** and does nothing on unmatched sites.
- **No network calls, no tracking, no data collection.**

---

## Common Problems This Extension Solves

- **"How do I turn off the 'React with an emoji' tooltip in Facebook Messenger?"** — Enabled by default on `facebook.com` and `messenger.com`.
- **"Hover tooltips keep flickering and blocking quick clicks on Messenger desktop app (PWA)."** — Works automatically in Edge and Chrome PWA windows sharing the same profile.
- **"How do I hide hover tooltips on YouTube, X/Twitter, or Discord Web?"** — Built-in per-site toggles with safe selectors (`tp-yt-paper-tooltip`, `.ytp-tooltip`, `[role="tooltip"]`, `[class*="tooltip_"]`).
- **"How do I disable tooltips on another website without installing Stylus or uBlock?"** — Add any domain directly from the popup.

---

## License

[MIT](LICENSE) — free to use, modify, and share.
