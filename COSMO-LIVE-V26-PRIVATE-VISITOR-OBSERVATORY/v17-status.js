(() => {
  "use strict";

  if (document.querySelector("#cosmo-v17-status")) return;

  const host = document.createElement("div");
  host.id = "cosmo-v17-status";
  host.innerHTML = `<div class="v17-orbit v17-pop" id="v17-orbit">
    <div class="v17-top"><i class="v17-dot" id="v17-dot"></i><span class="v17-title">COSMO LIVE STATUS</span><span class="v17-state" id="v17-state">CHECKING</span></div>
    <div class="v17-detail">
      <div class="v17-line"><span>System</span><b id="v17-system">Starting…</b></div>
      <div class="v17-line"><span>Last update</span><b id="v17-time">—</b></div>
      <div class="v17-line"><span>Connection</span><b id="v17-conn">Waiting for tracker</b></div>
    </div>
  </div>`;

  document.body.append(host);

  const orbit = document.querySelector("#v17-orbit");
  const dot = document.querySelector("#v17-dot");
  const state = document.querySelector("#v17-state");
  const sys = document.querySelector("#v17-system");
  const tm = document.querySelector("#v17-time");
  const conn = document.querySelector("#v17-conn");

  orbit?.addEventListener("click", () => orbit.classList.toggle("expand"));

  function paint(status, label, updatedAt) {
    const normalized = ["online", "idle", "dnd"].includes(status) ? status : "";
    dot.className = `v17-dot ${normalized}`;
    state.textContent = String(label || "offline").toUpperCase();
    sys.textContent = String(label || "offline");
    tm.textContent = updatedAt
      ? new Date(updatedAt).toLocaleTimeString()
      : new Date().toLocaleTimeString();
  }

  const endpoint =
    window.COSMO_STATUS_ENDPOINT ||
    `${String(window.COSMO_CONFIG?.COSMO_TRACKER_URL || "").replace(/\/+$/, "")}/status`;

  async function refresh() {
    if (!endpoint || endpoint === "/status") {
      paint("", "tracker not configured");
      conn.textContent = "Add COSMO_TRACKER_URL in cosmo-config.js";
      return;
    }

    try {
      const response = await fetch(endpoint, { cache: "no-store", mode: "cors" });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = await response.json();
      paint(data.status, data.status || "offline", data.updatedAt);
      conn.textContent = data.connected ? "Secure tracker connected" : "Tracker reachable";
    } catch {
      paint("", "offline / unavailable");
      conn.textContent = "Tracker unavailable — retrying automatically";
    }
  }

  window.addEventListener("cosmo:live-state", event => {
    const discord = event.detail?.discord;
    if (!discord) return;
    paint(discord.status, discord.status || "offline");
    conn.textContent = discord.connected ? "Live WebSocket connected" : "Tracker connected";
  });

  refresh();
  setInterval(refresh, 15000);
})();