
(()=>{
  const backdrop=document.getElementById("cosmo-modal-backdrop");
  const close=document.getElementById("cosmo-modal-close");
  const title=document.getElementById("cosmo-modal-title");
  const text=document.getElementById("cosmo-modal-text");
  const meta=document.getElementById("cosmo-modal-meta");
  const icon=document.getElementById("cosmo-modal-icon");
  const kicker=document.getElementById("cosmo-modal-kicker");

  const panels={
    "COSMO ID":{
      icon:"◈", kicker:"COSMO IDENTITY // VERIFIED",
      title:"COSMO ID",
      text:"Welcome to the COSMO profile system. This space is your personal digital identity — your live presence, music, games, activity and the things that make your corner of the void yours.",
      meta:"STATUS: ONLINE // SIGNATURE: COSMIC VOID"
    },
    "SYSTEM ARCHIVE":{
      icon:"⌁", kicker:"ARCHIVE // MEMORY NODE",
      title:"COSMO ARCHIVE",
      text:"The COSMO Archive stores moments, favorite tracks, game activity and future additions to the website. Think of it as a growing digital record inside your own cosmic universe.",
      meta:"ARCHIVE STATUS: SYNCED // ACCESS: OWNER"
    },
    "LIVE SCAN":{
      icon:"◉", kicker:"LIVE SYSTEM // PRESENCE SCAN",
      title:"LIVE SCAN",
      text:"Scanning your connected services. Discord, Spotify and Roblox can feed live information into these profile cards when their connections are running.",
      meta:"SCAN COMPLETE // COSMO LIVE"
    }
  };

  function openPanel(key){
    const p=panels[key];
    if(!p)return;
    icon.textContent=p.icon;kicker.textContent=p.kicker;
    title.textContent=p.title;text.textContent=p.text;meta.textContent=p.meta;
    backdrop.classList.add("open");backdrop.setAttribute("aria-hidden","false");
  }
  function closePanel(){backdrop.classList.remove("open");backdrop.setAttribute("aria-hidden","true")}
  close?.addEventListener("click",closePanel);
  backdrop?.addEventListener("click",e=>{if(e.target===backdrop)closePanel});
  addEventListener("keydown",e=>{if(e.key==="Escape")closePanel()});

  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-cosmo-action]");
    if(!b)return;
    const key=b.dataset.cosmoAction;
    if(panels[key]){
      e.preventDefault();e.stopPropagation();
      openPanel(key);
    }
  },true);

  // Relaxing ambient sound, generated locally in the browser.
  // Browsers require user interaction before audio can start.
  const btn=document.getElementById("ambient-sound-toggle");
  const state=document.getElementById("ambient-state");
  let ctx=null, master=null, timer=null, playing=false;

  function note(freq, when, dur, gain){
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type="sine";o.frequency.setValueAtTime(freq,when);
    g.gain.setValueAtTime(0,when);
    g.gain.linearRampToValueAtTime(gain,when+1.5);
    g.gain.exponentialRampToValueAtTime(.001,when+dur);
    o.connect(g).connect(master);o.start(when);o.stop(when+dur+.1);
  }
  function startAmbient(){
    if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended")ctx.resume();
    master=ctx.createGain();master.gain.value=.14;master.connect(ctx.destination);
    const chord=[174.61,220,261.63,329.63];
    let step=0;
    const play=()=>{
      const t=ctx.currentTime;
      note(chord[step%chord.length],t,7,.035);
      note(chord[(step+2)%chord.length]/2,t+.6,6,.018);
      step++;
    };
    play();timer=setInterval(play,4200);
    playing=true;btn.classList.add("on");state.textContent="ON";
  }
  function stopAmbient(){
    clearInterval(timer);timer=null;
    if(master){master.gain.linearRampToValueAtTime(.001,ctx.currentTime+.35);setTimeout(()=>{try{master.disconnect()}catch{}},500)}
    playing=false;btn.classList.remove("on");state.textContent="OFF";
  }
  btn?.addEventListener("click",()=>playing?stopAmbient():startAmbient());
})();
