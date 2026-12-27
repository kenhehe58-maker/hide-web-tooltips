# Prompt: Auto-Install via AI Coding Agent

Copy and paste this prompt into an AI agent that can run shell commands (and optionally control your desktop UI, such as Antigravity, Claude Code, or Cursor):

```text
Please install the open-source "Hide Web Tooltips" browser extension from:
https://github.com/kenhehe58-maker/hide-web-tooltips

Steps to perform:
1. Clone the repository into a permanent folder on my machine (do NOT put it in /tmp or Downloads):
   - Windows: D:\hide-web-tooltips (or C:\Tools\hide-web-tooltips if D: doesn't exist)
   - macOS/Linux: ~/Tools/hide-web-tooltips
2. Verify that <folder>/extension/manifest.json exists and is valid JSON (Manifest V3).
3. Detect which Chromium browser I am using (Microsoft Edge, Google Chrome, Brave, Cốc Cốc, etc.).
4. Open the extensions page (edge://extensions or chrome://extensions).
   - If you have GUI/desktop control tools, enable "Developer mode", click "Load unpacked", and select <folder>/extension.
   - Otherwise, open the extensions page for me and give me the exact absolute path to paste into "Load unpacked".
5. Verify that "Hide Web Tooltips" appears as enabled in the extensions list.
6. Remind me to press Ctrl+R (or Cmd+R) on my open Facebook / Messenger / YouTube tabs and confirm hover tooltips are gone while emoji pickers still work.
```
