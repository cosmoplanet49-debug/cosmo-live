
(()=>{
  // Remove legacy duplicate bars and overlays after page load.
  const removeLegacy=()=>document.querySelectorAll(
    '#cosmo-command-bar,#cosmo-unified-dock,#cosmo-music-unified,#player,.player,.music-box,.floating-music,.moving-music,[class*="music-float"],[class*="moving-music"],#cosmo-v12-ui'
  ).forEach(x=>x.remove());
  removeLegacy();

  const root=document.createElement('div');
  root.id='cosmo-v13-root';
  root.innerHTML=`
    <button id="v13-menu-btn">☰</button>
    <section id="v13-panel">
      <div class="v13-head">COSMO // CONTROL CENTER</div>
      <div class="v13-sub">NAVIGATION • EFFECTS • SYSTEM</div>
      <div class="v13-grid">
        <button class="v13-action" data-nav="home"><span class="icon">⌂</span><span class="label">Home</span></button>
        <button class="v13-action" data-nav="personal"><span class="icon">◈</span><span class="label">Personal</span></button>
        <button class="v13-action" data-nav="memory"><span class="icon">⌁</span><span class="label">Void Memory</span></button>
        <button class="v13-action" data-nav="archive"><span class="icon">▣</span><span class="label">Archive</span></button>
        <button class="v13-action" id="v13-menu-void"><span class="icon">✦</span><span class="label">Void Pulse</span></button>
        <button class="v13-action" id="v13-menu-stars"><span class="icon">☄</span><span class="label">Star Shower</span></button>
      </div>
      <div class="v13-status"><span>CORE: <b>CONNECTED</b></span><span>V13.0</span></div>
    </section>
    <button id="v13-star" aria-label="Create galaxy"><span class="v13-ray"></span><span class="v13-ray rr2"></span><span class="v13-ray rr3"></span><span class="v13-ray rr4"></span><span class="v13-ring"></span><span class="v13-core"></span></button>
    <div id="v13-galaxy"><div class="v13-gcore"><i class="v13-arm"></i><i class="v13-arm v13-a2"></i><i class="v13-arm v13-a3"></i><i class="v13-arm v13-a4"></i><i class="v13-center"></i></div></div>
    <div id="v13-message"><div class="v13-words">cosmo has no limits<small>∞ DREAM BEYOND THE KNOWN ∞</small></div></div>
    <nav id="v13-bar">
      <button class="v13-bar-btn" id="v13-void">✦<br>Void</button>
      <button class="v13-bar-btn" id="v13-stars">☄<br>Stars</button>
      <button class="v13-bar-btn" id="v13-dream">☾<br>Dream</button>
      <button class="v13-bar-btn" id="v13-home">⌂<br>Home</button>
      <button class="v13-bar-btn" id="v13-sound">♫<small>CALM</small></button>
    </nav>`;
  document.body.append(root);

  const menuBtn=document.getElementById('v13-menu-btn');
  const panel=document.getElementById('v13-panel');
  const star=document.getElementById('v13-star');
  const galaxy=document.getElementById('v13-galaxy');
  const message=document.getElementById('v13-message');
  let menuOpen=false, sequence=false, voidOn=false, starTimer=null;

  function toggleMenu(){
    if(sequence)return;
    menuOpen=!menuOpen;
    menuBtn.classList.toggle('open',menuOpen);
    menuBtn.textContent=menuOpen?'×':'☰';
    panel.classList.toggle('show',menuOpen);
    star.classList.toggle('show',menuOpen);
  }
  menuBtn.addEventListener('click',toggleMenu);

  function setVoid(){
    voidOn=!voidOn;
    document.documentElement.style.transition='filter .8s ease, background .8s ease';
    if(voidOn){
      document.body.style.background='radial-gradient(circle at 50% 40%,#32156f 0%,#0a1730 46%,#02050d 100%)';
      document.getElementById('v13-void').classList.add('on');
    } else {
      document.body.style.background='';
      document.getElementById('v13-void').classList.remove('on');
    }
  }

  function shower(){
    clearInterval(starTimer);
    let n=0;
    starTimer=setInterval(()=>{
      const s=document.createElement('i');
      s.style.cssText=`position:fixed;left:${Math.random()*100}vw;top:${Math.random()*45}vh;width:${45+Math.random()*95}px;height:2px;z-index:2147480400;pointer-events:none;background:linear-gradient(90deg,transparent,#fff,transparent);box-shadow:0 0 12px #fff;transform:rotate(-35deg);animation:v13shoot 1.4s ease-out forwards`;
      document.body.append(s);setTimeout(()=>s.remove(),1500);
      if(++n>28){clearInterval(starTimer);starTimer=null;}
    },120);
  }
  const dyn=document.createElement('style');dyn.textContent='@keyframes v13shoot{from{translate:0 0;opacity:0}15%{opacity:1}to{translate:-38vw 62vh;opacity:0}}';document.head.append(dyn);

  document.getElementById('v13-void').onclick=setVoid;
  document.getElementById('v13-menu-void').onclick=setVoid;
  document.getElementById('v13-stars').onclick=shower;
  document.getElementById('v13-menu-stars').onclick=shower;
  document.getElementById('v13-dream').onclick=()=>{message.classList.add('show');setTimeout(()=>message.classList.remove('show'),6800);};
  document.getElementById('v13-home').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});

  document.querySelectorAll('.v13-action[data-nav]').forEach(btn=>btn.onclick=()=>{
    const k=btn.dataset.nav;
    if(k==='home'){window.scrollTo({top:0,behavior:'smooth'});return;}
    const words={personal:'personal',memory:'void memory',archive:'archive'}[k];
    const target=[...document.querySelectorAll('section,article,main>div')].find(el=>(el.innerText||'').toLowerCase().includes(words));
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'});
  });

  star.onclick=()=>{
    if(sequence)return;
    sequence=true;
    menuOpen=false;panel.classList.remove('show');menuBtn.classList.remove('open');menuBtn.textContent='☰';star.classList.remove('show');
    const r=star.getBoundingClientRect(), nova=document.createElement('div');
    nova.id='v13-nova';nova.style.left=(r.left+r.width/2)+'px';nova.style.top=(r.top+r.height/2)+'px';document.body.append(nova);
    setTimeout(()=>galaxy.classList.add('show'),180);
    // Galaxy remains visible for 6.5 seconds, then fades, then text appears.
    setTimeout(()=>{galaxy.style.transition='opacity 1.7s ease,filter 1.7s ease';galaxy.style.opacity='0';galaxy.style.filter='blur(4px) brightness(1.45)'},6700);
    setTimeout(()=>{galaxy.classList.remove('show');galaxy.style.opacity='';galaxy.style.filter='';message.classList.add('show');},8500);
    setTimeout(()=>{message.classList.remove('show');sequence=false;nova.remove();},15500);
  };

  // Calm ambient sound with explicit user-gesture start.
  let ctx=null, master=null, oscs=[], sound=false;
  const soundBtn=document.getElementById('v13-sound');
  soundBtn.onclick=async()=>{
    sound=!sound;soundBtn.classList.toggle('on',sound);
    if(sound){
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        master=ctx.createGain();master.gain.value=.035;master.connect(ctx.destination);
        [174.61,220,261.63,329.63].forEach((f,i)=>{
          const o=ctx.createOscillator(),g=ctx.createGain();
          o.type='sine';o.frequency.value=f;g.gain.value=.16/(i+1);
          o.connect(g);g.connect(master);o.start();oscs.push(o);
        });
        await ctx.resume();
        soundBtn.innerHTML='♫<small>ON</small>';
      }catch(e){sound=false;soundBtn.classList.remove('on');soundBtn.innerHTML='♫<small>ERROR</small>';}
    }else{
      oscs.forEach(o=>{try{o.stop()}catch(e){}});oscs=[];if(ctx){ctx.close();ctx=null;}
      soundBtn.innerHTML='♫<small>CALM</small>';
    }
  };
})();
