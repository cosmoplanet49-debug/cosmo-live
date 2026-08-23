
(() => {
  const make = (tag, cls, html='') => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    el.innerHTML = html;
    return el;
  };

  const shell = (title, kicker, status, cards) => {
    const s = make('div', 'v22-module-shell');
    s.innerHTML = `<div class="v22-module-head"><div><small>${kicker}</small><h2>${title}</h2></div><span>${status}</span></div>`;
    const grid = make('div', 'v22-grid');
    cards.forEach(c => grid.appendChild(c));
    s.appendChild(grid);
    return s;
  };

  const card = (label, value, note, extra='') =>
    make('article','v22-card', `<div class="v22-label">${label}</div><div class="v22-value">${value}</div><div class="v22-note">${note}</div>${extra}`);

  // 1. LIVE SYSTEM MODULE
  const dashboard = document.querySelector('#dashboard');
  if (dashboard && !document.querySelector('.v22-system-module')) {
    const presenceText = document.querySelector('#presenceText');
    const presence = card(
      'Discord live state',
      '<span id="v22-presence-value">CHECKING</span>',
      'Connected to the existing COSMO tracker.',
      `<div class="v22-live-row"><i class="v22-pulse" id="v22-pulse"></i><span id="v22-presence-note">Waiting for tracker</span></div>`
    );

    const clock = card(
      'Local time',
      '<span id="v22-clock">--:--</span>',
      'Your current browser time, updated live.'
    );

    const progress = card(
      'Archive position',
      '<span id="v22-progress">0%</span>',
      'How far you have explored through COSMO.',
      `<div class="v22-bars" id="v22-bars"><i style="height:25%"></i><i style="height:42%"></i><i style="height:65%"></i><i style="height:35%"></i><i style="height:78%"></i><i style="height:52%"></i></div>`
    );

    const mod = shell('LIVE SYSTEM', 'MODULE 01 / STATUS', 'TRACKER READY', [presence, clock, progress]);
    mod.classList.add('v22-system-module');
    dashboard.prepend(mod);

    const syncPresence = () => {
      const raw = (presenceText?.textContent || 'OFFLINE').trim().toUpperCase();
      const v = document.querySelector('#v22-presence-value');
      const n = document.querySelector('#v22-presence-note');
      const p = document.querySelector('#v22-pulse');
      if (!v || !n || !p) return;
      v.textContent = raw;
      p.className = 'v22-pulse';
      if (raw.includes('ONLINE')) { p.classList.add('online'); n.textContent='Tracker reports an active connection'; }
      else if (raw.includes('IDLE')) { p.classList.add('idle'); n.textContent='Tracker reports idle presence'; }
      else if (raw.includes('DISTURB')) { p.classList.add('dnd'); n.textContent='Tracker reports do not disturb'; }
      else { n.textContent='Tracker currently reports offline'; }
    };
    syncPresence();
    setInterval(syncPresence, 1000);

    const updateClock = () => {
      const now = new Date();
      const c = document.querySelector('#v22-clock');
      if (c) c.textContent = now.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'});
    };
    updateClock(); setInterval(updateClock, 1000);
  }

  // 2. IDENTITY MODULE
  const about = document.querySelector('#about');
  if (about && !document.querySelector('.v22-identity-module')) {
    const details = make('article','v22-card v22-wide', `
      <div class="v22-label">Identity file</div>
      <ul class="v22-list">
        <li><b>Display name</b><span>Cosmo</span></li>
        <li><b>Universe type</b><span>Personal archive</span></li>
        <li><b>System state</b><span>Always evolving</span></li>
      </ul>
    `);
    const quote = make('article','v22-card v22-quote', `
      <div class="v22-label">Core signal</div>
      <blockquote id="v22-quote">“A personal universe, still expanding.”</blockquote>
      <footer>COSMO / PERSONAL ARCHIVE</footer>
    `);
    const mod = shell('IDENTITY MODULES', 'MODULE 02 / PROFILE', 'PERSONAL CORE', [details, quote]);
    mod.classList.add('v22-identity-module');
    about.appendChild(mod);
  }

  // 3. EXPLORATION MODULE
  const extras = document.querySelector('#extras');
  if (extras && !document.querySelector('.v22-explore-module')) {
    const routes = make('article','v22-card', `
      <div class="v22-label">Quick routes</div>
      <ul class="v22-list">
        <li><b>Music observatory</b><span>OPEN ↓</span></li>
        <li><b>Activity log</b><span>OPEN ↓</span></li>
        <li><b>Memory archive</b><span>OPEN ↓</span></li>
      </ul>
    `);
    const random = make('article','v22-card', `
      <div class="v22-label">Random signal</div>
      <div class="v22-value" id="v22-random">01</div>
      <div class="v22-note" id="v22-random-note">Generate a small new archive signal.</div>
      <button class="v22-action" id="v22-random-btn">Generate signal ✦</button>
    `);
    const saved = make('article','v22-card', `
      <div class="v22-label">Explorer tools</div>
      <div class="v22-value">SAVE</div>
      <div class="v22-note">A small local marker system for your browser.</div>
      <button class="v22-action" id="v22-bookmark-btn">Mark this point</button>
    `);
    const mod = shell('EXPLORATION', 'MODULE 03 / TOOLS', 'INTERACTIVE', [routes, random, saved]);
    mod.classList.add('v22-explore-module');
    extras.appendChild(mod);

    const signals = [
      'A new path has been detected.',
      'Archive memory remains stable.',
      'Cosmic signal received.',
      'The system is quietly evolving.',
      'One more chapter is waiting ahead.'
    ];
    document.querySelector('#v22-random-btn')?.addEventListener('click', () => {
      const num = Math.floor(Math.random()*signals.length);
      document.querySelector('#v22-random').textContent = String(num+1).padStart(2,'0');
      document.querySelector('#v22-random-note').textContent = signals[num];
    });
    document.querySelector('#v22-bookmark-btn')?.addEventListener('click', () => {
      localStorage.setItem('cosmo-v22-marker', String(window.scrollY));
      const btn = document.querySelector('#v22-bookmark-btn');
      if (btn) { btn.textContent='Point marked ✓'; setTimeout(()=>btn.textContent='Mark this point',1800); }
    });
  }

  // 4. SCROLL PROGRESS
  const updateProgress = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const pct = Math.round((scrollY / max) * 100);
    const out = document.querySelector('#v22-progress');
    if (out) out.textContent = pct + '%';
  };
  addEventListener('scroll', updateProgress, {passive:true});
  updateProgress();

  // Restore marker gently, only if the user explicitly saved one.
  const marker = localStorage.getItem('cosmo-v22-marker');
  if (marker && location.hash === '#resume-cosmo') {
    setTimeout(() => scrollTo({top:Number(marker),behavior:'smooth'}), 250);
  }
})();
