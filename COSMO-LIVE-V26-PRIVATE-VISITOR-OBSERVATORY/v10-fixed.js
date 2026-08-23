
(()=> {
  const removePlayer=()=>document.querySelectorAll('.player,#player,#cosmo-music-unified,#cosmo-unified-dock,.music-box,.floating-music,.moving-music,[class*="music-float"],[class*="moving-music"]').forEach(x=>x.remove());
  removePlayer();

  // Remove old V8/V9 visual nodes so only this reliable sequence controls the effects.
  document.querySelectorAll('#cosmo-digital-star,#cosmo-galaxy-overlay,#cosmo-galaxy-hint,#cosmo-dream-finale,#cosmo-star-sequence-badge').forEach(x=>x.remove());

  const panel=document.getElementById('cosmo-top-panel');
  const menuBtn=document.getElementById('cosmo-top-menu-btn');

  const star=document.createElement('button');
  star.id='cosmo-v10-star';
  star.innerHTML='<i></i><i></i><i></i><i></i><b></b><span class="core"></span>';
  star.setAttribute('aria-label','Activate COSMO galaxy');
  document.body.append(star);

  const galaxy=document.createElement('div');
  galaxy.id='cosmo-v10-galaxy';
  galaxy.innerHTML='<div class="gcore"><div class="arm"></div><div class="arm"></div><div class="arm"></div><div class="arm"></div><div class="center"></div></div>';
  document.body.append(galaxy);

  const message=document.createElement('div');
  message.id='cosmo-v10-message';
  message.innerHTML='<div class="words">cosmo has no limits<small>∞ COSMO DREAM SEQUENCE ∞</small></div>';
  document.body.append(message);

  let running=false;

  function syncStar(){
    if(running) return;
    const open=panel && panel.classList.contains('open');
    star.classList.toggle('show',!!open);
  }

  if(panel) new MutationObserver(syncStar).observe(panel,{attributes:true,attributeFilter:['class']});
  setTimeout(syncStar,100);

  star.addEventListener('click',()=>{
    if(running) return;
    running=true;
    star.classList.remove('show');

    const r=star.getBoundingClientRect();
    const nova=document.createElement('div');
    nova.id='cosmo-v10-nova';
    nova.style.left=(r.left+r.width/2)+'px';
    nova.style.top=(r.top+r.height/2)+'px';
    document.body.append(nova);

    // Close menu and form galaxy.
    panel?.classList.remove('open');
    menuBtn?.classList.remove('open');

    setTimeout(()=>galaxy.classList.add('show'),180);

    // Keep the galaxy alive long enough to enjoy it.
    setTimeout(()=>galaxy.classList.add('hide'),5600);

    // Galaxy disappears, then dream words arrive.
    setTimeout(()=>{
      galaxy.classList.remove('show','hide');
      message.classList.add('show');
    },7250);

    setTimeout(()=>{
      message.classList.remove('show');
      running=false;
      nova.remove();
    },14000);
  });

  // Extra reliable click feedback for menu controls.
  document.addEventListener('click',e=>{
    const b=e.target.closest('.ctp-action,.cosmo-bar-btn,#cosmo-bar-orb');
    if(!b) return;
    b.animate([{transform:'scale(1)'},{transform:'scale(.94)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:300,easing:'ease-out'});
  });

  // Keep player removed if an older script tries to recreate it.
  new MutationObserver(removePlayer).observe(document.body,{childList:true,subtree:true});
})();
