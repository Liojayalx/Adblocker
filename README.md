# Simple AdBlocker

A Manifest V3 browser extension (Chrome, Edge, Brave) that:

- **Blocks** third-party requests to common ad/tracker domains (`rules/ads.json`, via `declarativeNetRequest`)
- **Hides** leftover ad containers with cosmetic CSS (`cosmetic.css`)
- Has a popup to **pause** blocking globally or **allowlist** the current site
- Shows blocked-request count on the toolbar badge

## Install
1. Open `chrome://extensions`, enable **Developer mode**
2. **Load unpacked** and select this folder

## Extend
Add domains to `rules/ads.json` (unique `id` per rule) or selectors to `cosmetic.css` (and mirror them in `content.js`'s revert list).
