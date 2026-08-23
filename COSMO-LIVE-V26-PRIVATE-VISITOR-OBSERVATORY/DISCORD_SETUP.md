# COSMO V14 — Discord live connection

Your Discord User ID is configured as `783083858161303652`.

## You need
1. A Discord Developer Application.
2. A Bot user inside that application.
3. **Presence Intent / Guild Presences** enabled in the Bot settings.
4. Invite that bot to a server where your Discord account is a member.
5. Put the bot token in a local `.env` file.

Copy `.env.example` to `.env`:
DISCORD_TOKEN=your_private_bot_token
DISCORD_USER_ID=783083858161303652

Never put the token in the frontend or send it to anyone.

## Run
npm install
npm start

Open http://localhost:3000

The browser connects to `/live` using WebSocket. Discord presence events are normalized by `server.js` and pushed to the COSMO page.

## What it can show
- online / idle / dnd / offline
- Discord-detected activity/game
- activity type
- details/state
- timestamps when provided
- desktop/mobile/web client status

A game is only visible when Discord exposes it as an activity. The website cannot inspect arbitrary games running on your computer.

Music played in COSMO's own embedded YouTube player is already synchronized. External Spotify/YouTube/app playback requires its own integration/API.
