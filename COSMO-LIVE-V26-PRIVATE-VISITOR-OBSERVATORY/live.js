(() => {
  "use strict";

  const $ = id => document.getElementById(id);
  const cfg = window.COSMO_CONFIG || {};
  const tracker = String(cfg.COSMO_TRACKER_URL || "").replace(/\/+$/, "");
  const reconnectDelay = Number(cfg.RECONNECT_DELAY || 3000);
  const timeoutMs = Number(cfg.API_TIMEOUT || 8000);

  let reconnectTimer = null;
  let socket = null;
  let lastState = null;

  function text(id, value) {
    const el = $(id);
    if (el) el.textContent = value;
  }

  function setPresenceFallback(message = "OFFLINE") {
    text("live-dot", message);
    const dot = $("live-dot");
    if (dot) dot.style.color = message === "LIVE" ? "#6fe0a4" : "#ffb36b";
  }

  function safeText(value, fallback = "—") {
    return value == null || value === "" ? fallback : String(value);
  }

  function render(payload) {
    const s = payload && payload.state ? payload.state : payload;
    if (!s || typeof s !== "object") return;

    lastState = s;
    const discord = s.discord || {};
    const spotify = s.spotify || {};
    const roblox = s.roblox || {};

    setPresenceFallback("LIVE");
    text(
      "live-discord",
      `${safeText(discord.status, "offline").toUpperCase()}${
        discord.activity && discord.activity.name ? " · " + discord.activity.name : ""
      }`
    );

    const spotifyEl = $("live-spotify");
    if (spotifyEl) {
      spotifyEl.replaceChildren();

      if (spotify.playing) {
        if (spotify.cover) {
          const img = document.createElement("img");
          img.className = "cover";
          img.src = spotify.cover;
          img.alt = "";
          img.loading = "lazy";
          img.referrerPolicy = "no-referrer";
          spotifyEl.appendChild(img);
        }

        spotifyEl.append(document.createTextNode(
          `▶ ${safeText(spotify.track, "Unknown")}${spotify.artist ? "\n— " + spotify.artist : ""}`
        ));

        const progress = document.createElement("div");
        progress.className = "cosmo-progress";
        const bar = document.createElement("i");
        const percent = spotify.duration
          ? Math.max(0, Math.min(100, (Number(spotify.progress || 0) / Number(spotify.duration)) * 100))
          : 0;
        bar.style.width = `${percent}%`;
        progress.appendChild(bar);
        spotifyEl.appendChild(progress);
      } else {
        spotifyEl.textContent = spotify.connected ? "Ⅱ PAUSED" : "NOT CONNECTED";
      }
    }

    text(
      "live-roblox",
      roblox.connected
        ? `◆ ${safeText(roblox.displayName || roblox.username)} · ID ${safeText(roblox.userId)}`
        : "PROFILE UNAVAILABLE"
    );

    window.cosmoSetCore?.(
      discord.connected || spotify.connected || roblox.connected
        ? "LIVE SIGNAL ACTIVE"
        : "WAITING FOR CONNECTION"
    );

    // Shared event for modules added in other versions.
    window.dispatchEvent(new CustomEvent("cosmo:live-state", { detail: s }));
  }

  async function fetchState() {
    if (!tracker) return;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${tracker}/api/live`, {
        cache: "no-store",
        mode: "cors",
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      render(await response.json());
    } catch {
      // Minimal fallback: keep Discord presence working even if the full live endpoint is temporarily unavailable.
      try {
        const fallback = await fetch(`${tracker}/status`, { cache: "no-store", mode: "cors" });
        if (!fallback.ok) throw new Error(`HTTP ${fallback.status}`);
        const status = await fallback.json();
        render({ discord: { connected: Boolean(status.connected), status: status.status || "offline" }, updatedAt: status.updatedAt });
      } catch {
        if (!lastState) setPresenceFallback("RETRYING");
      }
    } finally {
      clearTimeout(timer);
    }
  }

  function scheduleReconnect() {
    clearTimeout(reconnectTimer);
    reconnectTimer = setTimeout(connect, reconnectDelay);
  }

  function connect() {
    if (!tracker) {
      setPresenceFallback("TRACKER NOT CONFIGURED");
      return;
    }

    fetchState();

    const wsBase = tracker.replace(/^http/i, "ws");
    try {
      socket = new WebSocket(`${wsBase}/live`);
      socket.addEventListener("open", () => setPresenceFallback("LIVE"));
      socket.addEventListener("message", event => {
        try {
          render(JSON.parse(event.data));
        } catch {
          // Ignore malformed transient messages.
        }
      });
      socket.addEventListener("close", () => {
        if (document.visibilityState !== "hidden") {
          setPresenceFallback("RECONNECTING");
          scheduleReconnect();
        }
      });
      socket.addEventListener("error", () => {
        try { socket.close(); } catch {}
      });
    } catch {
      scheduleReconnect();
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      fetchState();
      if (!socket || socket.readyState > WebSocket.OPEN) connect();
    }
  });

  $("live-min")?.addEventListener("click", () => {
    $("cosmo-live-panel")?.classList.toggle("min");
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connect, { once: true });
  } else {
    connect();
  }

  // HTTP fallback keeps status fresh even if a host blocks WebSockets.
  setInterval(fetchState, 15000);
})();