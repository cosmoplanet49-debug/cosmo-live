
(()=>{
  // Full galaxy layer
  const gal=document.createElement('div');gal.id='cosmo-galaxy-layer';
  const nebulaData=[['#267dff','5%','8%',360,15,30,14],['#8d5cff','65%','8%',420,-40,25,18],['#1bd0ff','35%','62%',380,30,-35,16],['#d06cff','80%','65%',300,-25,-25,20]];
  nebulaData.forEach((n,i)=>{const e=document.createElement('i');e.className='galaxy-nebula';e.style.background=n[0];e.style.left=n[1];e.style.top=n[2];e.style.width=e.style.height=n[3]+'px';e.style.setProperty('--dx',n[4]+'px');e.style.setProperty('--dy',n[5]+'px');e.style.setProperty('--dur',n[6]+'s');gal.append(e)});
  [[52,42,520,52],[5,55,360,40],[72,58,420,48]].forEach((v,i)=>{const e=document.createElement('i');e.className='galaxy-spiral';e.style.left=v[0]+'%';e.style.top=v[1]+'%';e.style.width=e.style.height=v[2]+'px';e.style.setProperty('--dur',v[3]+'s');gal.append(e)});
  for(let i=0;i<240;i++){const e=document.createElement('i');e.className='galaxy-star';const z=.8+Math.random()*2.6;e.style.width=e.style.height=z+'px';e.style.left=Math.random()*100+'%';e.style.top=Math.random()*100+'%';e.style.setProperty('--d',(1.3+Math.random()*4.5)+'s');gal.append(e)}
  document.body.prepend(gal);

  // Star shower
  const shower=document.createElement('div');shower.id='cosmo-star-shower';document.body.append(shower);
  let showerTimer=null;
  function spawnStar(){
    const s=document.createElement('i');s.className='shooting-star';s.style.left=(-15+Math.random()*85)+'vw';s.style.top=(-20+Math.random()*70)+'vh';s.style.setProperty('--dur',(1.1+Math.random()*1.8)+'s');shower.append(s);setTimeout(()=>s.remove(),3200);
  }
  function toggleShower(){
    const on=!shower.classList.contains('on');shower.classList.toggle('on',on);
    if(on){for(let i=0;i<8;i++)setTimeout(spawnStar,i*180);showerTimer=setInterval(()=>{spawnStar();if(Math.random()>.55)setTimeout(spawnStar,160)},850)}
    else clearInterval(showerTimer);
  }

  // Better modal for Origin / Cosmo Code instead of alerts.
  const modal=document.createElement('div');modal.className='cosmo-window';modal.id='cosmo-lore-window';
  modal.innerHTML='<div class="cosmo-panel"><button class="cosmo-close">×</button><div class="panel-kicker" id="lore-kicker"></div><h2 id="lore-title"></h2><p id="lore-text"></p><div class="panel-meta" id="lore-meta"></div></div>';
  modal.querySelector('.cosmo-close').onclick=()=>modal.classList.remove('open');
  modal.onclick=e=>{if(e.target===modal)modal.classList.remove('open')};document.body.append(modal);
  function lore(kind){
    const data=kind==='origin'
      ?['⌖ COSMO ORIGIN','ORIGIN FILE','COSMO began as a personal space: a living place where presence, music, games and memories can meet. The Void is not empty — it is the space waiting for the next memory to appear.','NODE 01 // THE FIRST SIGNAL']
      :['∞ COSMO CODE','CORE PHILOSOPHY','Explore freely. Stay curious. Keep the things that matter. COSMO grows through the moments you choose to leave behind, from quiet music to late-night games and everything between.','RULE SET // KEEP MOVING • KEEP CREATING • KEEP YOUR TRACE'];
    document.getElementById('lore-title').textContent=data[0];document.getElementById('lore-kicker').textContent=data[1];document.getElementById('lore-text').textContent=data[2];document.getElementById('lore-meta').textContent=data[3];modal.classList.add('open');
  }

  // Upgrade/insert Void Memory page after about, if not present.
  if(!document.getElementById('void-memory')){
    const sec=document.createElement('section');sec.id='void-memory';
    sec.innerHTML=`<div class="void-memory-head"><div class="eyebrow">⌁ NODE 04 // VOID MEMORY</div><h2>MEMORIES<br>IN THE <span>VOID.</span></h2><p>A new place for COSMO moments. This page can grow into your personal archive for games, songs, milestones, discoveries and future live activity.</p></div>
    <div class="void-memory-grid">
      <article class="vm-card wide" data-vm="core"><span class="vm-icon">⌁</span><span class="vm-tag">MEMORY CORE</span><h3>The Memory Core</h3><p>Your main archive node. A place designed to collect future moments and turn them into part of the COSMO story.</p></article>
      <article class="vm-card" data-vm="music"><span class="vm-icon">♫</span><span class="vm-tag">SOUND TRACE</span><h3>Music Memory</h3><p>Save songs and listening moments that become part of your archive.</p></article>
      <article class="vm-card" data-vm="game"><span class="vm-icon">🎮</span><span class="vm-tag">GAME TRACE</span><h3>Game Memory</h3><p>Future home for sessions, achievements and favorite worlds.</p></article>
      <article class="vm-card" data-vm="milestone"><span class="vm-icon">✦</span><span class="vm-tag">MILESTONE</span><h3>Signal Marks</h3><p>Special dates and moments that deserve a permanent place.</p></article>
    </div>
    <div class="vm-timeline"><div class="vm-tick"><b>01 // BEGIN</b><span>COSMO comes online.</span></div><div class="vm-tick"><b>02 // CONNECT</b><span>Music, games and presence.</span></div><div class="vm-tick"><b>03 // REMEMBER</b><span>Moments enter the archive.</span></div><div class="vm-tick"><b>04 // EXPAND</b><span>The void keeps growing.</span></div></div>`;
    const about=document.querySelector('#about');if(about)about.insertAdjacentElement('afterend',sec);else document.body.append(sec);
  }

  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-ue],[data-p23]');if(!b)return;
    const a=(b.dataset.ue||b.dataset.p23||'').toLowerCase();
    if(a==='stars'){e.preventDefault();e.stopPropagation();toggleShower()}
    if(a==='origin'){e.preventDefault();e.stopPropagation();lore('origin')}
    if(a==='philosophy'){e.preventDefault();e.stopPropagation();lore('code')}
  },true);

  // Upgrade legacy calm glow behavior.
  document.addEventListener('click',e=>{
    const b=e.target.closest('[data-ue="calm"]');if(b){document.body.classList.toggle('cosmo-calm-glow')}
  },true);
})();
