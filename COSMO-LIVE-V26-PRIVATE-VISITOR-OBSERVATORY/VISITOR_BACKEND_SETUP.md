# COSMO Visitor Observatory — backend setup

The public website now sends anonymous visit pings to:

- `POST /api/visitors/hit`

The private owner dashboard requests:

- `GET /api/visitors/admin`

## 1. Add `visitor-routes.js` to the Render tracker repository

## 2. In `server.js`, after `app.use(express.json())`, add:

```js
const { installVisitorRoutes } = require('./visitor-routes');
installVisitorRoutes(app);
```

## 3. In Render Environment Variables add

- Key: `ADMIN_KEY`
- Value: create a long random private secret that only you know

Do not put `ADMIN_KEY` in GitHub or in any public website JavaScript.

## 4. Deploy the tracker

## 5. Open the owner dashboard

`https://YOUR-WEBSITE/admin.html`

Enter your `ADMIN_KEY` when prompted.

## Privacy / owner-only behavior

- The public site does not display visitor numbers.
- `admin.html` is not linked from the public navigation.
- The statistics API requires the private `ADMIN_KEY`.
- The key is kept only in browser `sessionStorage` during the current admin session.
- The visit ping uses a random browser identifier, not a name, email, Discord ID, or password.

## Important persistence note

The included route file uses in-memory storage as a safe fallback. Counts reset when the Render service restarts. For permanent lifetime statistics, connect a persistent database and adapt the store before relying on it for long-term analytics.
