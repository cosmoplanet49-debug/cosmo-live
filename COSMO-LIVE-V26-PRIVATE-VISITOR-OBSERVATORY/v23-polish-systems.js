
(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Section navigator.
  const targets = [
    ['home','HOME'],
    ['profile','CORE'],
    ['about','FILE'],
    ['music','OBSERVE'],
    ['extras','IDENTITY'],
    ['dashboard','LAB']
  ].filter(([id]) => document.getElementById(id));

  if (targets.length && !$('.v23-section-nav')) {
    const nav = document.createElement('nav');
    nav.className = 'v23-section-nav';
    nav.setAttribute('aria-label','COSMO section navigation');
    nav.innerHTML = targets.map(([id,label],i) =>
      `<a href="#${id}" data-target="${id}" aria-label="${label}" ${i===0?'class="active"':''}></a>`
    ).join('') + `<span class="v23-tip">HOME</span>`;
    document.body.appendChild(nav);

    const tip = $('.v23-tip', nav);
    const links = $$('a', nav);
    const setActive = id => {
      links.forEach(a => a.classList.toggle('active', a.dataset.target === id));
      const found = targets.find(x => x[0] === id);
      if (found) tip.textContent = found[1];
    };

    const observer = new IntersectionObserver(entries => {
      const visible = entries
        .filter(e => e.isIntersecting)
        .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, {threshold:[0.15,0.35,0.55], rootMargin:'-18% 0px -45% 0px'});

    targets.forEach(([id]) => observer.observe(document.getElementById(id)));
  }

  // Back to top.
  if (!$('.v23-back-top')) {
    const btn = document.createElement('button');
    btn.className = 'v23-back-top';
    btn.type = 'button';
    btn.setAttribute('aria-label','Back to top');
    btn.textContent = '↑';
    btn.addEventListener('click', () => window.scrollTo({top:0,behavior:'smooth'}));
    document.body.appendChild(btn);
    const toggle = () => btn.classList.toggle('show', scrollY > 500);
    addEventListener('scroll', toggle, {passive:true});
    toggle();
  }

  // Focus controls: improve exploration without adding more pages.
  const profile = document.getElementById('profile');
  if (profile && !$('.v23-utility')) {
    const utility = document.createElement('div');
    utility.className = 'v23-utility';
    utility.innerHTML = `
      <button data-focus="all" class="active">All modules</button>
      <button data-focus="identity">Identity</button>
      <button data-focus="live">Live status</button>
      <button data-focus="data">Core data</button>
      <button data-focus="message">Core message</button>
    `;
    profile.insertAdjacentElement('beforebegin', utility);

    const map = {
      identity:['.v20-module-identity'],
      live:['.v20-module-status','.v22-system-module .v22-card:first-child'],
      data:['.v20-module-stats','.v22-system-module .v22-card:nth-child(2)'],
      message:['.v20-module-quote','.v22-identity-module .v22-card']
    };

    $$('button', utility).forEach(btn => btn.addEventListener('click', () => {
      const mode = btn.dataset.focus;
      $$('button', utility).forEach(b => b.classList.toggle('active', b === btn));
      document.body.classList.toggle('v23-focus', mode !== 'all');
      $$('.v23-highlight').forEach(el => el.classList.remove('v23-highlight'));
      if (mode !== 'all') (map[mode] || []).forEach(sel => $$(sel).forEach(el => el.classList.add('v23-highlight')));
    }));
  }

  // Small live system health text in the V22 system module.
  const systemModule = $('.v22-system-module');
  if (systemModule && !$('#v23-health', systemModule)) {
    const health = document.createElement('div');
    health.id = 'v23-health';
    health.className = 'v23-note';
    health.style.marginTop = '14px';
    health.textContent = 'SYSTEM HEALTH: CHECKING';
    systemModule.appendChild(health);

    const updateHealth = () => {
      const raw = ($('#presenceText')?.textContent || '').trim().toUpperCase();
      health.textContent = raw.includes('ONLINE')
        ? 'SYSTEM HEALTH: LIVE TRACKER CONNECTED'
        : raw.includes('IDLE')
        ? 'SYSTEM HEALTH: TRACKER IDLE'
        : raw.includes('DISTURB')
        ? 'SYSTEM HEALTH: TRACKER ACTIVE / DND'
        : 'SYSTEM HEALTH: TRACKER OFFLINE OR UNAVAILABLE';
    };
    updateHealth();
    setInterval(updateHealth, 1200);
  }

  // Restore a saved marker only through the explicit V22 resume hash.
  if (location.hash === '#resume-cosmo') {
    const marker = localStorage.getItem('cosmo-v22-marker');
    if (marker) setTimeout(() => scrollTo({top:Number(marker),behavior:'smooth'}), 300);
  }
})();
