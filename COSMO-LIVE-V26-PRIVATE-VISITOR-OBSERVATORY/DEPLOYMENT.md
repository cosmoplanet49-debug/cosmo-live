# COSMO V24 — Production Deployment

This package is prepared for a two-part deployment:

1. **Website:** GitHub repository → Vercel
2. **Live tracker:** GitHub repository → Render Web Service

## 1. Before pushing to GitHub

- Keep `.env` out of Git.
- Never commit `DISCORD_TOKEN`.
- Check `cosmo-config.js` contains the correct public Render tracker URL.
- The default tracker URL is `https://cosmo-discord-tracker.onrender.com`.

## 2. Render tracker environment variables

Add these in Render:

- `DISCORD_TOKEN` — secret
- `DISCORD_USER_ID`
- `PUBLIC_ORIGIN` — your final website URL, or `*` during testing
- `PUBLIC_TRACKER_URL` — your Render tracker URL
- `ROBLOX_USERNAME` — optional
- Spotify variables only if Spotify is being used

Do not add the Discord token to the website project.

## 3. Render settings

- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- Health endpoint: `/health`

The tracker exposes:

- `/health`
- `/status`
- `/api/live`
- `/live` WebSocket

## 4. Vercel website

Import the GitHub repository and deploy it as a static site.

The website reads the public tracker URL from `cosmo-config.js`.

## 5. Smoke test after deployment

Open these in a browser:

- `https://YOUR-TRACKER/health`
- `https://YOUR-TRACKER/status`
- `https://YOUR-TRACKER/api/live`

Then open the website and confirm:

- Discord presence changes from CHECKING
- tracker reconnects after a refresh
- website still loads if tracker is temporarily unavailable
- no Discord token appears in page source or repository

## Important

No deployment can honestly guarantee "not even a single problem" before the real hosting environment is tested. V24 removes known integration problems and adds fallbacks, but the final smoke test is still required after deployment.
