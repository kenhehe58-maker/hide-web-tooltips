# Contributing

Contributions are welcome! This project intentionally stays **zero-dependency** and **zero-build-step** so anyone can inspect, load, and edit it in seconds.

## Adding a Built-In Site

1. Open `extension/rules.js`.
2. Add an entry to `DEFAULT_SITES` with:
   - `id`: unique lowercase slug
   - `name`: human-readable name shown in the popup
   - `domains`: array of hostnames (subdomains match automatically)
   - `enabled`: `true` by default
   - `selectors`: minimal CSS selectors targeting **only** hover tooltip elements (never `role="dialog"`, `role="menu"`, or interactive popovers)
3. Test on the live site: confirm tooltips disappear **and** menus/emoji pickers still work.
4. Open a pull request describing which tooltip was tested and include the selector reasoning.

## Guidelines

- Keep changes minimal and readable.
- Never add network requests, trackers, or external libraries.
- Avoid broad selectors like `[aria-label]` or `.popup` that could break legitimate UI.
