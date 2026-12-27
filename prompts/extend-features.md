# Prompt: Extend Hide Web Tooltips with New Features

Copy and paste this prompt into your AI coding agent when customizing or contributing to the repo:

```text
You are working inside the "hide-web-tooltips" repository (zero-dependency Manifest V3 extension inside extension/, pure HTML/CSS/JS, no build step).

Please add the following feature:
<DESCRIBE_FEATURE_HERE — examples:
- Add a keyboard shortcut (e.g. Alt+Shift+T) using chrome.commands to toggle masterEnabled on/off
- Add Vietnamese / English language switcher inside the popup
- Add Export/Import JSON buttons for customDomains
- Add per-site custom CSS selector overrides in the popup>

Constraints:
1. Keep zero external dependencies and zero build step — do NOT introduce npm, React, Tailwind, or bundlers.
2. Never add network requests, trackers, or unnecessary permissions.
3. Preserve the existing popup design system: 320px width, 4px spacing grid, 1px hairline borders, Light/Dark via prefers-color-scheme, monochrome inline SVG icons, no emojis.
4. Ensure changes work dynamically with chrome.storage.sync and chrome.storage.onChanged.
5. After editing, validate JSON syntax in manifest.json, check JS syntax with node --check, and list every file changed with a concise test checklist.
```
