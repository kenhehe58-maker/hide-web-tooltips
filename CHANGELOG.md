# Changelog

## v1.2.0 (2026-12-27)

- **Global Safe Mode (`All websites` toggle):** Enabled by default across all websites using safe, verified selectors for ARIA (`[role="tooltip"]`), Tippy.js, Material UI, Ant Design, Bootstrap 5, Chakra/Zag, GitHub Primer (`tool-tip`, `.tooltipped`), and Reddit (`faceplate-tooltip`).
- **Explicit per-site overrides:** Turning off any built-in or custom site still turns it off even when `All websites` is ON.
- **Inline SVG `<title>` suppression:** Clears SVG `<title>` on hover and restores it when disabled.
- **Expanded built-in sites:** Added Reddit, GitHub, and Notion alongside Facebook, Messenger, YouTube, X/Twitter, and Discord Web (scrollable list keeps popup compact).

## v1.1.0 (2026-12-27)

- **Redesigned Popup UI** (Graphite Light/Dark ramp, 4px grid, nested radius 12/8/6, `1px` hairlines, `:active` tactile feedback, compositor-only transitions).
- **Active tab status bar** with live green/neutral dot and one-click **Reload** button (fixes confusion when tabs were open before an extension reload).
- **Clearer domain hints:** `Facebook` now explicitly shows `facebook.com (incl. chat)` and `Messenger` shows `messenger.com only`.
- **Global native `title="..."` tooltip blocker** in `content.js` alongside YouTube's modern `yt-tooltip`, `.ytTooltipContainerHost`, and `.ytTooltipContainerDefaultTooltipContent` selectors.
- **Safer context handling:** guards `chrome.runtime?.id` in `content.js` and `chrome.runtime.lastError` in `popup.js`.

## v1.0.0 (2026-12-27)

- Initial public release of **Hide Web Tooltips** (Manifest V3).
- Built-in per-site toggles for Facebook, Messenger, YouTube, X/Twitter, and Discord Web.
- Custom domain manager with live `chrome.storage.sync` persistence.
- Global master toggle in a clean Light/Dark popup UI (no build step, zero dependencies).
- Full English & Vietnamese documentation, browser-by-browser install guides, DevTools customization guide, and AI agent prompt pack.
