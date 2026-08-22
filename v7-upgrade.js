
(()=>{
  document.querySelectorAll('#cosmo-music-unified,.music-moving-box,.music-box').forEach(x=>x.remove());

  const toast=document.createElement('div');
  toast.id='cosmo-toast';
  document.body.append(toast);
  let toastTimer;
  function showToast(msg){
    toast.textContent=msg;toast.classList.add('show');
    clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2200);
  }

  const status=document.createElement('div');
  status.id='cosmo-status-strip';
  status.innerHTML='<span class="cosmo-live-pip"></span><span>COSMO SYSTEM</span><span style="opacity:.45">•</span><span>ONLINE</span>';
  document.body.append(status);

  const existing=document.querySelector('#menu-toggle,.menu-toggle,.hamburger,[aria-label*="menu" i]');
  if(existing) existing.style.display='none';

  const menuBtn=document.createElement('button');
  menuBtn.id='cosmo-top-menu-btn';
  menuBtn.setAttribute('aria-label','Open COSMO menu');
  menuBtn.innerHTML='<span class="cosmo-hamburger"><i></i><i></i><i></i></span>';
  document.body.append(menuBtn);

  const panel=document.createElement('aside');
  panel.id='cosmo-top-panel';
  panel.innerHTML=`
    <div class="ctp-head">☰ COSMO SYSTEM MENU<div class="ctp-sub">Quick controls and navigation</div></div>
    <div class="ctp-grid">
      <button class="ctp-action" data-topcmd="home"><span class="ico">⌂</span><b>HOME</b></button>
      <button class="ctp-action" data-topcmd="profile"><span class="ico">◈</span><b>PERSONAL</b></button>
      <button class="ctp-action" data-topcmd="memory"><span class="ico">⌁</span><b>VOID MEMORY</b></button>
      <button class="ctp-action" data-topcmd="archive"><span class="ico">▣</span><b>ARCHIVE</b></button>
      <button class="ctp-action" data-topcmd="void"><span class="ico">✦</span><b>VOID PULSE</b></button>
      <button class="ctp-action" data-topcmd="stars"><span class="ico">☄</span><b>STAR SHOWER</b></button>
      <div class="ctp-status">SYSTEM STATUS: <strong>STABLE</strong> &nbsp;•&nbsp; MODULES: <strong>ACTIVE</strong></div>
    </div>`;
  document.body.append(panel);

  function togglePanel(force){
    const open=force ?? !panel.classList.contains('open');
    panel.classList.toggle('open',open);
    menuBtn.classList.toggle('open',open);
  }

  menuBtn.onclick=(e)=>{e.stopPropagation();togglePanel()};
  panel.addEventListener('click',e=>{
    const b=e.target.closest('[data-topcmd]');
    if(!b)return;
    const cmd=b.dataset.topcmd;
    const map={home:'home',profile:'profile',memory:'void-memory',archive:'about'};
    if(map[cmd]) document.getElementById(map[cmd])?.scrollIntoView({behavior:'smooth',block:'start'});
    if(cmd==='void') document.querySelector('[data-ue="void"]')?.click();
    if(cmd==='stars') document.querySelector('[data-ue="stars"]')?.click();
    showToast('✦ '+cmd.toUpperCase()+' COMMAND EXECUTED');
    togglePanel(false);
  });
  document.addEventListener('click',e=>{
    if(!panel.contains(e.target)&&!menuBtn.contains(e.target)) togglePanel(false);
  });

  document.querySelector('#cosmo-command-bar')?.addEventListener('click',e=>{
    if(e.target.closest('button')) showToast('◈ COSMO COMMAND RECEIVED');
  });

  addEventListener('keydown',e=>{
    if(e.key.toLowerCase()==='m'&&!/input|textarea/i.test(e.target.tagName)) togglePanel();
    if(e.key==='Escape') togglePanel(false);
  });

  const grid=document.querySelector('#void-memory .void-memory-grid');
  if(grid && !grid.querySelector('[data-vm="future"]')){
    const card=document.createElement('article');
    card.className='vm-card';
    card.dataset.vm='future';
    card.innerHTML='<span class="vm-icon">⌘</span><span class="vm-tag">FUTURE NODE</span><h3>Future Signals</h3><p>A reserved node for new COSMO ideas, discoveries and upgrades that have not happened yet.</p>';
    grid.append(card);
  }

  document.querySelectorAll('#void-memory .vm-card').forEach(card=>{
    card.addEventListener('click',()=>{
      card.classList.toggle('selected');
      showToast('⌁ MEMORY NODE SELECTED');
    });
  });
})();
