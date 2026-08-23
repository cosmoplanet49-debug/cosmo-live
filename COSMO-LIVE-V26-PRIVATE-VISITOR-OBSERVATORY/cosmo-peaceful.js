
(()=>{
  const css=document.createElement("link");
  css.rel="stylesheet";css.href="cosmo-peaceful.css?v=4";document.head.append(css);

  // Peaceful particles
  const particles=document.createElement("div");particles.id="cosmo-peace-particles";
  for(let i=0;i<55;i++){
    const p=document.createElement("i");
    p.style.left=Math.random()*100+"%";
    p.style.top=(Math.random()*110)+"%";
    p.style.setProperty("--t",(5+Math.random()*10)+"s");
    p.style.setProperty("--x",(-30+Math.random()*60)+"px");
    particles.append(p);
  }
  document.body.prepend(particles);

  // Remove any enemy elements left from older versions.
  document.getElementById("cosmo-enemies")?.remove();
  document.getElementById("void-enemies-btn")?.remove();

  // Peaceful continuous ambient sound: soft low pad + gentle water-like noise + sparse chimes.
  const btn=document.getElementById("ambient-sound-toggle");
  const state=document.getElementById("ambient-state");
  let ctx, master, padTimer, chimeTimer, noise, running=false;

  function noiseBuffer(context){
    const len=context.sampleRate*4, b=context.createBuffer(1,len,context.sampleRate), d=b.getChannelData(0);
    let last=0;
    for(let i=0;i<len;i++){
      const white=Math.random()*2-1;
      last=last*.985+white*.015; // smooth, pink-ish gentle noise
      d[i]=last;
    }
    return b;
  }
  function softPad(){
    if(!running)return;
    const t=ctx.currentTime+.03;
    const chord=[130.81,196.00,261.63,329.63]; // C major, warm and peaceful
    chord.forEach((f,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type=i===2?"triangle":"sine";
      o.frequency.setValueAtTime(f,t+i*.12);
      g.gain.setValueAtTime(.0001,t+i*.12);
      g.gain.linearRampToValueAtTime(.018-i*.002,t+2.2);
      g.gain.exponentialRampToValueAtTime(.0001,t+16);
      o.connect(g).connect(master);o.start(t+i*.12);o.stop(t+16.2);
    });
  }
  function gentleChime(){
    if(!running)return;
    const t=ctx.currentTime+.05;
    const notes=[523.25,659.25,783.99];
    const f=notes[Math.floor(Math.random()*notes.length)];
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type="sine";o.frequency.value=f;
    g.gain.setValueAtTime(.0001,t);
    g.gain.linearRampToValueAtTime(.008,t+.15);
    g.gain.exponentialRampToValueAtTime(.0001,t+3.8);
    o.connect(g).connect(master);o.start(t);o.stop(t+4);
  }
  async function start(){
    if(running)return;
    ctx ||= new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==="suspended")await ctx.resume();
    master=ctx.createGain();master.gain.value=.9;master.connect(ctx.destination);

    noise=ctx.createBufferSource();noise.buffer=noiseBuffer(ctx);noise.loop=true;
    const filter=ctx.createBiquadFilter(),ng=ctx.createGain();
    filter.type="lowpass";filter.frequency.value=260;ng.gain.value=.035;
    noise.connect(filter).connect(ng).connect(master);noise.start();

    running=true;softPad();padTimer=setInterval(softPad,15000);
    chimeTimer=setInterval(gentleChime,7000);
    btn?.classList.add("on");if(state)state.textContent="ON";
  }
  function stop(){
    running=false;clearInterval(padTimer);clearInterval(chimeTimer);
    try{noise?.stop()}catch{}
    if(master&&ctx){
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value,ctx.currentTime);
      master.gain.linearRampToValueAtTime(.0001,ctx.currentTime+.6);
      setTimeout(()=>{try{master.disconnect()}catch{}},800);
    }
    btn?.classList.remove("on");if(state)state.textContent="OFF";
  }
  if(btn){
    const fresh=btn.cloneNode(true);btn.replaceWith(fresh);
    fresh.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();running?stop():start()});
  }

  // Add "SPECIALS" drawer to the CS HUD.
  const hud=document.getElementById("cosmo-special-hud");
  if(hud && !document.getElementById("cosmo-special-drawer")){
    const open=document.createElement("button");open.textContent="✦ SPECIALS";hud.append(open);
    const drawer=document.createElement("div");drawer.id="cosmo-special-drawer";drawer.className="cosmo-special-drawer";
    drawer.innerHTML=`<div class="special-card">
      <h3>✦ COSMO SPECIALS</h3>
      <p>A few extra controls hidden inside the COSMO system.</p>
      <div class="special-grid">
        <button data-special="focus">◉ FOCUS MODE</button>
        <button data-special="stars">✦ STAR BURST</button>
        <button data-special="calm">☾ CALM PULSE</button>
        <button data-special="clear">⌁ CLEAR EFFECTS</button>
      </div>
    </div>`;
    document.body.append(drawer);
    open.addEventListener("click",()=>drawer.classList.toggle("show"));

    drawer.addEventListener("click",e=>{
      const b=e.target.closest("[data-special]");if(!b)return;
      const mode=b.dataset.special;
      if(mode==="focus")document.body.classList.toggle("cosmo-focus");
      if(mode==="stars"){
        for(let i=0;i<36;i++){
          const x=document.createElement("i");
          x.style.position="fixed";x.style.left="50%";x.style.top="50%";x.style.zIndex="999998";
          x.style.width="3px";x.style.height="3px";x.style.borderRadius="50%";x.style.background="#bdefff";
          x.style.boxShadow="0 0 12px #76d5ff";
          document.body.append(x);
          const a=Math.random()*Math.PI*2,d=60+Math.random()*220;
          x.animate([{transform:"translate(-50%,-50%)",opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d}px)`,opacity:0}],{duration:800+Math.random()*700,easing:"ease-out"});
          setTimeout(()=>x.remove(),1600);
        }
      }
      if(mode==="calm")document.body.classList.toggle("void-active");
      if(mode==="clear"){
        document.body.classList.remove("cosmo-focus","void-active");
        drawer.classList.remove("show");
      }
    });
  }
})();
