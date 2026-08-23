
(()=>{
 const $=id=>document.getElementById(id);
 function render(s){
   const d=s.discord||{}, sp=s.spotify||{}, r=s.roblox||{};
   $("top-discord-badge").textContent=d.connected?(d.status||"online").toUpperCase():"OFFLINE";
   $("top-discord-name").textContent="COSMO";
   $("top-discord-status").textContent=d.connected?((d.status||"online").toUpperCase()+" · LIVE"):"Waiting for live signal";
   $("top-discord-activity").textContent=d.activity?.name?("PLAYING · "+d.activity.name):"No current activity";
   $("top-spotify-badge").textContent=sp.playing?"PLAYING":(sp.connected?"PAUSED":"CONNECT");
   $("top-spotify-track").textContent=sp.track||"No track playing";
   $("top-spotify-artist").textContent=sp.artist||"Connect Spotify to COSMO LIVE";
   if(sp.cover){$("top-spotify-cover").src=sp.cover;$("top-spotify-cover").style.visibility="visible"}else $("top-spotify-cover").style.visibility="hidden";
   $("top-spotify-progress").style.width=sp.duration?Math.min(100,(sp.progress/sp.duration)*100)+"%":"0%";
   $("top-roblox-badge").textContent=r.connected?"ONLINE":"LOADING";
   $("top-roblox-name").textContent=r.displayName||r.username||"helloyall739";
   $("top-roblox-id").textContent=r.userId?("@"+r.username+" · ID "+r.userId):"Loading public profile...";
   if(r.avatar){$("top-roblox-avatar").src=r.avatar;$("top-roblox-avatar").style.visibility="visible"}else $("top-roblox-avatar").style.visibility="hidden";
   if(r.profile)$("top-roblox-link").href=r.profile;
 }
 function connect(){
   const ws=new WebSocket((location.protocol==="https:"?"wss":"ws")+"://"+location.host+"/live");
   ws.onmessage=e=>{try{render(JSON.parse(e.data).state)}catch{}};
   ws.onclose=()=>setTimeout(connect,2000);ws.onerror=()=>ws.close();
 }
 fetch("/api/live").then(x=>x.json()).then(render).catch(()=>{});connect();
})();
