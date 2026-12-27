# Enable Right Click

A minimal Manifest V3 Chrome extension that restores the browser's native right-click context menu on websites that block it (for example, via `contextmenu` + `preventDefault()` or `oncontextmenu="return false"`).

## Features

- Works on all pages and iframes (`<all_urls>`, `all_frames: true`).
- Installs before any page script (`document_start`).
- Neutralizes `preventDefault()` specifically for `contextmenu` events, leaving all other page events untouched.
- Stops propagation of `contextmenu` events in the capture phase so page handlers never see them.
- Clears inline `oncontextmenu` handlers on `document`, `body`, and elements.
- No permissions, background scripts, or UI — just three small files.

## Installation (Load Unpacked)

1. Download or clone this repository.
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select this folder.
5. The extension is active immediately; right-click on any page to check.

## Files

| File | Description |
| --- | --- |
| `manifest.json` | MV3 manifest declaring two content scripts for all URLs/frames at `document_start`. |
| `inject.js` | Runs in the page's `MAIN` world: patches `Event.prototype.preventDefault` for `contextmenu` events, installs the capture-phase blocker, and clears inline handlers. |
| `content.js` | Runs in the isolated world: duplicates the capture-phase blocker and handler cleanup as a fallback (and to block handlers in that world). |

## How it works

1. Sites typically disable right-click either by calling `event.preventDefault()` in a `contextmenu` listener or by setting `oncontextmenu` attributes/properties.
2. `inject.js` replaces `Event.prototype.preventDefault` in the page's realm so calls on `contextmenu` events are ignored (all other event types still call the original method).
3. Both scripts register a `contextmenu` listener on `window` in the capture phase at `document_start`, before page scripts can register their own. Calling `stopPropagation()` / `stopImmediatePropagation()` prevents the event from reaching any page listener, while leaving the browser's default context-menu action intact.
4. `clearHandlers()` removes inline `oncontextmenu` handlers immediately and again at `DOMContentLoaded`.

## Notes / Limitations

- Requires a Chrome version that supports `"world": "MAIN"` in content scripts (Chrome 111+). On older versions, `content.js` still acts as a fallback but cannot patch the page's `Event.prototype`.
- The `preventDefault` override is visible to page scripts and could be detected or bypassed by a site specifically trying to defeat this extension.
- `clearHandlers()` only scans elements present at startup and `DOMContentLoaded`; elements added later are covered by the capture-phase blocker instead.
