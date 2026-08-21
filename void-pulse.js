
(()=>{
  const space=document.createElement("div");
  space.id="void-pulse-space";

  const nebA=document.createElement("div"); nebA.className="void-nebula nebula-a";
  const nebB=document.createElement("div"); nebB.className="void-nebula nebula-b";
  const nebC=document.createElement("div"); nebC.className="void-nebula nebula-c";
  const galaxy=document.createElement("div"); galaxy.className="void-galaxy";
  const stars=document.createElement("div"); stars.className="cosmo-starfield";

  for(let i=0;i<170;i++){
    const star=document.createElement("i");
    star.style.left=Math.random()*100+"%";
    star.style.top=Math.random()*100+"%";
    star.style.setProperty("--d",(1.5+Math.random()*4.5)+"s");
    star.style.setProperty("--delay",(-Math.random()*5)+"s");
    if(Math.random()>.88) star.classList.add("big");
    stars.append(star);
  }

  space.append(nebA,nebB,nebC,stars,galaxy);
  document.body.prepend(space);

  const btn=document.getElementById("void-pulse-btn");
  if(!btn) return;

  let active=localStorage.getItem("cosmoVoidPulse")==="on";
  function setVoid(on){
    active=on;
    document.body.classList.toggle("void-active",on);
    btn.setAttribute("aria-pressed",String(on));
    localStorage.setItem("cosmoVoidPulse",on?"on":"off");

    let toast=document.querySelector(".cosmo-toast");
    if(!toast){
      toast=document.createElement("div");
      toast.className="cosmo-toast";
      document.body.append(toast);
    }
    toast.textContent=on?"✦ VOID PULSE ACTIVE — COSMIC MODE ONLINE":"◌ VOID PULSE DISABLED — NORMAL MODE RESTORED";
    toast.classList.add("show");
    clearTimeout(window.__voidToast);
    window.__voidToast=setTimeout(()=>toast.classList.remove("show"),1800);
  }

  setVoid(active);

  btn.addEventListener("click",e=>{
    e.preventDefault();
    e.stopPropagation();
    setVoid(!active);
  });
})();
