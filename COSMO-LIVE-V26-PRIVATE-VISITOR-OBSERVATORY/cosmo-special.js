
(()=>{
  // Load final styling even when old CSS is cached.
  const link=document.createElement("link");
  link.rel="stylesheet";link.href="cosmo-special.css?v=3";document.head.append(link);

  // ---------- CONTINUOUS AMBIENT MUSIC ----------
  const btn=document.getElementById("ambient-sound-toggle");
  const state=document.getElementById("ambient-state");
  let ctx, master, timer, isPlaying=false, noiseSource;

  const makeNoiseBuffer=(context)=>{
    const buffer=context.createBuffer(1,context.sampleRate*3,context.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*0.15;
    return buffer;
  };

  async function startMusic(){
    if(isPlaying)return;
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended") await ctx.resume();

    master=ctx.createGain(); master.gain.value=.12; master.connect(ctx.destination);

    // Soft continuous air pad.
    const noise=ctx.createBufferSource();
    noise.buffer=makeNoiseBuffer(ctx); noise.loop=true;
    const filter=ctx.createBiquadFilter(); filter.type="lowpass";filter.frequency.value=500;
    const ng=ctx.createGain();ng.gain.value=.03;
    noise.connect(filter).connect(ng).connect(master);noise.start();
    noiseSource=noise;

    const cycle=()=>{
      if(!isPlaying)return;
      const t=ctx.currentTime;
      const tones=[
        [146.83,.040,"sine"], [220,.026,"sine"], [293.66,.018,"triangle"],
        [174.61,.022,"sine"], [261.63,.016,"sine"]
      ];
      tones.forEach(([f,g,type],idx)=>{
        const osc=ctx.createOscillator(), gain=ctx.createGain();
        osc.type=type;osc.frequency.setValueAtTime(f,t+idx*.16);
        gain.gain.setValueAtTime(.0001,t+idx*.16);
        gain.gain.linearRampToValueAtTime(g,t+1.5+idx*.1);
        gain.gain.exponentialRampToValueAtTime(.0001,t+13);
        osc.connect(gain).connect(master);
        osc.start(t+idx*.16);osc.stop(t+13.1);
      });
      // soft bell
      const bell=ctx.createOscillator(), bg=ctx.createGain();
      bell.type="sine";bell.frequency.value=587.33;
      bg.gain.setValueAtTime(.0001,t+5);
      bg.gain.linearRampToValueAtTime(.008,t+5.8);
      bg.gain.exponentialRampToValueAtTime(.0001,t+11);
      bell.connect(bg).connect(master);bell.start(t+5);bell.stop(t+11.1);
    };

    isPlaying=true; cycle(); timer=setInterval(cycle,12000);
    btn?.classList.add("on");if(state)state.textContent="ON";
  }

  function stopMusic(){
    isPlaying=false;clearInterval(timer);
    try{noiseSource?.stop()}catch{}
    if(master&&ctx){
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value,ctx.currentTime);
      master.gain.linearRampToValueAtTime(.0001,ctx.currentTime+.5);
      setTimeout(()=>{try{master.disconnect()}catch{}},700);
    }
    btn?.classList.remove("on");if(state)state.textContent="OFF";
  }

  // Replace old button behavior with this continuous player.
  if(btn){
    const fresh=btn.cloneNode(true);btn.replaceWith(fresh);
    fresh.addEventListener("click",e=>{
      e.preventDefault();e.stopPropagation();
      isPlaying?stopMusic():startMusic();
    });
  }

  // ---------- ENEMIES ----------
  const enemies=document.getElementById("cosmo-enemies");
  const enemyBtn=document.getElementById("void-enemies-btn");
  const status=document.getElementById("cosmo-special-status");
  enemyBtn?.addEventListener("click",e=>{
    e.preventDefault();e.stopPropagation();
    const shown=enemies.classList.toggle("show");
    enemies.setAttribute("aria-hidden",String(!shown));
    if(status)status.textContent=shown?"2 ENEMIES DETECTED":"SYSTEM READY";
  });

  // Add a tiny cosmic pulse on special buttons.
  document.querySelectorAll(".cosmo-microbar button").forEach(b=>{
    b.addEventListener("pointerdown",()=>{
      b.animate([{transform:"scale(1)"},{transform:"scale(.92)"},{transform:"scale(1)"}],
        {duration:220,easing:"ease-out"});
    });
  });
})();
