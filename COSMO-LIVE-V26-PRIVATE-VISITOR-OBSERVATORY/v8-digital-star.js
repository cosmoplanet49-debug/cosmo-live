
(()=>{
  const btn=document.createElement('button');
  btn.id='cosmo-digital-star';
  btn.setAttribute('aria-label','Activate digital star');
  btn.innerHTML='<span class="ray r1"></span><span class="ray r2"></span><span class="ray r3"></span><span class="ray r4"></span><span class="orbit"></span><span class="star-core"></span>';
  document.body.append(btn);

  const hint=document.createElement('div');
  hint.id='cosmo-galaxy-hint';
  hint.textContent='CLICK STAR • FORM GALAXY';
  document.body.append(hint);

  const overlay=document.createElement('div');
  overlay.id='cosmo-galaxy-overlay';
  overlay.innerHTML='<div id="cosmo-galaxy-core"><i class="galaxy-arm"></i><i class="galaxy-arm"></i><i class="galaxy-arm"></i><i class="galaxy-arm"></i><i class="galaxy-center"></i></div>';
  document.body.append(overlay);

  const menu=document.getElementById('cosmo-top-panel');
  const menuBtn=document.getElementById('cosmo-top-menu-btn');
  let galaxy=false, trailTimer=null;

  function updateVisibility(){
    const open=menu?.classList.contains('open');
    btn.classList.toggle('visible',!!open && !galaxy);
    hint.style.display=(open && !galaxy)?'block':'none';
  }

  // Observe menu state because V7 controls it.
  if(menu){
    new MutationObserver(updateVisibility).observe(menu,{attributes:true,attributeFilter:['class']});
  }
  menuBtn?.addEventListener('click',()=>setTimeout(updateVisibility,0));

  function makeTrail(){
    const r=btn.getBoundingClientRect();
    const p=document.createElement('i');
    p.className='cosmo-star-trail';
    p.style.left=(r.left+r.width/2+(Math.random()-.5)*14)+'px';
    p.style.top=(r.top+r.height/2+(Math.random()-.5)*14)+'px';
    document.body.append(p);
    setTimeout(()=>p.remove(),900);
  }

  btn.addEventListener('click',()=>{
    if(galaxy)return;
    galaxy=true;
    clearInterval(trailTimer);
    const r=btn.getBoundingClientRect();
    const nova=document.createElement('div');
    nova.className='supernova';
    nova.style.setProperty('--x',(r.left+r.width/2)+'px');
    nova.style.setProperty('--y',(r.top+r.height/2)+'px');
    document.body.append(nova);
    overlay.classList.add('active');
    btn.classList.remove('visible');
    hint.style.display='none';

    // Close menu after the star becomes the galaxy.
    menu?.classList.remove('open');
    menuBtn?.classList.remove('open');

    // Allow click anywhere on galaxy to collapse it back into a star.
    setTimeout(()=>nova.remove(),1000);
  });

  overlay.addEventListener('click',()=>{
    if(!galaxy)return;
    galaxy=false;
    overlay.classList.remove('active');
    setTimeout(updateVisibility,300);
  });

  // When star is visible, leave tiny digital particles as it drifts.
  setInterval(()=>{
    if(btn.classList.contains('visible')&&!galaxy&&Math.random()>.35)makeTrail();
  },260);

  updateVisibility();

  // Extra V8: subtle click pulse on all menu actions.
  document.addEventListener('click',e=>{
    const b=e.target.closest('.ctp-action,.cosmo-bar-btn,#cosmo-bar-orb');
    if(!b)return;
    b.animate([{transform:'scale(1)'},{transform:'scale(.91)'},{transform:'scale(1.04)'},{transform:'scale(1)'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'});
  });
})();
