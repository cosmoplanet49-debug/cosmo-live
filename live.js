
(()=>{
 const $=x=>document.getElementById(x);
 function render(s){
   $("live-dot").textContent="LIVE"; $("live-dot").style.color="#6fe0a4";
   $("live-discord").textContent=`${(s.discord.status||"offline").toUpperCase()}${s.discord.activity?.name?" · "+s.discord.activity.name:""}`;
   let sp=s.spotify;
   $("live-spotify").innerHTML=sp.playing
     ? `${sp.cover?'<img class="cover" src="'+sp.cover+'" alt="">':''}▶ ${sp.track||"Unknown"}${sp.artist?"<br>— "+sp.artist:""}<div class="cosmo-progress"><i style="width:'+(sp.duration?Math.min(100,sp.progress/sp.duration*100):0)+'%"></i></div>`
     : (sp.connected?"Ⅱ PAUSED":"NOT CONNECTED");
   $("live-roblox").textContent=s.roblox.connected?`◆ ${s.roblox.displayName||s.roblox.username} · ID ${s.roblox.userId}`:"PROFILE UNAVAILABLE";
   window.cosmoSetCore?.(s.discord.connected||s.spotify.connected||s.roblox.connected?"LIVE SIGNAL ACTIVE":"WAITING FOR CONNECTION");
 }
 function connect(){
   const ws=new WebSocket((location.protocol==="https:"?"wss":"ws")+"://"+location.host+"/live");
   ws.onmessage=e=>{try{let d=JSON.parse(e.data);if(d.state)render(d.state)}catch{}};
   ws.onclose=()=>{if($("live-dot")){$("live-dot").textContent="RECONNECTING";$("live-dot").style.color="#ffb36b"};setTimeout(connect,2200)};
   ws.onerror=()=>ws.close();
 }
 $("live-min")?.addEventListener("click",()=>$("cosmo-live-panel").classList.toggle("min"));
 fetch("/api/live").then(r=>r.json()).then(render).catch(()=>{});
 connect();
})();
