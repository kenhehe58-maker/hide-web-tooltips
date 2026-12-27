# Customizing Tooltip Selectors

Most modern web apps use `role="tooltip"` for hover tooltip bubbles, so simply adding a domain in the extension popup works out of the box.

If a website still shows an annoying hover tooltip, follow these steps to find its exact CSS selector.

---

## Step 1: Add the domain in the popup

1. Click the **Hide Web Tooltips** icon in your browser toolbar.
2. Enter the domain (e.g. `reddit.com`) in **Custom domains** and click **Add**.
3. Reload the tab. If the tooltip disappears, you're done!

---

## Step 2: Inspect a stubborn tooltip with DevTools

Because hover tooltips disappear when you move the mouse away, use DevTools to freeze them:

1. Open the website and press **`F12`** (or `Ctrl + Shift + I` / `Cmd + Option + I`) to open DevTools.
2. Switch to the **Sources** tab (in Chrome/Edge).
3. Hover your mouse over the button so the annoying tooltip appears.
4. While the tooltip is visible, press **`F8`** (Windows) or **`Cmd + \`** (macOS) to pause JavaScript execution — the tooltip stays frozen on screen!
5. Click the element inspector arrow (`Ctrl + Shift + C`) and click the tooltip bubble.
6. Look for attributes like:
   - `role="tooltip"`
   - custom element tags like `tp-yt-paper-tooltip`
   - stable class names containing `tooltip` (avoid random hashes like `x1n2onr6` on Facebook)
7. Press **`F8`** again to resume the page.

---

## Step 3: Add the selector to `extension/rules.js`

Open `extension/rules.js` and either:

- **Add it to an existing site** inside `DEFAULT_SITES`:
  ```js
  {
    id: "youtube",
    name: "YouTube",
    domains: ["youtube.com"],
    enabled: true,
    selectors: [
      '[role="tooltip"]',
      "tp-yt-paper-tooltip",
      ".ytp-tooltip"
    ]
  }
  ```
- **Or add a new site object** to `DEFAULT_SITES`:
  ```js
  {
    id: "example",
    name: "Example",
    domains: ["example.com"],
    enabled: true,
    selectors: [
      '[role="tooltip"]',
      ".custom-tooltip"
    ]
  }
  ```

Then open your extensions page (`edge://extensions` or `chrome://extensions`), click **Reload** on **Hide Web Tooltips**, and refresh the website tab.

---

## Selector Safety Rules

- **DO** target `[role="tooltip"]`, tooltip custom tags, or dedicated tooltip classes.
- **DO NOT** target `[role="dialog"]`, `[role="menu"]`, `[role="listbox"]`, or broad `[aria-label]` attributes — those control emoji pickers, dropdowns, and accessible labels.
