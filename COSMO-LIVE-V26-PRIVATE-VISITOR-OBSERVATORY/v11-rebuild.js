
(()=>{
  // Remove old floating player boxes once and keep them gone.
  const killOldMusic=()=>document.querySelectorAll('.player,#player,#cosmo-music-unified,#cosmo-unified-dock,.music-box,.floating-music,.moving-music,[class*="music-float"],[class*="moving-music"]').forEach(x=>x.remove());
  killOldMusic();

  // --- Ambient sound: generated locally with Web Audio, so there is no broken external audio URL.
  let audioCtx=null, ambientGain=null, ambientOn=false, nodes=[];
  const toggle=document.createElement('button');
  toggle.id='cosmo-ambient-toggle'; toggle.title='Toggle calm ambient sound'; toggle.textContent='♫';
  const label=document.createElement('div'); label.id='cosmo-ambient-label'; label.textContent='CALM SOUND • OFF';
  document.body.append(toggle,label);

  function startAmbient(){
    audioCtx=new (window.AudioContext||window.webkitAudioContext)();
    const master=audioCtx.createGain(); master.gain.value=0.035; master.connect(audioCtx.destination);
    ambientGain=master;
    const freqs=[174,220,261.63,329.63];
    freqs.forEach((f,i)=>{
      const o=audioCtx.createOscillator(), g=audioCtx.createGain(), lfo=audioCtx.createOscillator(), lg=audioCtx.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.value=.18/(i+1);
      lfo.frequency.value=.035+i*.012;lg.gain.value=.08;
      lfo.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);
      o.start();lfo.start();nodes.push(o,g,lfo,lg);
    });
    // gentle bell-like shimmer
    setInterval(()=>{ if(!ambientOn||!audioCtx)return; const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type='sine';o.frequency.value=660+Math.random()*240;g.gain.setValueAtTime(.0001,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.025,audioCtx.currentTime+.08);g.gain.exponentialRampToValueAtTime(.0001,audioCtx.currentTime+1.8);o.connect(g);g.connect(master);o.start();o.stop(audioCtx.currentTime+1.9); },4200);
  }
  function stopAmbient(){nodes.forEach(n=>{try{n.stop&&n.stop();n.disconnect&&n.disconnect()}catch(e){}});nodes=[];audioCtx?.close();audioCtx=null}
  toggle.onclick=async()=>{
    ambientOn=!ambientOn;
    if(ambientOn){ if(!audioCtx)startAmbient(); await audioCtx.resume(); toggle.classList.add('on');label.textContent='CALM SOUND • ON'; }
    else{ stopAmbient();toggle.classList.remove('on');label.textContent='CALM SOUND • OFF'; }
  };

  // --- Rebuild command bar behavior.
  const bar=document.getElementById('cosmo-command-bar');
  if(bar){
    const buttons=[...bar.querySelectorAll('button,.cosmo-bar-btn,#cosmo-bar-orb')];
    buttons.forEach((b,i)=>{
      b.onclick=(e)=>{
        e.preventDefault();e.stopPropagation();
        b.classList.toggle('cosmo-command-active');
        const effect=b.dataset.ue || b.dataset.effect || b.getAttribute('aria-label') || b.textContent.trim().slice(0,12);
        // Trigger known site controls when available.
        if((effect+'').toLowerCase().includes('void')) document.querySelector('[data-ue="void"]')?.click();
        if((effect+'').toLowerCase().includes('star')) document.querySelector('[data-ue="stars"]')?.click();
        b.animate([{scale:1},{scale:.92},{scale:1.05},{scale:1}],{duration:380,easing:'cubic-bezier(.2,.9,.2,1)'});
      };
    });
  }

  // --- Replace old Page 5 / COSMO MODULES with COSMO EXPLORATION.
  const all=[...document.querySelectorAll('section,main > div')];
  const old=all.find(el=>/cosmo\s*modules/i.test(el.innerText||''));
  const section=document.createElement('section');
  section.id='cosmo-exploration';
  section.innerHTML=`
    <div class="ceyebrow">05 // COSMO EXPLORATION</div>
    <h2>Beyond the known.</h2>
    <p class="lead">A new space for interactive discoveries. Instead of a static COSMO MODULES page, this page becomes a living exploration system.</p>
    <div class="cosmo-explore-grid">
      <article class="cosmo-explore-card" data-explore="1"><span class="num">01 / SIGNAL</span><div class="big">◌</div><h3>Deep Signal</h3><p>Tap to mark this discovery node and reveal it as part of your COSMO journey.</p></article>
      <article class="cosmo-explore-card" data-explore="2"><span class="num">02 / DREAM</span><div class="big">☾</div><h3>Dream Archive</h3><p>A quiet corner for future memories, ideas and personal discoveries.</p></article>
      <article class="cosmo-explore-card" data-explore="3"><span class="num">03 / INFINITE</span><div class="big">∞</div><h3>No Limits</h3><p>The philosophy behind COSMO: the system is always open to another upgrade.</p></article>
    </div>`;
  if(old){ old.replaceWith(section); }
  else{ document.body.append(section); }

  section.querySelectorAll('.cosmo-explore-card').forEach(c=>c.onclick=()=>c.classList.toggle('active'));

  // Smooth scroll behavior for navigation links.
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{
    const target=document.querySelector(a.getAttribute('href'));if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});}
  }));
})();
