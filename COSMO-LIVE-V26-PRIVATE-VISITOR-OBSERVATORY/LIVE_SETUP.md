# COSMO live mode

Yes: this can become an actual live site, but the browser needs a small backend/bridge.

## What I need from you

1. **Discord User ID** for `itskakarot1001` (not your password/token).
2. A **Discord bot/application** that can be in at least one server where your account is present.
3. Enable the bot's **Guild Presences / Presence Intent** in the Discord Developer Portal. Discord documents that Presence Update events require the `GUILD_PRESENCES` intent. Presence activity can include status, activities, timestamps, platform/client status, and assets.
4. If you want Spotify specifically, a Spotify developer app + OAuth authorization is needed. This is separate from Discord.
5. If you want Roblox-specific live status, we can add a Roblox data adapter separately; Roblox is not automatically exposed to an ordinary webpage just because the username is known.
6. A place to host the backend (VPS, Render, Railway, Fly.io, etc.) and the website.

## What the live bridge can show

Discord can provide:
- ONLINE / IDLE / DND / OFFLINE
- game/app name
- Playing / Listening / Watching activity type
- details/state
- activity timestamps
- party information when supplied
- platform/session status
- activity artwork when supplied

Discord's Gateway sends Presence Update events, and its docs describe the activity fields above.

## Architecture

Discord Gateway -> Node backend -> WebSocket -> COSMO website

For music:
- Music played in the COSMO embedded YouTube player is already synchronized directly with the page.
- Spotify/other external players require their own API/OAuth integration. A normal website cannot simply inspect another app's currently playing song.

## Security

NEVER put a Discord bot token, Spotify client secret, or OAuth secret in `index.html` or `script.js`.
Only put public IDs in the frontend. Keep secrets in server environment variables.

The current V13 frontend has a WebSocket hook. Put your backend WebSocket URL into `LIVE_ENDPOINT` in `script.js` after the backend is deployed.
