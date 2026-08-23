(() => {
  "use strict";
  const cfg = window.COSMO_CONFIG || {};
  const base = String(cfg.COSMO_TRACKER_URL || "").replace(/\/+$/, "");
  if (!base) return;

  // One anonymous browser ID lets the server distinguish approximate unique visitors
  // without collecting a name, email, Discord ID, or IP address in the website.
  const key = "cosmo_visitor_id";
  let visitorId = localStorage.getItem(key);
  if (!visitorId) {
    visitorId = crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    localStorage.setItem(key, visitorId);
  }

  async function ping() {
    try {
      await fetch(`${base}/api/visitors/hit`, {
        method: "POST",
        mode: "cors",
        cache: "no-store",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId, path: location.pathname })
      });
    } catch {
      // Visitor counting must never break the public website.
    }
  }

  ping();
  setInterval(ping, 60_000);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") ping();
  });
})();
