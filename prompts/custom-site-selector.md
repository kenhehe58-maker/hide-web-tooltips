# Prompt: Find & Hide Tooltips on Any Custom Website

Copy and paste this prompt into your AI assistant when a website still shows an annoying hover tooltip after adding its domain:

```text
I am using the "Hide Web Tooltips" Manifest V3 browser extension (source: https://github.com/kenhehe58-maker/hide-web-tooltips).
On <WEBSITE_URL>, hovering over <BUTTON_OR_AREA_DESCRIPTION> pops up an annoying tooltip that says "<TOOLTIP_TEXT>".

Please help me:
1. Identify the exact CSS selector(s) for that hover tooltip only.
   - Do NOT suggest selectors that could hide menus, dropdowns, dialogs, or emoji pickers (avoid [role="dialog"], [role="menu"], [role="listbox"], or broad [aria-label] selectors).
   - Prefer semantic attributes like [role="tooltip"], custom element tags, or stable tooltip class prefixes.
2. If you need me to inspect it in DevTools first, give me the exact F12 -> Sources -> F8 freeze steps to capture the tooltip DOM snippet and paste it back to you.
3. Once confirmed, provide the exact entry to add to DEFAULT_SITES inside extension/rules.js, matching this schema:
   {
     id: "<slug>",
     name: "<Site Name>",
     domains: ["<domain.com>"],
     enabled: true,
     selectors: ["<safe-selector>"]
   }
4. Tell me how to reload the extension and verify that both the tooltip is gone and interactive menus still work.
```
