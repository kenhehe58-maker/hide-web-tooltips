# Frequently Asked Questions (FAQ)

### 1. Does this break emoji pickers, reaction bars, or right-click menus?
No. On Facebook, Messenger, YouTube, X, and Discord, interactive popups use `role="dialog"`, `role="menu"`, or `role="listbox"`. This extension only hides tooltip bubbles (`role="tooltip"` and dedicated hover-tooltip tags).

### 2. Why does the extension request access to all websites (`<all_urls>`)?
Because you can add **any custom domain** directly from the popup at runtime. In Manifest V3, declaring `<all_urls>` lets newly added domains work instantly without asking you to reinstall or re-approve permissions every time. Inside `content.js`, the extension checks your enabled site list first and **does nothing** on sites you haven't enabled. It makes **zero network requests**.

### 3. Does it work in Edge/Chrome PWA windows (like the installed Facebook app)?
Yes. Extensions installed in your browser profile automatically apply to PWA windows launched from that same profile. Reload the PWA window (`Ctrl + R` / `Cmd + R`) after installing.

### 4. Does it hide tooltips on buttons in the Facebook top navigation bar too?
Yes, because Facebook uses `role="tooltip"` for all floating hover descriptions. If you ever want to see a label temporarily, click the extension icon and flip the master toggle off.

### 5. Nothing changed after installing. What should I check?
1. Make sure you selected the **`extension`** subfolder (the folder containing `manifest.json`), not the outer repo folder.
2. Check that the toggle for **Hide Web Tooltips** is ON in `edge://extensions` or `chrome://extensions`.
3. Click the extension icon and verify both the **master toggle** and the **specific site toggle** are ON.
4. Refresh the tab (`Ctrl + R` / `Cmd + R`).

### 6. How do I uninstall it?
1. Go to `edge://extensions` (or `chrome://extensions`).
2. Find **Hide Web Tooltips** and click **Remove**.
3. Optionally delete the extracted folder from your disk.
