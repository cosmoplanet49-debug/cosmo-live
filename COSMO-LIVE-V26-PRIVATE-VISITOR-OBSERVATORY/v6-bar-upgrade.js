
(()=>{
  // Hide the old nav visually so the new bar is the main command system.
  const oldNav=document.querySelector('nav');
  if(oldNav){oldNav.style.transition='opacity .25s';oldNav.style.opacity='.38'}

  const sections=[...document.querySelectorAll('section[id]')].filter(x=>x.id);
  const bar=document.createElement('div');bar.id='cosmo-command-bar';
  bar.innerHTML=`
    <button class="cosmo-bar-btn" data-bar="home">⌂<span class="bar-label">HOME</span></button>
    <button class="cosmo-bar-btn" data-bar="profile">◈<span class="bar-label">PERSONAL</span></button>
    <button class="cosmo-bar-btn" data-bar="about">∞<span class="bar-label">COSMO FILE</span></button>
    <button class="cosmo-bar-btn" data-bar="void-memory">⌁<span class="bar-label">VOID MEMORY</span></button>
    <div class="cosmo-bar-divider"></div>
    <button id="cosmo-bar-orb">✦</button>
    <div id="cosmo-bar-menu">
      <div class="cosmo-menu-head">✦ COSMO COMMAND CENTER</div>
      <div class="cosmo-menu-grid">
        <button class="cosmo-menu-action" data-command="music"><span>♫</span><b>AMBIENT MUSIC</b></button>
        <button class="cosmo-menu-action" data-command="effects"><span>✦</span><b>SPECIAL EFFECTS</b></button>
        <button class="cosmo-menu-action" data-command="void"><span>🌌</span><b>VOID PULSE</b></button>
        <button class="cosmo-menu-action" data-command="dream"><span>☾</span><b>COZY DREAM</b></button>
        <button class="cosmo-menu-action" data-command="stars"><span>🌠</span><b>STAR SHOWER</b></button>
        <button class="cosmo-menu-action" data-command="top"><span>↑</span><b>RETURN TO TOP</b></button>
      </div>
    </div>`;
  document.body.append(bar);

  const menu=bar.querySelector('#cosmo-bar-menu');
  bar.querySelector('#cosmo-bar-orb').onclick=()=>menu.classList.toggle('open');

  function go(id){
    const el=document.getElementById(id);
    if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
  }
  bar.addEventListener('click',e=>{
    const b=e.target.closest('[data-bar]');
    if(b)go(b.dataset.bar);
    const c=e.target.closest('[data-command]');
    if(!c)return;
    const cmd=c.dataset.command;
    if(cmd==='top')window.scrollTo({top:0,behavior:'smooth'});
    if(cmd==='music')document.getElementById('cosmo-music-unified')?.click();
    if(cmd==='effects')document.getElementById('cosmo-effects-unified')?.click();
    if(cmd==='void')document.querySelector('[data-ue="void"]')?.click();
    if(cmd==='dream')document.querySelector('[data-ue="dream"]')?.click();
    if(cmd==='stars')document.querySelector('[data-ue="stars"]')?.click();
    menu.classList.remove('open');
  });

  // Scroll meter
  const meter=document.createElement('div');meter.id='cosmo-scroll-meter';document.body.append(meter);
  function update(){
    const max=document.documentElement.scrollHeight-innerHeight;
    meter.style.width=(max?scrollY/max*100:0)+'%';
    let closest=null,best=Infinity;
    sections.forEach(sec=>{const d=Math.abs(sec.getBoundingClientRect().top-innerHeight*.35);if(d<best){best=d;closest=sec.id}});
    document.querySelectorAll('.cosmo-bar-btn[data-bar]').forEach(b=>b.classList.toggle('active',b.dataset.bar===closest));
    dots.querySelectorAll('.cosmo-dot').forEach(d=>d.classList.toggle('active',d.dataset.dot===closest));
  }
  addEventListener('scroll',update,{passive:true});addEventListener('resize',update);

  // Section quick navigator
  const dots=document.createElement('div');dots.id='cosmo-section-indicator';
  sections.slice(0,8).forEach(sec=>{
    const d=document.createElement('button');d.className='cosmo-dot';d.dataset.dot=sec.id;d.title=sec.id.replaceAll('-',' ').toUpperCase();
    d.onclick=()=>go(sec.id);dots.append(d);
  });
  document.body.append(dots);
  update();

  // Keyboard shortcut: press C to open/close command center, except when typing.
  addEventListener('keydown',e=>{
    if(e.key.toLowerCase()==='c'&&!/input|textarea/i.test(e.target.tagName)){menu.classList.toggle('open')}
    if(e.key==='Escape')menu.classList.remove('open');
  });

  // Close menu when clicking outside.
  document.addEventListener('click',e=>{if(!bar.contains(e.target))menu.classList.remove('open')});
})();
