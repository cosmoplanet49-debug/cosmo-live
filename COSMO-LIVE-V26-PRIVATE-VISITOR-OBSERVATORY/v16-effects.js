
(()=>{
  // Remove old overlays, docks and any old song box. V16 owns these systems.
  document.querySelectorAll('#cosmo-v15,#cosmo-v14-root,#cosmo-v13-root,#cosmo-v12-ui,#cosmo-command-bar,#cosmo-unified-dock,#cosmo-music-unified,#player,.player,.music-box,.floating-music,.moving-music,.song-box,.song-player,.music-player').forEach(x=>x.remove());

  const root=document.createElement('div'); root.id='cosmo-v16';
  root.innerHTML=`
  <button id="v16-menu">☰</button>
  <section id="v16-panel"><div class="v16-head">COSMO // ORBITAL CONTROL</div><div class="v16-sub">EFFECTS • DREAM • VOID • MEMORY</div><div class="v16-grid">
    <button class="v16-tile" id="v16-void-menu"><b>✦</b><span>Void Pulse</span></button>
    <button class="v16-tile" id="v16-shower-menu"><b>☄</b><span>Star Shower</span></button>
    <button class="v16-tile" id="v16-dream-menu"><b>☾</b><span>Cozy Dream</span></button>
    <button class="v16-tile" id="v16-home-menu"><b>⌂</b><span>Home</span></button>
  </div><div class="v16-foot"><span>CORE <i>● LIVE</i></span><span>V16</span></div></section>
  <button id="v16-star"><i class="v16-ray"></i><i class="v16-ray r2"></i><i class="v16-ray r3"></i><i class="v16-ray r4"></i><i class="v16-ring"></i><i class="v16-ring b"></i><i class="v16-core"></i></button>
  <div id="v16-void"><i class="v16-neb"></i></div><div id="v16-dream"></div><div id="v16-shower"></div>
  <div id="v16-galaxy"><div class="v16-gcore"><i class="v16-arm"></i><i class="v16-arm a2"></i><i class="v16-arm a3"></i><i class="v16-arm a4"></i><i class="v16-arm a5"></i><i class="v16-center"></i></div></div>
  <div id="v16-text"><div class="v16-words">cosmo has no limits</div></div>
  <nav id="v16-dock"><button class="v16-btn" id="v16-home">⌂ Home</button><button class="v16-btn" id="v16-void-btn">✦ Void Pulse</button><button class="v16-btn" id="v16-shower-btn">☄ Star Shower</button><button class="v16-btn" id="v16-dream-btn">☾ Cozy Dream</button><button class="v16-btn" id="v16-calm">♫ Calm Sound</button></nav>`;
  document.body.append(root);

  const menu=$('#v16-menu'), panel=$('#v16-panel'), star=$('#v16-star'), galaxy=$('#v16-galaxy'), text=$('#v16-text'), voidEl=$('#v16-void'), dream=$('#v16-dream'), shower=$('#v16-shower');
  function $(q){return document.querySelector(q)}
  let open=false,busy=false,voidOn=false,dreamOn=false,calmOn=false,ctx=null,master=null,calmNodes=[];

  function closeMenu(){open=false;panel.classList.remove('show');star.classList.remove('show');menu.classList.remove('open');menu.textContent='☰'}
  menu.onclick=()=>{if(busy)return;open=!open;panel.classList.toggle('show',open);star.classList.toggle('show',open);menu.classList.toggle('open',open);menu.textContent=open?'×':'☰'};

  // VOID PULSE: whole page overlay + generated star field.
  function buildVoid(){
    voidEl.querySelectorAll('.v16-vstar').forEach(x=>x.remove());
    for(let i=0;i<120;i++){const s=document.createElement('i');s.className='v16-vstar';s.style.left=Math.random()*100+'%';s.style.top=Math.random()*100+'%';s.style.animationDelay=(Math.random()*2.4)+'s';s.style.scale=.5+Math.random()*1.8;voidEl.append(s)}
  }
  function toggleVoid(){
    voidOn=!voidOn;voidEl.classList.toggle('show',voidOn);$('#v16-void-btn').classList.toggle('on',voidOn);if(voidOn)buildVoid();
  }
  $('#v16-void-btn').onclick=toggleVoid;$('#v16-void-menu').onclick=toggleVoid;

  // STAR SHOWER: waves of stars rather than one flat burst.
  function launchShower(){
    shower.innerHTML='';
    for(let i=0;i<70;i++){
      const s=document.createElement('i');s.className='v16-shoot';
      s.style.left=(35+Math.random()*90)+'vw';s.style.top=(-10+Math.random()*62)+'vh';
      s.style.setProperty('--w',(55+Math.random()*145)+'px');
      s.style.setProperty('--dur',(.75+Math.random()*1.25)+'s');
      s.style.setProperty('--delay',(Math.floor(i/7)*.23+Math.random()*.14)+'s');
      s.innerHTML='<i class="v16-headstar"></i>';shower.append(s);
    }
    setTimeout(()=>shower.innerHTML='',5200);
  }
  $('#v16-shower-btn').onclick=launchShower;$('#v16-shower-menu').onclick=launchShower;

  // Old cozy dream feeling: moon, drifting clouds, firefly-like particles.
  function cozy(){
    dreamOn=!dreamOn;dream.classList.toggle('show',dreamOn);$('#v16-dream-btn').classList.toggle('on',dreamOn);
    if(dreamOn){
      dream.innerHTML='<i class="v16-moon"></i><i class="v16-cloud" style="top:18%;animation-duration:22s"></i><i class="v16-cloud" style="top:54%;animation-duration:28s;animation-delay:-8s"></i>';
      for(let i=0;i<70;i++){let d=document.createElement('i');d.className='v16-dust';d.style.left=Math.random()*100+'%';d.style.bottom=(-10+Math.random()*40)+'%';d.style.setProperty('--dx',(-100+Math.random()*200)+'px');d.style.animationDelay=Math.random()*3+'s';dream.append(d)}
    }else dream.innerHTML='';
  }
  $('#v16-dream-btn').onclick=cozy;$('#v16-dream-menu').onclick=cozy;

  $('#v16-home').onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  $('#v16-home-menu').onclick=()=>{window.scrollTo({top:0,behavior:'smooth'});closeMenu()};

  // Calm background song: procedural, continuous, and controlled from HOME BAR.
  async function toggleCalm(){
    calmOn=!calmOn;const b=$('#v16-calm');b.classList.toggle('on',calmOn);
    if(!calmOn){calmNodes.forEach(n=>{try{n.stop?n.stop():n.disconnect()}catch(e){}});calmNodes=[];if(ctx){try{await ctx.close()}catch(e){}ctx=null}b.textContent='♫ Calm Sound';return}
    try{
      ctx=new (window.AudioContext||window.webkitAudioContext)();master=ctx.createGain();master.gain.value=.045;master.connect(ctx.destination);
      const freqs=[174.61,220,261.63,329.63,392];
      freqs.forEach((f,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),l=ctx.createOscillator(),lg=ctx.createGain();o.type=i<2?'sine':'triangle';o.frequency.value=f;g.gain.value=.075/(i+1);l.frequency.value=.04+i*.011;lg.gain.value=.018;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);o.start();l.start();calmNodes.push(o,l)});
      await ctx.resume();b.textContent='♫ Calm On';
    }catch(e){calmOn=false;b.classList.remove('on');b.textContent='♫ Tap Again'}
  }
  $('#v16-calm').onclick=toggleCalm;

  // Secret star -> supernova -> smoother galaxy -> better final text.
  star.onclick=()=>{
    if(busy)return;busy=true;const r=star.getBoundingClientRect(),n=document.createElement('div');n.id='v16-nova';n.style.left=(r.left+r.width/2)+'px';n.style.top=(r.top+r.height/2)+'px';document.body.append(n);closeMenu();
    setTimeout(()=>galaxy.classList.add('show'),200);
    setTimeout(()=>{galaxy.style.transition='opacity 2s ease,filter 2s ease';galaxy.style.opacity='0';galaxy.style.filter='blur(4px) brightness(1.45)'},8000);
    setTimeout(()=>{galaxy.classList.remove('show');galaxy.style.opacity='';galaxy.style.filter='';text.classList.add('show')},10000);
    setTimeout(()=>{text.classList.remove('show');n.remove();busy=false},17700);
  };
})();
