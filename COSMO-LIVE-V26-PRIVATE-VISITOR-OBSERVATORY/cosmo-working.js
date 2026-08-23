
(()=>{
  // Inject stronger card styling even if an older CSS file is cached.
  const extra=document.createElement("link");
  extra.rel="stylesheet"; extra.href="cosmo-working.css?fix=2";
  document.head.append(extra);

  // ---------- SMALL COSMO PANELS ----------
  const backdrop=document.getElementById("cosmo-modal-backdrop");
  const close=document.getElementById("cosmo-modal-close");
  const title=document.getElementById("cosmo-modal-title");
  const text=document.getElementById("cosmo-modal-text");
  const meta=document.getElementById("cosmo-modal-meta");
  const icon=document.getElementById("cosmo-modal-icon");
  const kicker=document.getElementById("cosmo-modal-kicker");

  const panels={
    "COSMO ID":{
      icon:"◈",
      kicker:"PERSONAL FILE // COSMO SYSTEM",
      title:"COSMO ID",
      text:"COSMO is the core identity of this website: a personal cosmic profile connecting live presence, music, games, memories and the things happening around you in one place.",
      meta:"NAME: COSMO  //  MARK: CS  //  ORIGIN: COSMIC VOID"
    },
    "SYSTEM ARCHIVE":{
      icon:"⌁",
      kicker:"MEMORY NODE // COSMO ARCHIVE",
      title:"COSMO ARCHIVE",
      text:"This is the memory side of COSMO. The archive is where future logs, favorite songs, gaming moments, status changes and important website events can be collected.",
      meta:"ARCHIVE: ONLINE  //  MODE: PERSONAL  //  ACCESS: OWNER"
    },
    "LIVE SCAN":{
      icon:"◉",
      kicker:"REAL-TIME NODE // PRESENCE SCAN",
      title:"LIVE SCAN",
      text:"COSMO checks the services connected to the live system. Discord can provide presence, Spotify can provide the current track, and Roblox can provide public profile information.",
      meta:"DISCORD + SPOTIFY + ROBLOX // SCAN READY"
    }
  };

  function openPanel(name){
    const p=panels[name];
    if(!p || !backdrop) return;
    if(icon) icon.textContent=p.icon;
    if(kicker) kicker.textContent=p.kicker;
    if(title) title.textContent=p.title;
    if(text) text.textContent=p.text;
    if(meta) meta.textContent=p.meta;
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden","false");
  }
  function closePanel(){
    if(!backdrop)return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden","true");
  }

  document.getElementById("cosmo-id-btn")?.addEventListener("click",e=>{
    e.preventDefault();e.stopPropagation();openPanel("COSMO ID");
  });
  document.getElementById("archive-btn")?.addEventListener("click",e=>{
    e.preventDefault();e.stopPropagation();openPanel("SYSTEM ARCHIVE");
  });
  document.getElementById("live-scan-btn")?.addEventListener("click",e=>{
    e.preventDefault();e.stopPropagation();openPanel("LIVE SCAN");
  });
  close?.addEventListener("click",closePanel);
  backdrop?.addEventListener("click",e=>{if(e.target===backdrop)closePanel()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closePanel()});

  // ---------- RELAXING BACKGROUND MUSIC ----------
  // Uses Web Audio. A click is required by browser security, then it loops.
  const btn=document.getElementById("ambient-sound-toggle");
  const state=document.getElementById("ambient-state");
  let ctx, master, loopTimer, on=false, voices=[];

  function makeTone(freq, when, duration, level, type="sine"){
    const osc=ctx.createOscillator();
    const gain=ctx.createGain();
    osc.type=type;
    osc.frequency.setValueAtTime(freq,when);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40,freq*.995),when+duration);
    gain.gain.setValueAtTime(0.0001,when);
    gain.gain.linearRampToValueAtTime(level,when+0.8);
    gain.gain.exponentialRampToValueAtTime(0.0001,when+duration);
    osc.connect(gain).connect(master);
    osc.start(when);osc.stop(when+duration+0.05);
    voices.push(osc);
  }

  function playAmbientCycle(){
    if(!on || !ctx)return;
    const t=ctx.currentTime+0.05;
    // Slow relaxing ambient chord: D minor 9-ish, low and warm.
    makeTone(146.83,t,10,0.055,"sine");
    makeTone(220.00,t+0.2,9.6,0.035,"sine");
    makeTone(293.66,t+0.45,9.2,0.028,"triangle");
    makeTone(329.63,t+0.7,8.8,0.018,"sine");
    // occasional high shimmer
    makeTone(587.33,t+3.2,4.2,0.009,"sine");
  }

  async function startAmbient(){
    try{
      ctx ||= new (window.AudioContext||window.webkitAudioContext)();
      if(ctx.state==="suspended") await ctx.resume();
      master=ctx.createGain();
      master.gain.value=0.65;
      master.connect(ctx.destination);
      on=true;
      playAmbientCycle();
      loopTimer=setInterval(playAmbientCycle,9000);
      btn?.classList.add("on");
      if(state)state.textContent="ON";
      if(btn)btn.title="Click to turn relaxing background music off";
    }catch(err){
      console.error("Ambient audio could not start",err);
      if(state)state.textContent="BLOCKED";
    }
  }

  function stopAmbient(){
    on=false;
    clearInterval(loopTimer);
    if(master && ctx){
      try{
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value,ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.0001,ctx.currentTime+0.25);
        setTimeout(()=>{try{master.disconnect()}catch{}},350);
      }catch{}
    }
    voices=[];
    btn?.classList.remove("on");
    if(state)state.textContent="OFF";
    if(btn)btn.title="Click to start relaxing background music";
  }

  btn?.addEventListener("click",e=>{
    e.preventDefault();e.stopPropagation();
    on?stopAmbient():startAmbient();
  });

  // Make the first button press on the page able to initialize audio context.
  document.addEventListener("pointerdown",()=>{
    if(!ctx){
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
      }catch{}
    }
  },{once:true});
})();
