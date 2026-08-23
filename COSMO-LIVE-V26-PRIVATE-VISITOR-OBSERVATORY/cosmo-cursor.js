
(()=>{
  const dot=document.createElement("div");
  const ring=document.createElement("div");
  dot.className="cosmo-cursor-dot";
  ring.className="cosmo-cursor-ring";
  document.body.append(ring,dot);

  let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y;
  addEventListener("mousemove",e=>{
    x=e.clientX;y=e.clientY;
    dot.style.transform=`translate(${x}px,${y}px)`;
  });
  (function animate(){
    rx+=(x-rx)*.16; ry+=(y-ry)*.16;
    ring.style.transform=`translate(${rx}px,${ry}px)`;
    requestAnimationFrame(animate);
  })();

  let audio;
  function clickSound(){
    try{
      audio ??= new (window.AudioContext||window.webkitAudioContext)();
      if(audio.state==="suspended") audio.resume();
      const t=audio.currentTime, o=audio.createOscillator(), g=audio.createGain();
      o.type="sine";
      o.frequency.setValueAtTime(880,t);
      o.frequency.exponentialRampToValueAtTime(390,t+.07);
      g.gain.setValueAtTime(.045,t);
      g.gain.exponentialRampToValueAtTime(.001,t+.09);
      o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.1);
    }catch{}
  }

  addEventListener("pointerdown",e=>{
    dot.classList.add("click");
    ring.classList.add("click");
    clickSound();

    const aura=document.createElement("span");
    aura.className="cosmo-blue-aura";
    aura.style.left=e.clientX+"px";
    aura.style.top=e.clientY+"px";
    document.body.append(aura);
    setTimeout(()=>aura.remove(),700);
  });
  addEventListener("pointerup",()=>{
    dot.classList.remove("click");
    ring.classList.remove("click");
  });
  addEventListener("pointerover",e=>{
    if(e.target.closest("a,button,input,[role=button]")){
      dot.classList.add("hover");ring.classList.add("hover");
    }
  });
  addEventListener("pointerout",e=>{
    if(e.target.closest("a,button,input,[role=button]")){
      dot.classList.remove("hover");ring.classList.remove("hover");
    }
  });
})();
