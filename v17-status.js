
(()=>{
  // Live status module. Real Discord presence can be supplied by a safe backend endpoint.
  const host=document.createElement('div');
  host.id='cosmo-v17-status';
  host.innerHTML=`<div class="v17-orbit v17-pop" id="v17-orbit">
    <div class="v17-top"><i class="v17-dot" id="v17-dot"></i><span class="v17-title">COSMO LIVE STATUS</span><span class="v17-state" id="v17-state">CHECKING</span></div>
    <div class="v17-detail">
      <div class="v17-line"><span>System</span><b id="v17-system">Starting…</b></div>
      <div class="v17-line"><span>Last update</span><b id="v17-time">—</b></div>
      <div class="v17-line"><span>Connection</span><b id="v17-conn">Live tracker ready</b></div>
    </div>
  </div>`;
  document.body.append(host);
  const orbit=document.querySelector('#v17-orbit'),dot=document.querySelector('#v17-dot'),state=document.querySelector('#v17-state');
  const sys=document.querySelector('#v17-system'),tm=document.querySelector('#v17-time'),conn=document.querySelector('#v17-conn');
  orbit.onclick=()=>orbit.classList.toggle('expand');

  function paint(s,label){
    dot.className='v17-dot '+s;
    state.textContent=label.toUpperCase();
    sys.textContent=label;
    tm.textContent=new Date().toLocaleTimeString();
  }

  // Configure this endpoint later with your own backend. Expected JSON: {status:"online"|"idle"|"dnd"|"offline"}
  // Static sites cannot securely read a private Discord user's live presence by themselves.
  const endpoint="https://cosmo-discord-tracker.onrender.com/status";
  async function refresh(){
    if(!endpoint){ paint('','Offline / tracker not linked'); conn.textContent='Needs secure status endpoint'; return; }
    try{
      const r=await fetch(endpoint,{cache:'no-store'});
      if(!r.ok) throw new Error();
      const d=await r.json();
      const s=['online','idle','dnd'].includes(d.status)?d.status:'';
      paint(s,d.status||'offline');
      conn.textContent='Secure endpoint connected';
    }catch(e){
      paint('','Offline / unavailable'); conn.textContent='Endpoint unavailable';
    }
  }
  refresh(); setInterval(refresh,15000);
})();
