(() => {
  "use strict";

  const page = document.createElement("section");
  page.id = "cosmo-v18-observatory";
  page.innerHTML = `
    <div class="v18-kicker">PAGE 04 // LIVE SYSTEM</div>
    <h1 class="v18-title">COSMO <span>OBSERVATORY</span></h1>
    <p class="v18-desc">A live control room for COSMO. Discord presence is synchronized with the COSMO tracker.</p>
    <div class="v18-grid">
      <article class="v18-card">
        <div class="v18-live">
          <div class="v18-ring"><i id="v18-dot"></i></div>
          <div>
            <div class="v18-status-name">LIVE PRESENCE</div>
            <div class="v18-status-text" id="v18-status">CONNECTING TO TRACKER…</div>
          </div>
        </div>
        <div class="v18-orbit-map"><i class="v18-planet"></i></div>
        <div class="v18-scan"><i></i></div>
      </article>
      <article class="v18-card v18-mini">
        <div class="v18-row"><span>Discord</span><b id="v18-discord">CONNECTING</b></div>
        <div class="v18-row"><span>Status</span><b id="v18-state">CONNECTING</b></div>
        <div class="v18-row"><span>Last update</span><b id="v18-time">—</b></div>
        <div class="v18-row"><span>Tracker</span><b id="v18-track">CONNECTING</b></div>
        <button class="v18-secret" id="v18-secret" type="button">✧ ACTIVATE OBSERVATORY SIGNAL</button>
      </article>
    </div>`;
  document.body.append(page);

  const msg = document.createElement("div");
  msg.className = "v18-message";
  msg.textContent = "THE COSMOS IS WATCHING.";
  document.body.append(msg);
  document.querySelector("#v18-secret").onclick = () => {
    msg.classList.add("show");
    setTimeout(() => msg.classList.remove("show"), 3600);
  };

  const $ = id => document.getElementById(id);
  const trackerBase = () => String(
    window.COSMO_CONFIG?.COSMO_TRACKER_URL || "https://cosmo-discord-tracker.onrender.com"
  ).replace(/\/+$/, "");

  function endpoint() {
    return String(window.COSMO_STATUS_ENDPOINT || `${trackerBase()}/status`).trim();
  }

  function setText(id, value) {
    const el = $(id);
    if (el) el.textContent = value;
  }

  function paint(status, connected) {
    const dot = $("v18-dot");
    if (!dot) return;
    dot.className = status === "offline" || !connected ? "" : ` ${status}`;
  }

  function formatTime(value) {
    if (!value) return new Date().toLocaleTimeString();
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? new Date().toLocaleTimeString() : date.toLocaleTimeString();
  }

  function render(data) {
    const status = ["online", "idle", "dnd", "offline"].includes(data?.status)
      ? data.status
      : "offline";
    const connected = data?.connected !== false;

    paint(status, connected);
    setText("v18-status", status === "dnd" ? "DO NOT DISTURB" : status.toUpperCase());
    setText("v18-state", status === "dnd" ? "DND" : status.toUpperCase());
    setText("v18-discord", connected ? "CONNECTED" : "OFFLINE");
    setText("v18-time", formatTime(data?.updatedAt));
    setText("v18-track", "LIVE");

    window.dispatchEvent(new CustomEvent("cosmo:observatory-status", {
      detail: { status, connected, updatedAt: data?.updatedAt || null }
    }));
  }

  function setRetry(message = "RETRYING") {
    setText("v18-status", message);
    setText("v18-state", "—");
    setText("v18-discord", "RECONNECTING");
    setText("v18-track", "RETRYING");
    paint("offline", false);
  }

  let refreshing = false;
  async function refresh() {
    if (refreshing) return;
    refreshing = true;
    const url = endpoint();
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), Number(window.COSMO_CONFIG?.API_TIMEOUT || 8000));

    try {
      const response = await fetch(url, {
        cache: "no-store",
        mode: "cors",
        signal: controller.signal
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      render(await response.json());
    } catch (error) {
      setRetry(navigator.onLine === false ? "NO INTERNET CONNECTION" : "TRACKER RETRYING…");
    } finally {
      clearTimeout(timeout);
      refreshing = false;
    }
  }

  // Reuse the shared live state when live.js already has fresh data.
  window.addEventListener("cosmo:live-state", event => {
    const state = event.detail || {};
    if (state.discord) {
      render({
        status: state.discord.status || "offline",
        connected: Boolean(state.discord.connected),
        updatedAt: state.updatedAt
      });
    }
  });

  window.addEventListener("online", refresh);
  window.addEventListener("focus", refresh);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") refresh();
  });

  refresh();
  setInterval(refresh, 10000);
})();
