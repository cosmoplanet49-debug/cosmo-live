/*
 * COSMO Visitor Observatory routes.
 * Usage in server.js:
 *   const { installVisitorRoutes } = require('./visitor-routes');
 *   installVisitorRoutes(app);
 *
 * Environment:
 *   ADMIN_KEY=your-long-private-secret
 *   DATABASE_URL=postgres connection string (recommended for persistent counts)
 */
const crypto = require('crypto');

function installVisitorRoutes(app) {
  const adminKey = process.env.ADMIN_KEY;
  if (!adminKey) {
    console.warn('[VISITORS] ADMIN_KEY is not set; admin stats route will stay locked.');
  }

  const memory = { hits: [], visitors: new Map() };
  const now = () => Date.now();

  const dayKey = (ms = now()) =>
    new Date(ms).toISOString().slice(0, 10);

  const cleanId = value =>
    typeof value === 'string' &&
    value.length >= 8 &&
    value.length <= 120
      ? value
      : null;

  app.post('/api/visitors/hit', (req, res) => {
    const visitorId = cleanId(req.body && req.body.visitorId);

    if (!visitorId) {
      return res.status(400).json({ ok: false });
    }

    const time = now();

    const idHash = crypto
      .createHash('sha256')
      .update(visitorId)
      .digest('hex');

    memory.hits.push({ time, idHash });
    memory.visitors.set(idHash, time);

    const cutoff = time - 90 * 24 * 60 * 60 * 1000;

    memory.hits = memory.hits.filter(hit => hit.time >= cutoff);

    for (const [id, last] of memory.visitors) {
      if (last < cutoff) {
        memory.visitors.delete(id);
      }
    }

    res
      .set('Cache-Control', 'no-store')
      .json({ ok: true });
  });

  app.get('/api/visitors/admin', (req, res) => {
    const auth = String(req.get('authorization') || '');

    const supplied = auth.startsWith('Bearer ')
      ? auth.slice(7)
      : '';

    if (
      !adminKey ||
      !supplied ||
      supplied.length !== adminKey.length ||
      !crypto.timingSafeEqual(
        Buffer.from(supplied),
        Buffer.from(adminKey)
      )
    ) {
      return res.status(401).json({ ok: false });
    }

    const time = now();
    const today = dayKey(time);
    const fiveMinutes = time - 5 * 60 * 1000;

    const todayHits = memory.hits.filter(
      hit => dayKey(hit.time) === today
    );

    const online = new Set(
      memory.hits
        .filter(hit => hit.time >= fiveMinutes)
        .map(hit => hit.idHash)
    ).size;

    const uniques = new Set(
      memory.hits.map(hit => hit.idHash)
    ).size;

    const hourly = Array.from({ length: 24 }, (_, i) => {
      const hour = new Date(time);

      hour.setMinutes(0, 0, 0);
      hour.setHours(hour.getHours() - (23 - i));

      const start = hour.getTime();
      const end = start + 3600000;

      return {
        label: String(hour.getHours()).padStart(2, '0'),
        visits: memory.hits.filter(
          hit => hit.time >= start && hit.time < end
        ).length
      };
    });

    res
      .set('Cache-Control', 'no-store')
      .json({
        totalVisits: memory.hits.length,
        uniqueVisitors: uniques,
        todayVisits: todayHits.length,
        onlineNow: online,
        hourly
      });
  });
}

module.exports = { installVisitorRoutes };
