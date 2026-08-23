
(()=>{
  // Final removal pass for the old song box.
  const removeOldMusicBoxes=()=>{
    document.querySelectorAll(
      '#cosmo-music-unified,#cosmo-unified-dock,.music-moving-box,.music-box,.floating-music,.moving-music,[id*="moving-music"],[class*="moving-music"],[class*="music-float"],[class*="floating-music"]'
    ).forEach(el=>el.remove());
  };
  removeOldMusicBoxes();
  new MutationObserver(removeOldMusicBoxes).observe(document.documentElement,{childList:true,subtree:true});

  // Upgrade menu content.
  const panel=document.getElementById('cosmo-top-panel');
  if(panel && !panel.querySelector('.cosmo-menu-readout')){
    const readout=document.createElement('div');
    readout.className='cosmo-menu-readout';
    readout.innerHTML='<span>CORE <strong>CONNECTED</strong></span><span class="scan"><i></i></span><span>V9.0</span>';
    panel.append(readout);
  }

  const star=document.getElementById('cosmo-digital-star');
  const overlay=document.getElementById('cosmo-galaxy-overlay');
  const core=document.getElementById('cosmo-galaxy-core');
  const menuBtn=document.getElementById('cosmo-top-menu-btn');
  const menu=document.getElementById('cosmo-top-panel');

  const finale=document.createElement('div');
  finale.id='cosmo-dream-finale';
  finale.innerHTML='<div class="dream-specks"></div><div class="dream-text">cosmo has no limits</div>';
  document.body.append(finale);

  const badge=document.createElement('div');
  badge.id='cosmo-star-sequence-badge';
  badge.textContent='SUPERNOVA EVENT • COSMIC FORMATION';
  document.body.append(badge);

  if(!star || !overlay) return;

  // Replace the previous click behavior with a timed cinematic sequence.
  const clone=star.cloneNode(true);
  star.replaceWith(clone);

  let running=false;
  clone.addEventListener('click',()=>{
    if(running) return;
    running=true;

    const r=clone.getBoundingClientRect();
    const nova=document.createElement('div');
    nova.className='supernova';
    nova.style.setProperty('--x',(r.left+r.width/2)+'px');
    nova.style.setProperty('--y',(r.top+r.height/2)+'px');
    document.body.append(nova);

    clone.classList.remove('visible');
    menu?.classList.remove('open');
    menuBtn?.classList.remove('open');

    badge.classList.add('show');

    // Explosion first, then galaxy forms dramatically.
    setTimeout(()=>{
      overlay.classList.remove('fade-out');
      overlay.classList.add('active');
      core?.animate(
        [{transform:'translate(-50%,-50%) scale(.04) rotate(-150deg)'},{transform:'translate(-50%,-50%) scale(1.35) rotate(15deg)'},{transform:'translate(-50%,-50%) scale(1) rotate(0deg)'}],
        {duration:1800,easing:'cubic-bezier(.15,.9,.2,1)'}
      );
    },170);

    // Keep galaxy visible for several seconds.
    setTimeout(()=>{
      overlay.classList.add('fade-out');
    },5200);

    // Then the dreamy message appears.
    setTimeout(()=>{
      overlay.classList.remove('active','fade-out');
      finale.classList.add('show');
    },6100);

    // Clean up and allow the menu/star sequence again later.
    setTimeout(()=>{
      finale.classList.remove('show');
      badge.classList.remove('show');
      running=false;
    },13200);

    setTimeout(()=>nova.remove(),1100);
  });

  // Menu buttons get a stronger click response.
  document.querySelectorAll('.ctp-action').forEach(btn=>{
    btn.addEventListener('click',()=>{
      btn.animate(
        [{scale:1},{scale:.93},{scale:1.03},{scale:1}],
        {duration:340,easing:'cubic-bezier(.2,.85,.2,1)'}
      );
    });
  });
})();
