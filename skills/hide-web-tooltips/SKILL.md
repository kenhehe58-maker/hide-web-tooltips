---
name: hide-web-tooltips
description: Use when installing, configuring, extending, or troubleshooting the Hide Web Tooltips Manifest V3 browser extension, or when a user asks to disable flickering hover tooltips on Facebook, Messenger, YouTube, X/Twitter, Discord Web, or custom websites without breaking emoji pickers or menus.
---

# Hide Web Tooltips

## Overview

Hide Web Tooltips is a zero-dependency Manifest V3 extension that suppresses distracting hover tooltips (such as Facebook Messenger's *"React with an emoji"* / *"Bày tỏ cảm xúc bằng biểu tượng cảm xúc"* bubble) while keeping interactive menus, reaction bars, and emoji pickers working.

**Core principle:** Hide only tooltip elements (`[role="tooltip"]` and dedicated tooltip tags). Never hide interactive containers (`[role="dialog"]`, `[role="menu"]`, `[role="listbox"]`).

## When to Use

- User asks to turn off, hide, or disable hover tooltips on Facebook, Messenger, YouTube, X/Twitter, Discord Web, or another web app.
- User reports the reaction/emoji button tooltip flickering or blocking quick clicks in Messenger web or Edge/Chrome PWA.
- User wants to install, customize selectors for, or extend `kenhehe58-maker/hide-web-tooltips`.

## Quick Install Workflow

1. Clone or extract the release ZIP to a **permanent directory** (never `/tmp` or a folder the user might delete — Chromium browsers load unpacked extensions live from disk).
2. Confirm `<repo>/extension/manifest.json` exists and is valid Manifest V3 JSON.
3. Open the browser's extensions page:
   - Edge: `edge://extensions`
   - Chrome: `chrome://extensions`
   - Brave: `brave://extensions`
   - Cốc Cốc: `coccoc://extensions`
   - Arc / Opera / Vivaldi: `<browser>://extensions`
4. Enable **Developer mode**, click **Load unpacked**, and select the **`extension/`** subfolder (not the repository root).
5. Confirm **Hide Web Tooltips** is enabled, then reload open website tabs (`Ctrl + R` / `Cmd + R`). Edge/Chrome PWA windows share the profile and only need a reload.

## Adding or Fixing a Site Selector

1. First try adding the domain in the extension popup under **Custom domains** (`[role="tooltip"]` handles most sites automatically).
2. If the tooltip still appears, freeze it in DevTools:
   - Open DevTools (`F12`) → **Sources** tab.
   - Hover the target button until the tooltip appears.
   - Press `F8` (Windows) or `Cmd + \` (macOS) to pause JS execution.
   - Inspect the tooltip element with `Ctrl + Shift + C`.
3. Add the minimal safe selector to `DEFAULT_SITES` in `extension/rules.js`.

### Selector Safety Rules

| Safe to hide | Never hide |
| :--- | :--- |
| `[role="tooltip"]` | `[role="dialog"]` (breaks emoji pickers & modals) |
| `tp-yt-paper-tooltip`, `.ytp-tooltip` | `[role="menu"]`, `[role="listbox"]` (breaks dropdowns) |
| Stable class prefixes like `[class*="tooltip_"]` | Broad `[aria-label]` or obfuscated hashes (e.g. `x1n2onr6`) |

## Common Pitfalls

- **Selecting the repo root instead of `extension/`:** Browser rejects it with "Manifest file is missing or unreadable". Always point **Load unpacked** at `extension/`.
- **Forgetting to reload tabs after changes:** Content scripts inject at `document_start`; reload the tab (`Ctrl + R`) after installing or clicking **Reload** on the extension card.
- **Adding build tools or external deps:** Keep the repository zero-dependency, zero-build-step pure HTML/CSS/JS.

## Verification

Run before committing changes to `extension/`:

```powershell
Get-Content extension/manifest.json -Raw | ConvertFrom-Json | Out-Null
node --check extension/rules.js
node --check extension/content.js
node --check extension/popup.js
```

On the live site, confirm both:
1. Hovering the trigger no longer shows the tooltip bubble.
2. Clicking the trigger still opens the emoji picker, reaction bar, or menu normally.
