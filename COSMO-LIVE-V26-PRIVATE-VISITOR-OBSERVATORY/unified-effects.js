
(()=>{
  // Remove old visual effect controls, then create one unified dock.
  ['cosmo-special-button','cosmo-specials'].forEach(id=>document.getElementById(id)?.remove());

  const oldAmbient=[...document.querySelectorAll('button')].find(b=>/AMBIENT/.test(b.textContent||''));
  const dock=document.createElement('div');dock.id='cosmo-unified-dock';
  const music=document.createElement('button');music.id='cosmo-music-unified';music.textContent='♫ AMBIENT: OFF';
  const effects=document.createElement('button');effects.id='cosmo-effects-unified';effects.textContent='✦ EFFECTS';
  const menu=document.createElement('div');menu.id='cosmo-effects-menu';
  menu.innerHTML='<div class="effects-title">✦ COSMO SPECIAL EFFECTS</div><button data-ue="void">🌌 VOID PULSE</button><button data-ue="dream">☾ COZY DREAM</button><button data-ue="stars">✦ STAR SHOWER</button><button data-ue="calm">◌ CALM GLOW</button><button data-ue="normal">⌁ NORMAL MODE</button>';
  dock.append(music,effects,menu);document.body.append(dock);

  // Reuse existing ambient music when possible.
  let ambientOn=false;
  music.onclick=()=>{
    if(oldAmbient){oldAmbient.click();ambientOn=/ON/.test(oldAmbient.textContent||'');music.textContent='♫ AMBIENT: '+(ambientOn?'ON':'OFF');}
    else music.textContent='♫ AMBIENT';
  };
  effects.onclick=()=>menu.classList.toggle('open');

  // Global stars
  const starField=document.createElement('div');starField.id='cosmo-global-stars';
  for(let i=0;i<125;i++){const p=document.createElement('i');p.style.left=Math.random()*100+'%';p.style.top=Math.random()*105+'%';p.style.setProperty('--d',(1.8+Math.random()*5)+'s');p.style.setProperty('--x',(-30+Math.random()*60)+'px');starField.append(p)}
  document.body.prepend(starField);

  // Cozy dream layer.
  const dream=document.createElement('div');dream.id='cosmo-cozy-dream';
  const moon=document.createElement('i');moon.className='cozy-moon';dream.append(moon);
  for(let i=0;i<6;i++){const c=document.createElement('i');c.className='cozy-cloud';c.style.left=(-10+i*19)+'%';c.style.top=(18+(i%3)*24)+'%';c.style.setProperty('--d',(7+i*2)+'s');c.style.setProperty('--x',(35+i*12)+'px');dream.append(c)}
  for(let i=0;i<80;i++){const st=document.createElement('i');st.className='cozy-star';st.style.left=Math.random()*100+'%';st.style.top=Math.random()*100+'%';st.style.setProperty('--d',(1.7+Math.random()*3.4)+'s');dream.append(st)}
  document.body.append(dream);
  const note=document.createElement('div');note.id='cosmo-dream-note';note.textContent='☾ COZY DREAM — SOFT NIGHT MODE';document.body.append(note);

  // A gentle synthesized lullaby/chime loop. User activation starts audio.
  let ctx=null,master=null,dreamTimer=null,dreamPlaying=false;
  function dreamTone(freq,when,dur=.75,vol=.018){
    const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=freq;
    g.gain.setValueAtTime(.0001,when);g.gain.linearRampToValueAtTime(vol,when+.06);g.gain.exponentialRampToValueAtTime(.0001,when+dur);
    o.connect(g).connect(master);o.start(when);o.stop(when+dur+.05);
  }
  function startDreamMusic(){
    if(dreamPlaying)return;
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume();
    master=ctx.createGain();master.gain.value=.8;master.connect(ctx.destination);
    dreamPlaying=true;
    const play=()=>{
      if(!dreamPlaying)return;
      const t=ctx.currentTime+.05;
      [261.63,329.63,392,523.25,392,329.63].forEach((f,i)=>dreamTone(f,t+i*.52,.85,i===3?.014:.018));
      dreamTimer=setTimeout(play,3600);
    };play();
  }
  function stopDreamMusic(){dreamPlaying=false;clearTimeout(dreamTimer);try{master?.disconnect()}catch{}}

  function softPop(){
    try{const A=window.AudioContext||window.webkitAudioContext,c=new A(),o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(430,c.currentTime);o.frequency.exponentialRampToValueAtTime(620,c.currentTime+.12);g.gain.setValueAtTime(.0001,c.currentTime);g.gain.exponentialRampToValueAtTime(.03,c.currentTime+.015);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+.18);o.connect(g).connect(c.destination);o.start();o.stop(c.currentTime+.2);setTimeout(()=>c.close(),300)}catch(e){}
  }

  function clearDream(){dream.classList.remove('on');note.classList.remove('on');document.body.classList.remove('cosmo-dream','cosmo-dream-v2');stopDreamMusic()}
  function toggleDream(){
    const on=!dream.classList.contains('on');
    if(on){dream.classList.add('on');note.classList.add('on');document.body.classList.remove('cosmo-dream','cosmo-dream-v2');startDreamMusic();softPop()}
    else clearDream();
  }

  menu.addEventListener('click',e=>{
    const b=e.target.closest('[data-ue]');if(!b)return;
    const a=b.dataset.ue;softPop();
    if(a==='void'){document.body.classList.toggle('cosmo-global-void');}
    if(a==='dream')toggleDream();
    if(a==='stars'){document.body.classList.toggle('cosmo-global-void');starField.animate([{opacity:.2},{opacity:1},{opacity:.2}],{duration:1200});}
    if(a==='calm'){document.body.classList.toggle('cosmo-calm-glow');document.body.style.setProperty('--calm','1');}
    if(a==='normal'){document.body.classList.remove('cosmo-global-void','cosmo-calm-glow');clearDream();}
  });

  // Redirect legacy Dream / Void buttons anywhere on the site to the new unified effects.
  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-p23],[data-action],[data-cosmo-special]');
    if(!el)return;
    const txt=(el.dataset.p23||el.dataset.action||el.dataset.cosmoSpecial||'').toLowerCase();
    if(txt==='dream'){e.preventDefault();e.stopPropagation();toggleDream()}
    if(txt==='void'||txt==='stars'){e.preventDefault();e.stopPropagation();document.body.classList.toggle('cosmo-global-void')}
  },true);

  // Extra click sound for unified controls.
  dock.addEventListener('pointerdown',e=>{if(e.target.closest('button'))softPop()});
})();
