
(()=> {
  // V12 is intentionally independent: no old IDs, no dependency on earlier scripts.
  document.querySelectorAll('#player,.player,.music-box,.floating-music,.moving-music,#cosmo-music-unified,#cosmo-unified-dock,[class*="music-float"],[class*="moving-music"]').forEach(x=>x.remove());

  const ui=document.createElement('div');ui.id='cosmo-v12-ui';
  ui.innerHTML=`
    <button id="cosmo-v12-menu" aria-label="Open COSMO menu">☰</button>
    <aside id="cosmo-v12-panel">
      <div class="v12-title">COSMO // SYSTEM NAVIGATION</div>
      <div class="v12-grid">
        <button class="v12-action" data-go="top"><b>⌂</b><span>Home</span></button>
        <button class="v12-action" data-go="personal"><b>◈</b><span>Personal</span></button>
        <button class="v12-action" data-go="memory"><b>⌁</b><span>Void Memory</span></button>
        <button class="v12-action" data-go="archive"><b>▣</b><span>Archive</span></button>
        <button class="v12-action" id="v12-void"><b>✦</b><span>Void Pulse</span></button>
        <button class="v12-action" id="v12-stars"><b>☄</b><span>Star Shower</span></button>
      </div>
      <div class="v12-readout"><span>CORE: CONNECTED</span><span>V12.0</span></div>
    </aside>
    <button id="cosmo-v12-star" aria-label="Create galaxy"><span class="v12-ray"></span><span class="v12-ray r2"></span><span class="v12-ray r3"></span><span class="v12-ray r4"></span><span class="v12-orbit"></span><span class="v12-core"></span></button>
    <div id="cosmo-v12-galaxy"><div class="v12-gcore"><i class="v12-arm"></i><i class="v12-arm a2"></i><i class="v12-arm a3"></i><i class="v12-arm a4"></i><i class="v12-center"></i></div></div>
    <div id="cosmo-v12-message"><div class="v12-words">cosmo has no limits</div></div>
    <button id="cosmo-v12-sound" title="Calm sound">♫</button>
    <nav id="cosmo-v12-bar">
      <button class="v12-bar-btn" data-effect="void">✦ Void</button>
      <button class="v12-bar-btn" data-effect="stars">☄ Stars</button>
      <button class="v12-bar-btn" data-effect="dream">☾ Dream</button>
      <button class="v12-bar-btn" data-effect="home">⌂ Home</button>
    </nav>`;
  document.body.append(ui);

  const menu=document.querySelector('#cosmo-v12-menu'), panel=document.querySelector('#cosmo-v12-panel'), star=document.querySelector('#cosmo-v12-star'), galaxy=document.querySelector('#cosmo-v12-galaxy'), message=document.querySelector('#cosmo-v12-message');
  let open=false, running=false, voidOn=false, starsOn=false;

  menu.onclick=()=>{open=!open;menu.classList.toggle('open',open);panel.classList.toggle('show',open);star.classList.toggle('show',open&&!running);};

  function starShower(){
    starsOn=!starsOn;
    document.querySelectorAll('.v12-shoot').forEach(x=>x.remove());
    if(!starsOn)return;
    for(let i=0;i<32;i++){
      const s=document.createElement('i');s.className='v12-shoot';
      s.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${-20+Math.random()*60}vh;width:${20+Math.random()*80}px;height:2px;background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 10px #fff;transform:rotate(-35deg);z-index:999998;pointer-events:none;animation:v12shoot ${1+Math.random()*1.5}s ease-out ${Math.random()*2}s forwards`;
      document.body.append(s);setTimeout(()=>s.remove(),4000);
    }
  }
  const style=document.createElement('style');style.textContent='@keyframes v12shoot{from{translate:0 0;opacity:0}15%{opacity:1}to{translate:-35vw 60vh;opacity:0}}';document.head.append(style);

  function voidPulse(){
    voidOn=!voidOn;
    document.body.style.transition='background 1s ease, filter 1s ease';
    document.body.style.background=voidOn?'radial-gradient(circle at center,#26135c,#06101e 55%,#02050c)':'';
  }

  document.querySelector('#v12-void').onclick=voidPulse;
  document.querySelector('#v12-stars').onclick=starShower;
  document.querySelectorAll('.v12-bar-btn').forEach(b=>b.onclick=()=>{
    b.classList.toggle('on');
    const e=b.dataset.effect;
    if(e==='void')voidPulse();
    if(e==='stars')starShower();
    if(e==='home')window.scrollTo({top:0,behavior:'smooth'});
    if(e==='dream'){message.classList.add('show');setTimeout(()=>message.classList.remove('show'),5000);}
  });

  document.querySelectorAll('.v12-action[data-go]').forEach(b=>b.onclick=()=>{
    const key=b.dataset.go;
    const textMap={personal:'personal',memory:'void memory',archive:'archive'};
    if(key==='top')window.scrollTo({top:0,behavior:'smooth'});
    else {
      const target=[...document.querySelectorAll('section,div')].find(x=>(x.innerText||'').toLowerCase().includes(textMap[key]));
      target?.scrollIntoView({behavior:'smooth',block:'start'});
    }
  });

  star.onclick=()=>{
    if(running)return;running=true;open=false;panel.classList.remove('show');star.classList.remove('show');
    galaxy.classList.add('show');
    setTimeout(()=>{galaxy.style.transition='opacity 1.5s ease';galaxy.style.opacity='0';},6200);
    setTimeout(()=>{galaxy.classList.remove('show');galaxy.style.opacity='';message.classList.add('show');},7800);
    setTimeout(()=>{message.classList.remove('show');running=false;},14000);
  };

  // WebAudio ambient sound, starts only after user click as required by browsers.
  let ctx, master, oscillators=[], soundOn=false;
  document.querySelector('#cosmo-v12-sound').onclick=async e=>{
    soundOn=!soundOn;e.currentTarget.classList.toggle('on',soundOn);
    if(soundOn){
      ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.028;master.connect(ctx.destination);
      [174,220,261.63,329.63].forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f;g.gain.value=.12/(i+1);o.connect(g);g.connect(master);o.start();oscillators.push(o);});
      await ctx.resume();
    }else{
      oscillators.forEach(o=>{try{o.stop()}catch(_){}});oscillators=[];ctx?.close();ctx=null;
    }
  };
})();
