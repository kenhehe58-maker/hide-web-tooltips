# Changelog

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
