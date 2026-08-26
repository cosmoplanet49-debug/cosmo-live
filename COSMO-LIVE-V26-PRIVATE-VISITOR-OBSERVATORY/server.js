import express from "express";
import pg from "pg";
import dotenv from "dotenv";
import { WebSocketServer, WebSocket } from "ws";
import { Client, GatewayIntentBits, Events } from "discord.js";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("render.com")
    ? { rejectUnauthorized: false }
    : false
});

async function initializeDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS visitors (
      id SERIAL PRIMARY KEY,
      visitor_id TEXT UNIQUE NOT NULL,
      username TEXT,
      visits INTEGER NOT NULL DEFAULT 0,
      first_visit TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      last_visit TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

initializeDatabase().catch((error) => {
  console.error("Database initialization error:", error);
});

const app = express();
app.use(express.json());
app.disable("x-powered-by");
const visitors = {
  total: 0,
  today: 0,
  lastReset: new Date().toDateString(),
  visits: []
};

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const PUBLIC_ORIGIN = process.env.PUBLIC_ORIGIN || "*";
const ROBLOX_USERNAME = process.env.ROBLOX_USERNAME || "helloyall739";

const state = {
  discord: {
    connected: false,
    status: "offline",
    activity: null
  },
  spotify: {
    connected: false,
    playing: false,
    track: null,
    artist: null,
    cover: null,
    progress: 0,
    duration: 0
  },
  roblox: {
    connected: false,
    username: ROBLOX_USERNAME,
    displayName: null,
    userId: null,
    avatar: null,
    profile: null
  },
  updatedAt: new Date().toISOString()
};

function markUpdated() {
  state.updatedAt = new Date().toISOString();
}

function setCors(req, res, next) {
   requestOrigin = req.headers.origin;
  if (PUBLIC_ORIGIN === "*") {
    res.setHeader("Access-Control-Allow-Origin", "*");
  } else if (requestOrigin === PUBLIC_ORIGIN) {
    res.setHeader("Access-Control-Allow-Origin", PUBLIC_ORIGIN);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
}

app.use(setCors);
app.options("*", (req, res) => res.sendStatus(204));

app.get("/health", (req, res) => {
  res.json({
    ok: true,
    service: "cosmo-live-tracker",
    updatedAt: state.updatedAt
  });
});

app.get("/status", (req, res) => {
  res.json({
    status: state.discord.status || "offline",
    connected: Boolean(state.discord.connected),
    updatedAt: state.updatedAt
  });
});

app.get("/api/live", (req, res) => {
  res.json({ state });
});

// Static serving is useful locally and on hosts that deploy the full package.
app.use(express.static(new URL(".", import.meta.url).pathname, {
  extensions: ["html"]
}));

const peers = new Set();

function push() {
  markUpdated();
  const message = JSON.stringify({ state });
  for (const peer of peers) {
    if (peer.readyState === WebSocket.OPEN) {
      try {
        peer.send(message);
      } catch {
        peers.delete(peer);
      }
    }
  }
}

function trackerUrlFromEnv() {
  const base = process.env.PUBLIC_TRACKER_URL || "";
  return base ? base.replace(/\/+$/, "") : `http://127.0.0.1:${PORT}`;
}

let spotify = {
  access: null,
  refresh: null,
  expires: 0
};

const SPOTIFY_CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const SPOTIFY_CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;
const SPOTIFY_REDIRECT_URI =
  process.env.SPOTIFY_REDIRECT_URI || `${trackerUrlFromEnv()}/callback`;

async function refreshSpotifyToken() {
  if (!spotify.refresh || !SPOTIFY_CLIENT_ID || !SPOTIFY_CLIENT_SECRET) return false;

  const body = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: spotify.refresh
  });

  const response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64"),
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body
  });

  if (!response.ok) return false;

  const data = await response.json();
  spotify.access = data.access_token;
  spotify.refresh = data.refresh_token || spotify.refresh;
  spotify.expires = Date.now() + Math.max(0, Number(data.expires_in || 3600) - 60) * 1000;
  return true;
}

app.get("/spotify/login", (req, res) => {
  if (!SPOTIFY_CLIENT_ID) {
    return res.status(400).send("Spotify is not configured on this tracker.");
  }

  const params = new URLSearchParams({
    response_type: "code",
    client_id: SPOTIFY_CLIENT_ID,
    redirect_uri: SPOTIFY_REDIRECT_URI,
    scope: "user-read-currently-playing user-read-playback-state"
  });

  res.redirect(`https://accounts.spotify.com/authorize?${params.toString()}`);
});

app.get("/callback", async (req, res) => {
  try {
    if (!req.query.code || !SPOTIFY_CLIENT_SECRET) {
      throw new Error("Spotify authorization is incomplete.");
    }

    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code: String(req.query.code),
      redirect_uri: SPOTIFY_REDIRECT_URI
    });

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization:
          "Basic " +
          Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString("base64"),
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error_description || "Spotify authorization failed.");
    }

    spotify = {
      access: data.access_token,
      refresh: data.refresh_token,
      expires: Date.now() + Math.max(0, Number(data.expires_in || 3600) - 60) * 1000
    };

    state.spotify.connected = true;
    push();

    res.type("html").send(
      "<!doctype html><title>COSMO Spotify Connected</title><h1>COSMO Spotify connected.</h1><p>You can close this tab and return to COSMO.</p>"
    );
  } catch (error) {
    res.status(500).type("text").send(error instanceof Error ? error.message : "Spotify connection failed.");
  }
});

async function updateSpotify() {
  if (!spotify.access) return;

  try {
    if (Date.now() >= spotify.expires && !(await refreshSpotifyToken())) {
      state.spotify = {
        ...state.spotify,
        connected: false,
        playing: false
      };
      push();
      return;
    }

    const response = await fetch(
      "https://api.spotify.com/v1/me/player/currently-playing",
      {
        headers: { Authorization: `Bearer ${spotify.access}` }
      }
    );

    if (response.status === 204) {
      state.spotify = {
        ...state.spotify,
        connected: true,
        playing: false,
        track: null,
        artist: null,
        progress: 0,
        duration: 0
      };
      push();
      return;
    }

    if (!response.ok) return;

    const data = await response.json();
    const item = data.item;

    state.spotify = {
      connected: true,
      playing: Boolean(data.is_playing),
      track: item?.name || null,
      artist: item?.artists?.map(artist => artist.name).join(", ") || null,
      cover: item?.album?.images?.[0]?.url || null,
      progress: Number(data.progress_ms || 0),
      duration: Number(item?.duration_ms || 0)
    };
    push();
  } catch {
    // Keep the last known state instead of crashing the service.
  }
}

async function updateRoblox() {
  try {
    const lookup = await fetch("https://users.roblox.com/v1/usernames/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        usernames: [ROBLOX_USERNAME],
        excludeBannedUsers: false
      })
    });

    if (!lookup.ok) return;
    const lookupData = await lookup.json();
    const user = lookupData.data?.[0];
    if (!user) return;

    const [infoResponse, thumbnailResponse] = await Promise.all([
      fetch(`https://users.roblox.com/v1/users/${user.id}`),
      fetch(
        `https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${user.id}&size=420x420&format=Png&isCircular=false`
      )
    ]);

    if (!infoResponse.ok || !thumbnailResponse.ok) return;

    const info = await infoResponse.json();
    const thumbnails = await thumbnailResponse.json();

    state.roblox = {
      connected: true,
      username: info.name || ROBLOX_USERNAME,
      displayName: info.displayName || info.name || ROBLOX_USERNAME,
      userId: user.id,
      avatar: thumbnails.data?.[0]?.imageUrl || null,
      profile: `https://www.roblox.com/users/${user.id}/profile`
    };
    push();
  } catch {
    // Roblox is optional; failure must not stop the tracker.
  }
}

const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const DISCORD_USER_ID = process.env.DISCORD_USER_ID;

function applyDiscordPresence(presence) {
  const activity = presence?.activities?.find(activity => activity.type !== 4);

  state.discord = {
    connected: true,
    status: presence?.status || "offline",
    activity: activity
      ? {
          name: activity.name,
          details: activity.details || null,
          state: activity.state || null,
          type: activity.type
        }
      : null
  };

  push();
  console.log(`COSMO status changed to: ${state.discord.status}`);
}

async function syncInitialDiscordPresence(client) {
  for (const guild of client.guilds.cache.values()) {
    try {
      const member = await guild.members.fetch(DISCORD_USER_ID);

      if (member.presence) {
        applyDiscordPresence(member.presence);
        return;
      }
    } catch {
      // COSMO user is not in this guild; try the next one.
    }
  }

  console.log("Could not find an initial Discord presence for COSMO.");
  state.discord.connected = true;
  push();
}

if (DISCORD_TOKEN && DISCORD_USER_ID) {
  const client = new Client({
    intents: [
      GatewayIntentBits.Guilds,
      GatewayIntentBits.GuildMembers,
      GatewayIntentBits.GuildPresences
    ]
  });

  client.once(Events.ClientReady, async () => {
    state.discord.connected = true;

    console.log(
      `COSMO tracker connected as ${
        client.user?.tag || client.user?.id || "Discord bot"
      }`
    );

    await syncInitialDiscordPresence(client);
  });

  client.on(Events.PresenceUpdate, (_oldPresence, newPresence) => {
    if (newPresence.userId !== DISCORD_USER_ID) return;

    applyDiscordPresence(newPresence);
  });

  client.on(Events.Error, error => {
    console.error("Discord client error:", error.message);
    state.discord.connected = false;
    push();
  });

  client.login(DISCORD_TOKEN).catch(error => {
    console.error("Discord login failed:", error.message);
    state.discord.connected = false;
    push();
  });
} else {
  console.warn(
    "Discord tracker not configured: DISCORD_TOKEN or DISCORD_USER_ID is missing."
  );
}

const server = app.listen(PORT, HOST, () => {
  console.log(`COSMO tracker listening on ${HOST}:${PORT}`);
});
app.post("/visit", (req, res) => {
  const today = new Date().toDateString();

  // Reset today's counter when a new day starts
  if (visitors.lastReset !== today) {
    visitors.today = 0;
    visitors.lastReset = today;
  }

  visitors.total += 1;
  visitors.today += 1;

  visitors.visits.push({
    time: new Date().toISOString()
  });

  // Keep only the latest 100 visits in memory
  if (visitors.visits.length > 100) {
    visitors.visits.shift();
  }

  res.json({ success: true });
});

app.get("/visitors", (req, res) => {
  const adminKey = req.query.key;

  if (!adminKey || adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({
      error: "Unauthorized"
    });
  }

  res.json({
    total: visitors.total,
    today: visitors.today,
    recent: visitors.visits
  });
});

const wss = new WebSocketServer({
  server,
  path: "/live"
});

wss.on("connection", socket => {
  peers.add(socket);
  socket.send(JSON.stringify({ state }));
  socket.on("close", () => peers.delete(socket));
  socket.on("error", () => peers.delete(socket));
});

server.on("error", error => {
  console.error("HTTP server error:", error.message);
});

updateRoblox();
setInterval(updateRoblox, 10 * 60 * 1000);
setInterval(updateSpotify, 5 * 1000);

process.on("SIGTERM", () => {
  server.close(() => process.exit(0));
});
process.on("SIGINT", () => {
  server.close(() => process.exit(0));
});
