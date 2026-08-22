
(()=>{
  const $=id=>document.getElementById(id);
  const set=(id,v)=>{const e=$(id);if(e)e.textContent=v};

  function render(s){
    const d=s.discord||{}, sp=s.spotify||{}, rb=s.roblox||{};
    const online=d.connected && (d.status||"offline")!=="offline";
    $("mini-discord-dot")?.classList.toggle("live",online);
    const statusDot=$("mini-discord-status-dot");
    if(statusDot) statusDot.classList.toggle("online",online);
    set("mini-discord-state-icon",online?"◉":"◌");
    set("mini-discord-status", d.connected ? (d.status||"online").toUpperCase() : "CONNECTING");
    set("mini-discord-activity", d.activity?.name ? d.activity.name.toUpperCase() : "NO ACTIVITY");

    set("mini-spotify-track",sp.track||"CONNECT SPOTIFY");
    set("mini-spotify-artist",sp.artist||"LIVE MUSIC / COSMO RADIO");
    set("mini-spotify-status",sp.playing?"NOW PLAYING":(sp.connected?"PAUSED":"READY"));
    const cover=$("mini-spotify-cover");
    if(cover && sp.cover){cover.src=sp.cover;cover.style.display="block"} else if(cover){cover.style.display="none"}
    const pct=sp.duration?Math.max(0,Math.min(100,(sp.progress/sp.duration)*100)):0;
    const progress=$("mini-spotify-progress");if(progress)progress.style.width=pct+"%";
    set("mini-spotify-time",sp.duration?Math.floor((sp.progress||0)/60000).toString().padStart(2,"0")+":"+Math.floor(((sp.progress||0)%60000)/1000).toString().padStart(2,"0"):"00:00");

    set("mini-roblox-name",rb.displayName||rb.username||"helloyall739");
    set("mini-roblox-handle","@"+(rb.username||"helloyall739"));
    set("mini-roblox-status",rb.connected?"PROFILE LINKED":"LOADING PROFILE");
    set("mini-roblox-id",rb.userId?"ID "+rb.userId:"PUBLIC PROFILE");
    const avatar=$("mini-roblox-avatar");
    if(avatar && rb.avatar){avatar.src=rb.avatar;avatar.style.display="block"} else if(avatar){avatar.style.display="none"}
    if(rb.profile)$("mini-roblox-card")?.setAttribute("href",rb.profile);
  }

  function connect(){
    if(!location.protocol.startsWith("http")) return;
    const proto=location.protocol==="https:"?"wss":"ws";
    const ws=new WebSocket(`${proto}://${location.host}/live`);
    ws.onmessage=e=>{try{const data=JSON.parse(e.data);if(data.state)render(data.state)}catch{}};
    ws.onclose=()=>setTimeout(connect,2200);
    ws.onerror=()=>ws.close();
  }
  fetch("/api/live").then(r=>r.json()).then(render).catch(()=>{});
  connect();

  // Extra card interactions.
  document.addEventListener("click",e=>{
    const b=e.target.closest("[data-cosmo-action]");
    if(!b)return;
    if(b.id==="void-pulse-btn") return;
    let t=document.querySelector(".cosmo-toast");
    if(!t){t=document.createElement("div");t.className="cosmo-toast";document.body.append(t)}
    t.textContent="✦ "+b.dataset.cosmoAction+" ACTIVATED";
    t.classList.add("show");
    clearTimeout(window.__cosmoToast);
    window.__cosmoToast=setTimeout(()=>t.classList.remove("show"),1500);
  });
})();
