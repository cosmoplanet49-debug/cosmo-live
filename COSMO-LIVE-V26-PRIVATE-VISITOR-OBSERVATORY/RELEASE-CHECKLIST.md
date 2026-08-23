# COSMO V24 RELEASE CHECKLIST

- [ ] `npm install` completes
- [ ] `npm run check` completes
- [ ] `DISCORD_TOKEN` exists only in Render environment variables
- [ ] `.env` is not committed
- [ ] `cosmo-config.js` points to the correct Render URL
- [ ] `/health` returns JSON
- [ ] `/status` returns JSON
- [ ] `/api/live` returns JSON
- [ ] Website loads with the tracker online
- [ ] Website still loads with the tracker offline
- [ ] Discord status updates after a presence change
- [ ] Mobile layout is checked
- [ ] Desktop layout is checked
