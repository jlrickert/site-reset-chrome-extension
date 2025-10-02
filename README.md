# site-reset-chrome-extension

A tiny Chrome extension that clears cookies, cache, and site storage for the
current tab with a hotkey.

## Features

- Clears cache, cookies, `localStorage`, `indexedDB`, and `webSQL` for the
  current site's origin.
- Triggered by a keyboard shortcut.
- Shows a notification when site data is cleared.

## Installation

1. Clone or download the repository.
2. Open `chrome://extensions` in Chrome.
3. Enable Developer mode.
4. Click "Load unpacked" and select the folder containing:
   - `manifest.json`
   - `background.js`
   - `icon.png`

## Usage

- Press the configured hotkey to clear the current site's data. The default
  suggested key is `Ctrl+Shift+K` as set in `manifest.json`.
- The extension will show a notification titled "Site Data Cleared" when
  complete.

Example behavior from `background.js`:

```js
chrome.commands.onCommand.addListener(async (command) => {
    if (command !== "clear-site-data") return;

    const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
    });
    if (!tab?.url) return;

    try {
        const url = new URL(tab.url);
        const origin = url.origin;

        await chrome.browsingData.remove(
            { origins: [origin] },
            {
                "cache": true,
                "cookies": true,
                "localStorage": true,
                "indexedDB": true,
                "webSQL": true,
            },
        );

        chrome.notifications.create({
            type: "basic",
            iconUrl: chrome.runtime.getURL("icon.png"),
            title: "Site Data Cleared",
            message: `Data cleared for ${origin}`,
        });
    } catch (e) {
        console.error(e);
    }
});
```

## Files

- `manifest.json` - extension manifest and permissions.
- `background.js` - service worker that handles the command.
- `icon.png` - icon used in the notification.

Relevant `manifest.json` excerpt:

```json
{
    "manifest_version": 3,
    "name": "Clear Site Data Hotkey",
    "version": "0.1.0",
    "permissions": [
        "cookies",
        "browsingData",
        "tabs",
        "notifications"
    ],
    "background": {
        "service_worker": "background.js"
    },
    "commands": {
        "clear-site-data": {
            "suggested_key": {
                "default": "Ctrl+Shift+K"
            },
            "description": "Clear cookies, cache, and storage for current site"
        }
    }
}
```

## Permissions

The extension requests the following permissions in `manifest.json`:

- `cookies`
- `browsingData`
- `tabs`
- `notifications`

These are required to remove site data for the current origin and to show a
completion notification.

## License

This project is licensed under the Apache License 2.0. See the `LICENSE` file
for details.

