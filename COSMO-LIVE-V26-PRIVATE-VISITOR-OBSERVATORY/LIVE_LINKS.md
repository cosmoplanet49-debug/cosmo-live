# COSMO live connections

Already connected in the project:
- COSMO embedded YouTube player -> current track/playback state
- Discord bridge -> presence/activity, once the Discord bot is configured and running
- Browser <-> COSMO backend -> WebSocket `/live`

Still needs an external adapter:
- Spotify: Spotify Web API + OAuth
- Roblox: a backend/data adapter for the specific activity/status you want
- Arbitrary games/apps: only possible when their status is exposed through Discord, an official API, or a local companion app.

Never place Discord/Spotify secrets in frontend files.
